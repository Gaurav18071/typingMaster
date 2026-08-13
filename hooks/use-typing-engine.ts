'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { generatePrompt } from '@/lib/words'
import { playClack } from '@/lib/sound'

export type CharStatus = 'pending' | 'correct' | 'incorrect' | 'active'
export type Mode = { kind: 'time'; value: number } | { kind: 'words'; value: number }
export type Phase = 'idle' | 'running' | 'finished'

export type Stats = {
  wpm: number
  rawWpm: number
  accuracy: number
  correct: number
  incorrect: number
  elapsed: number
}

// approx characters per line used to size the initial prompt for word-count modes
const WORDS_FOR_TIME = 60

export function useTypingEngine() {
  const [mode, setMode] = useState<Mode>({ kind: 'time', value: 30 })
  const [prompt, setPrompt] = useState('')
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [samples, setSamples] = useState<number[]>([])
  const rafRef = useRef<number | null>(null)
  const correctRef = useRef(0)
  const lastSampleRef = useRef(0)

  const buildPrompt = useCallback((m: Mode) => {
    const wordCount = m.kind === 'words' ? m.value : WORDS_FOR_TIME
    return generatePrompt(wordCount)
  }, [])

  const reset = useCallback(
    (nextMode?: Mode) => {
      const m = nextMode ?? mode
      setPrompt(buildPrompt(m))
      setTyped('')
      setPhase('idle')
      setStartTime(null)
      setNow(0)
      setSamples([])
      lastSampleRef.current = 0
    },
    [mode, buildPrompt],
  )

  // initial + mode change
  useEffect(() => {
    setPrompt(buildPrompt(mode))
    setTyped('')
    setPhase('idle')
    setStartTime(null)
    setNow(0)
    setSamples([])
    lastSampleRef.current = 0
  }, [mode, buildPrompt])

  // ticking clock while running
  useEffect(() => {
    if (phase !== 'running' || startTime === null) return
    const tick = () => {
      const elapsed = (performance.now() - startTime) / 1000
      setNow(elapsed)
      // capture a WPM sample roughly once per second for the sparkline
      if (elapsed - lastSampleRef.current >= 1) {
        lastSampleRef.current = elapsed
        const wpm = Math.max(0, Math.round(correctRef.current / 5 / (elapsed / 60)))
        setSamples((s) => [...s, wpm])
      }
      if (mode.kind === 'time' && elapsed >= mode.value) {
        setNow(mode.value)
        setPhase('finished')
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [phase, startTime, mode])

  const handleKey = useCallback(
    (key: string) => {
      if (phase === 'finished') return

      if (key === 'Backspace') {
        setTyped((t) => (t.length > 0 ? (playClack(), t.slice(0, -1)) : t))
        return
      }
      if (key.length !== 1) return

      playClack()

      // start the clock on first keystroke
      if (phase === 'idle') {
        setPhase('running')
        setStartTime(performance.now())
      }

      setTyped((t) => {
        if (t.length >= prompt.length) return t
        const next = t + key
        // word-count mode finishes when the full prompt is typed
        if (mode.kind === 'words' && next.length >= prompt.length) {
          setPhase('finished')
        }
        return next
      })
    },
    [phase, prompt.length, mode],
  )

  const chars = useMemo(() => {
    return prompt.split('').map((char, i) => {
      let status: CharStatus = 'pending'
      if (i < typed.length) {
        status = typed[i] === char ? 'correct' : 'incorrect'
      } else if (i === typed.length && phase !== 'finished') {
        status = 'active'
      }
      return { char, status, index: i }
    })
  }, [prompt, typed, phase])

  const stats: Stats = useMemo(() => {
    const elapsed = phase === 'finished' ? (mode.kind === 'time' ? mode.value : now) : now
    let correct = 0
    let incorrect = 0
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === prompt[i]) correct++
      else incorrect++
    }
    const minutes = elapsed / 60 || 1 / 60
    const wpm = Math.max(0, Math.round(correct / 5 / minutes))
    const rawWpm = Math.max(0, Math.round(typed.length / 5 / minutes))
    const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100)
    return { wpm, rawWpm, accuracy, correct, incorrect, elapsed }
  }, [typed, prompt, now, phase, mode])

  // keep latest correct count available to the sampling loop
  useEffect(() => {
    correctRef.current = stats.correct
  }, [stats.correct])

  // ensure the final WPM is represented in the sparkline
  useEffect(() => {
    if (phase === 'finished') {
      setSamples((s) => (s[s.length - 1] === stats.wpm ? s : [...s, stats.wpm]))
    }
  }, [phase, stats.wpm])

  const timeLeft = mode.kind === 'time' ? Math.max(0, Math.ceil(mode.value - now)) : null

  return {
    mode,
    setMode,
    prompt,
    typed,
    phase,
    chars,
    stats,
    samples,
    timeLeft,
    handleKey,
    reset,
  }
}
