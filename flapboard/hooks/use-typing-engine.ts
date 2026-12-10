'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { generatePrompt } from '@/lib/words'
import { playClack, playError } from '@/lib/sound'
import { processSessionAnalytics } from '@/lib/analytics/processor'
import { analyzeWeaknesses } from '@/lib/weakness/engine'
import type { RawKeystrokeEvent, TypingSessionAnalytics } from '@/lib/analytics/types'
import type { PracticeContext, WeaknessProfile } from '@/lib/weakness/types'

export type CharStatus = 'pending' | 'correct' | 'incorrect' | 'active'
export type Mode = { kind: 'time'; value: number } | { kind: 'words'; value: number }
export type Phase = 'idle' | 'running' | 'finished'

export type Stats = {
  wpm: number
  rawWpm: number
  cpm: number
  accuracy: number
  correct: number
  incorrect: number
  elapsed: number
}

function getInitialWordCount(m: Mode): number {
  if (m.kind === 'words') return m.value
  if (m.value === 15) return 45
  if (m.value === 60) return 150
  return 80 // default 30s
}

const IGNORED_KEYS = new Set([
  'Shift',
  'Control',
  'Alt',
  'Meta',
  'CapsLock',
  'Tab',
  'Escape',
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  'Insert',
  'Delete',
  'F1',
  'F2',
  'F3',
  'F4',
  'F5',
  'F6',
  'F7',
  'F8',
  'F9',
  'F10',
  'F11',
  'F12',
])

export function useTypingEngine() {
  const [mode, setModeState] = useState<Mode>({ kind: 'time', value: 30 })
  const [prompt, setPrompt] = useState('')
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [samples, setSamples] = useState<number[]>([])
  const [rawSamples, setRawSamples] = useState<number[]>([])
  const [counts, setCounts] = useState({ correct: 0, incorrect: 0 })
  const [analytics, setAnalytics] = useState<TypingSessionAnalytics | null>(null)
  const [weaknessProfile, setWeaknessProfile] = useState<WeaknessProfile | null>(null)
  const [practiceContext, setPracticeContext] = useState<PracticeContext | null>(null)

  const rafRef = useRef<number | null>(null)
  const correctRef = useRef(0)
  const typedLengthRef = useRef(0)
  const lastSampleRef = useRef(0)
  const keystrokesRef = useRef<RawKeystrokeEvent[]>([])

  const buildPrompt = useCallback((m: Mode) => {
    return generatePrompt(getInitialWordCount(m))
  }, [])

  const reset = useCallback(
    (nextMode?: Mode) => {
      const m = nextMode ?? mode
      // If exiting practice or starting normal mode
      if (!practiceContext) {
        setPrompt(buildPrompt(m))
      }
      setTyped('')
      setPhase('idle')
      setStartTime(null)
      setNow(0)
      setSamples([])
      setRawSamples([])
      setCounts({ correct: 0, incorrect: 0 })
      setAnalytics(null)
      setWeaknessProfile(null)
      lastSampleRef.current = 0
      keystrokesRef.current = []
      correctRef.current = 0
      typedLengthRef.current = 0
    },
    [mode, buildPrompt, practiceContext],
  )

  const setMode = useCallback(
    (nextMode: Mode) => {
      setPracticeContext(null)
      setModeState(nextMode)
      const m = nextMode
      setPrompt(buildPrompt(m))
      setTyped('')
      setPhase('idle')
      setStartTime(null)
      setNow(0)
      setSamples([])
      setRawSamples([])
      setCounts({ correct: 0, incorrect: 0 })
      setAnalytics(null)
      setWeaknessProfile(null)
      lastSampleRef.current = 0
      keystrokesRef.current = []
      correctRef.current = 0
      typedLengthRef.current = 0
    },
    [buildPrompt],
  )

  // Start targeted practice drill
  const startPractice = useCallback(
    (customPrompt: string, ctx?: { title: string; focus: string; weaknessId?: string }) => {
      const wordCount = customPrompt.split(' ').filter(Boolean).length
      const practiceMode: Mode = { kind: 'words', value: wordCount }
      setPracticeContext({
        active: true,
        title: ctx?.title || 'Targeted Practice Drill',
        focus: ctx?.focus || 'Precision Training',
        weaknessId: ctx?.weaknessId,
      })
      setModeState(practiceMode)
      setPrompt(customPrompt)
      setTyped('')
      setPhase('idle')
      setStartTime(null)
      setNow(0)
      setSamples([])
      setRawSamples([])
      setCounts({ correct: 0, incorrect: 0 })
      setAnalytics(null)
      setWeaknessProfile(null)
      lastSampleRef.current = 0
      keystrokesRef.current = []
      correctRef.current = 0
      typedLengthRef.current = 0
    },
    [],
  )

  const exitPractice = useCallback(() => {
    setPracticeContext(null)
    const normalMode: Mode = { kind: 'time', value: 30 }
    setModeState(normalMode)
    setPrompt(buildPrompt(normalMode))
    setTyped('')
    setPhase('idle')
    setStartTime(null)
    setNow(0)
    setSamples([])
    setRawSamples([])
    setCounts({ correct: 0, incorrect: 0 })
    setAnalytics(null)
    setWeaknessProfile(null)
    lastSampleRef.current = 0
    keystrokesRef.current = []
    correctRef.current = 0
    typedLengthRef.current = 0
  }, [buildPrompt])

  // initial setup
  useEffect(() => {
    if (!practiceContext) {
      setPrompt(buildPrompt(mode))
    }
    setTyped('')
    setPhase('idle')
    setStartTime(null)
    setNow(0)
    setSamples([])
    setRawSamples([])
    setCounts({ correct: 0, incorrect: 0 })
    setAnalytics(null)
    setWeaknessProfile(null)
    lastSampleRef.current = 0
    keystrokesRef.current = []
    correctRef.current = 0
    typedLengthRef.current = 0
  }, [mode, buildPrompt]) // eslint-disable-line react-hooks/exhaustive-deps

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
        const rawWpm = Math.max(0, Math.round(typedLengthRef.current / 5 / (elapsed / 60)))
        setSamples((s) => [...s, wpm])
        setRawSamples((s) => [...s, rawWpm])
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
      if (IGNORED_KEYS.has(key)) return

      if (key === 'Backspace') {
        setTyped((t) => {
          if (t.length === 0) return t
          playClack()
          const lastIndex = t.length - 1
          const wasCorrect = t[lastIndex] === prompt[lastIndex]

          // Append raw event in O(1) time
          keystrokesRef.current.push({
            key: 'Backspace',
            expected: prompt[lastIndex] || '',
            timestamp: performance.now(),
            isCorrect: false,
            isBackspace: true,
            charIndex: lastIndex,
            wordIndex: Math.max(0, prompt.slice(0, lastIndex).split(' ').length - 1),
          })

          setCounts((c) => ({
            correct: Math.max(0, c.correct - (wasCorrect ? 1 : 0)),
            incorrect: Math.max(0, c.incorrect - (wasCorrect ? 0 : 1)),
          }))
          return t.slice(0, -1)
        })
        return
      }
      if (key.length !== 1) return

      // start the clock on first keystroke
      if (phase === 'idle') {
        setPhase('running')
        setStartTime(performance.now())
      }

      setTyped((t) => {
        if (t.length >= prompt.length && mode.kind === 'words') return t

        const isCorrect = key === prompt[t.length]
        const charIndex = t.length
        const wordIndex = Math.max(0, prompt.slice(0, charIndex).split(' ').length - 1)

        // Play appropriate sound: error sound for wrong key, clack for correct key
        if (isCorrect) {
          playClack()
        } else {
          playError()
        }

        // Append raw event in O(1) time
        keystrokesRef.current.push({
          key,
          expected: prompt[charIndex] || '',
          timestamp: performance.now(),
          isCorrect,
          isBackspace: false,
          charIndex,
          wordIndex,
        })

        setCounts((c) => ({
          correct: c.correct + (isCorrect ? 1 : 0),
          incorrect: c.incorrect + (isCorrect ? 0 : 1),
        }))

        const next = t + key

        // Timed mode infinite prompt extension: add words when approaching prompt end
        if (mode.kind === 'time' && next.length >= prompt.length - 25) {
          setPrompt((p) => p + ' ' + generatePrompt(30))
        }

        // word-count mode finishes when full target is typed
        if (mode.kind === 'words' && next.length >= prompt.length) {
          setPhase('finished')
        }
        return next
      })
    },
    [phase, prompt, mode],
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
    const minutes = elapsed / 60 || 1 / 60
    const wpm = Math.max(0, Math.round(counts.correct / 5 / minutes))
    const rawWpm = Math.max(0, Math.round(typed.length / 5 / minutes))
    const cpm = Math.max(0, Math.round(counts.correct / minutes))
    const accuracy =
      typed.length === 0 ? 100 : Math.round((counts.correct / typed.length) * 100)
    return {
      wpm,
      rawWpm,
      cpm,
      accuracy,
      correct: counts.correct,
      incorrect: counts.incorrect,
      elapsed,
    }
  }, [counts, typed.length, now, phase, mode])

  // keep latest correct and typed count available to the sampling loop
  useEffect(() => {
    correctRef.current = stats.correct
    typedLengthRef.current = typed.length
  }, [stats.correct, typed.length])

  // Process analytics & weaknesses when test finishes
  useEffect(() => {
    if (phase === 'finished' && !analytics) {
      const elapsed = mode.kind === 'time' ? mode.value : now
      const finalAnalytics = processSessionAnalytics({
        mode,
        prompt,
        typed,
        elapsedSeconds: elapsed,
        wpmSamples: samples.length > 0 ? [...samples, stats.wpm] : [stats.wpm],
        rawWpmSamples: rawSamples.length > 0 ? [...rawSamples, stats.rawWpm] : [stats.rawWpm],
        events: keystrokesRef.current,
      })
      const finalWeaknesses = analyzeWeaknesses(finalAnalytics, keystrokesRef.current)

      setAnalytics(finalAnalytics)
      setWeaknessProfile(finalWeaknesses)
      setSamples((s) => (s[s.length - 1] === stats.wpm ? s : [...s, stats.wpm]))
      setRawSamples((s) => (s[s.length - 1] === stats.rawWpm ? s : [...s, stats.rawWpm]))
    }
  }, [phase, analytics, mode, prompt, typed, now, samples, rawSamples, stats.wpm, stats.rawWpm])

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
    rawSamples,
    analytics,
    weaknessProfile,
    practiceContext,
    timeLeft,
    handleKey,
    reset,
    startPractice,
    exitPractice,
  }
}
