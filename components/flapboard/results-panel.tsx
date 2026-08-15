'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { Stats } from '@/hooks/use-typing-engine'
import { cn } from '@/lib/utils'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'

function useCountUp(target: number, duration = 700, delay = 150) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setValue(target)
      return
    }

    setValue(0)
    const startTime = performance.now() + delay

    const tick = (now: number) => {
      if (now < startTime) {
        rafRef.current = requestAnimationFrame(tick)
        return
      }

      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextValue = Math.round(eased * target)

      setValue(nextValue)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration, delay])

  return value
}

function HeadlineStat({ target, label }: { target: number; label: string }) {
  const value = useCountUp(target, 750, 150)
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="font-mono text-6xl font-extrabold tabular-nums tracking-tight text-amber sm:text-7xl">
        {value}
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{label}</span>
    </div>
  )
}

function SecondaryStat({
  target,
  suffix = '',
  label,
  valueOverride,
}: {
  target?: number
  suffix?: string
  label: string
  valueOverride?: string
}) {
  const animatedValue = useCountUp(target ?? 0, 650, 250)
  const displayValue = valueOverride !== undefined ? valueOverride : `${animatedValue}${suffix}`

  return (
    <div className="flex flex-col items-center gap-1 rounded-md border border-panel-edge/60 bg-panel/50 p-3 sm:p-4">
      <span className="font-mono text-xl font-bold tabular-nums text-foreground sm:text-2xl">
        {displayValue}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</span>
    </div>
  )
}

function WpmSparkline({ samples }: { samples: number[] }) {
  if (samples.length < 2) return null

  const w = 100
  const h = 28
  const pad = 2
  const max = Math.max(...samples)
  const min = Math.min(...samples)
  const range = max - min || 1
  const stepX = (w - pad * 2) / (samples.length - 1)

  const points = samples.map((v, i) => {
    const x = pad + i * stepX
    const y = pad + (1 - (v - min) / range) * (h - pad * 2)
    return [x, y] as const
  })

  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${pad},${h - pad} ${line} ${(w - pad).toFixed(1)},${h - pad}`
  const [lastX, lastY] = points[points.length - 1]

  return (
    <div className="mt-8 border-t border-panel-edge pt-6">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        <span>WPM Progression</span>
        <span>
          peak {max} · low {min}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        className="h-16 w-full"
        role="img"
        aria-label={`Words-per-minute trend across the run, from ${samples[0]} to ${samples[samples.length - 1]} WPM.`}
      >
        <polygon points={area} className="fill-amber/10" />
        <polyline
          points={line}
          fill="none"
          className="stroke-amber"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={lastX} cy={lastY} r={1.8} className="fill-amber" />
      </svg>
    </div>
  )
}

export function ResultsPanel({
  stats,
  samples,
  onRestart,
  onChangeTest,
}: {
  stats: Stats
  samples: number[]
  onRestart: () => void
  onChangeTest?: () => void
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Update Personal Best record if new score is higher
  useEffect(() => {
    if (typeof window !== 'undefined' && stats.wpm > 0) {
      const currentPB = parseInt(localStorage.getItem('flapboard-pb') || '0', 10)
      if (stats.wpm > currentPB) {
        localStorage.setItem('flapboard-pb', stats.wpm.toString())
      }
    }
  }, [stats.wpm])

  // Auto-focus restart button & listen to key shortcuts
  useEffect(() => {
    buttonRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault()
        onRestart()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onRestart])

  return (
    <div className="panel-rise w-full rounded-lg border border-panel-edge bg-panel p-6 shadow-2xl shadow-black/20 sm:p-9">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
        Test Complete
      </p>

      {/* Main Headline WPM */}
      <div className="mb-8 flex justify-center">
        <HeadlineStat target={stats.wpm} label="Final WPM" />
      </div>

      {/* Secondary Breakdown Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-3">
        <SecondaryStat target={stats.accuracy} suffix="%" label="Accuracy" />
        <SecondaryStat target={stats.rawWpm} label="Raw WPM" />
        <SecondaryStat target={stats.cpm} label="CPM" />
        <SecondaryStat
          label="Errors"
          valueOverride={`${stats.incorrect}`}
        />
        <SecondaryStat target={Math.round(stats.elapsed)} suffix="s" label="Time" />
      </div>

      {/* WPM Sparkline Trend */}
      <WpmSparkline samples={samples} />

      {/* Action Buttons: TRY AGAIN vs CHANGE TEST */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          ref={buttonRef}
          type="button"
          onClick={onRestart}
          className={cn(
            'group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile bg-amber px-7 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background',
            'transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
          )}
        >
          <RotateCcw className="size-4" />
          <span>Try Again</span>
          <kbd className="rounded bg-black/20 px-1.5 py-0.5 text-[10px] text-background/90 group-hover:bg-black/30">
            ↵
          </kbd>
        </button>

        {onChangeTest && (
          <button
            type="button"
            onClick={onChangeTest}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile border border-panel-edge bg-tile px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-muted hover:text-foreground hover:bg-tile-edge transition-colors"
          >
            <SlidersHorizontal className="size-4" />
            <span>Change Test</span>
          </button>
        )}
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-muted">
        Press <kbd className="rounded border border-panel-edge px-1 py-0.5">Enter</kbd> or{' '}
        <kbd className="rounded border border-panel-edge px-1 py-0.5">Esc</kbd> to try again
      </p>
    </div>
  )
}
