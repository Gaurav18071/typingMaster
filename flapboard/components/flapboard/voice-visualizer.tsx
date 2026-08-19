'use client'

import { useEffect, useRef } from 'react'
import type { Phase } from '@/hooks/use-typing-engine'

type Props = {
  pulse: number
  errorPulse: number
  phase: Phase
}

function cssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v || fallback
}

/**
 * A Siri / Alexa-style voice visualizer. It idles with a gentle breathing
 * motion and surges outward on every keystroke, flashing toward the error
 * hue when a mistake is typed. Pure canvas — no images or libraries.
 */
export function VoiceVisualizer({ pulse, errorPulse, phase }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const energyRef = useRef(0)
  const errorRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const reducedRef = useRef(false)

  // surge energy on each keystroke
  useEffect(() => {
    if (pulse === 0) return
    energyRef.current = Math.min(1.5, energyRef.current + 0.55)
  }, [pulse])

  // flash error hue on each mistake
  useEffect(() => {
    if (errorPulse === 0) return
    errorRef.current = 1
    energyRef.current = Math.min(1.7, energyRef.current + 0.35)
  }, [errorPulse])

  useEffect(() => {
    reducedRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const start = performance.now()

    const render = (t: number) => {
      const time = (t - start) / 1000
      const cx = width / 2
      const cy = height / 2
      const energy = energyRef.current
      const err = errorRef.current

      ctx.clearRect(0, 0, width, height)

      // colors
      const amber = cssVar('--flap-amber', '#f2a93b')
      const accent = cssVar('--accent', '#3b82f6')
      const error = cssVar('--flap-error', '#e8574a')
      const primary = err > 0.02 ? error : amber
      const secondary = err > 0.02 ? error : accent

      const base = Math.min(width, height) * 0.2
      // idle breathing so it's never fully static
      const breathe = reducedRef.current ? 0 : Math.sin(time * 1.4) * 0.06 + 0.06
      const level = base * (0.85 + breathe + energy * 0.5)

      // central glow
      const glowR = level * (1.6 + energy * 0.7)
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR)
      glow.addColorStop(0, hexA(primary, 0.28 + energy * 0.22))
      glow.addColorStop(0.5, hexA(secondary, 0.1 + energy * 0.12))
      glow.addColorStop(1, hexA(primary, 0))
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, glowR, 0, Math.PI * 2)
      ctx.fill()

      // concentric wobbling rings
      const rings = [
        { r: level, amp: 0.1 + energy * 0.32, freq: 3, speed: 1.1, color: primary, w: 2.4, a: 0.95 },
        { r: level * 1.28, amp: 0.08 + energy * 0.26, freq: 5, speed: -0.8, color: secondary, w: 1.6, a: 0.6 },
        { r: level * 1.6, amp: 0.06 + energy * 0.2, freq: 7, speed: 0.55, color: primary, w: 1.2, a: 0.32 },
      ]

      for (const ring of rings) {
        ctx.beginPath()
        const steps = 90
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2
          const wobble = reducedRef.current
            ? 0
            : Math.sin(a * ring.freq + time * ring.speed * 2) * ring.r * ring.amp
          const r = ring.r + wobble
          const x = cx + Math.cos(a) * r
          const y = cy + Math.sin(a) * r
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.strokeStyle = hexA(ring.color, ring.a)
        ctx.lineWidth = ring.w
        ctx.shadowColor = hexA(ring.color, 0.7)
        ctx.shadowBlur = 12 + energy * 16
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // decay
      energyRef.current *= reducedRef.current ? 0.8 : 0.93
      errorRef.current *= 0.9
      if (energyRef.current < 0.001) energyRef.current = 0

      rafRef.current = requestAnimationFrame(render)
    }
    rafRef.current = requestAnimationFrame(render)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      ro.disconnect()
    }
  }, [])

  const label =
    phase === 'running' ? 'Listening' : phase === 'finished' ? 'Complete' : 'Ready'

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative aspect-square w-full max-w-[280px]">
        <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
      </div>
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
        <span
          className={
            'inline-block h-1.5 w-1.5 rounded-full ' +
            (phase === 'running' ? 'bg-amber' : 'bg-muted')
          }
        />
        {label}
      </div>
    </div>
  )
}

/** Convert a hex color (#rgb / #rrggbb) to rgba() with the given alpha. */
function hexA(hex: string, alpha: number): string {
  let h = hex.replace('#', '')
  if (h.length === 3)
    h = h
      .split('')
      .map((c) => c + c)
      .join('')
  const r = parseInt(h.slice(0, 2), 16) || 0
  const g = parseInt(h.slice(2, 4), 16) || 0
  const b = parseInt(h.slice(4, 6), 16) || 0
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`
}
