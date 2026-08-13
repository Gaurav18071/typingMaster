'use client'

import { useEffect, useRef, useState } from 'react'
import type { Stats } from '@/hooks/use-typing-engine'

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setValue(target)
      return
    }
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      // ease-out
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * target))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration])

  return value
}

function ResultStat({
  target,
  suffix,
  label,
  accent,
}: {
  target: number
  suffix?: string
  label: string
  accent?: boolean
}) {
  const value = useCountUp(target)
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className={`font-mono text-4xl font-bold tabular-nums sm:text-5xl ${
          accent ? 'text-amber' : 'text-foreground'
        }`}
      >
        {value}
        {suffix}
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
        <span>WPM over run</span>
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
          strokeWidth={1}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx={lastX} cy={lastY} r={1.6} className="fill-amber" />
      </svg>
    </div>
  )
}

export function ResultsPanel({
  stats,
  samples,
  onRestart,
}: {
  stats: Stats
  samples: number[]
  onRestart: () => void
}) {
  return (
    <div className="panel-rise w-full rounded-lg border border-panel-edge bg-panel p-8 shadow-2xl shadow-black/20">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
        Departure Complete
      </p>
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        <ResultStat target={stats.wpm} label="WPM" accent />
        <ResultStat target={stats.accuracy} suffix="%" label="Accuracy" />
        <ResultStat target={stats.rawWpm} label="Raw" />
        <ResultStat target={stats.correct} label="Correct" />
      </div>

      <WpmSparkline samples={samples} />

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-tile bg-amber px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          Next Departure
        </button>
      </div>
    </div>
  )
}
