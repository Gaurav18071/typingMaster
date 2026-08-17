'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { PerformanceDimensions, SessionSummary } from '@/lib/analytics/types'
import { cn } from '@/lib/utils'
import { Activity, Gauge, Target, ShieldCheck } from 'lucide-react'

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

interface DimensionBarProps {
  label: string
  score: number
  tier: string
  icon: React.ReactNode
  colorClass: string
}

function DimensionBar({ label, score, tier, icon, colorClass }: DimensionBarProps) {
  const animatedScore = useCountUp(score, 800, 200)

  return (
    <div className="flex flex-col gap-1.5 rounded-md border border-panel-edge/60 bg-panel/40 p-3 sm:p-3.5">
      <div className="flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-1.5 text-muted">
          {icon}
          <span className="uppercase tracking-wider font-semibold text-foreground/90">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-muted uppercase tracking-widest">{tier}</span>
          <span className="font-bold tabular-nums text-foreground">{animatedScore}%</span>
        </div>
      </div>

      <div className="relative h-2 w-full overflow-hidden rounded-full bg-tile-edge/80">
        <div
          className={cn('h-full transition-all duration-700 ease-out rounded-full', colorClass)}
          style={{ width: `${animatedScore}%` }}
        />
      </div>
    </div>
  )
}

export function TypingProfileCard({
  summary,
  profile,
}: {
  summary: SessionSummary
  profile: PerformanceDimensions
}) {
  const animatedWpm = useCountUp(summary.wpm, 750, 100)
  const animatedAcc = useCountUp(summary.accuracy, 750, 150)

  return (
    <div className="flex flex-col gap-6">
      {/* Top Headline Numbers */}
      <div className="grid grid-cols-2 gap-4 divide-x divide-panel-edge rounded-lg border border-panel-edge/70 bg-panel/70 p-5 sm:p-6">
        <div className="flex flex-col items-center justify-center gap-1">
          <span className="font-mono text-5xl font-black tabular-nums tracking-tight text-amber sm:text-6xl">
            {animatedWpm}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Net Speed (WPM)
          </span>
          <span className="rounded bg-amber/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber uppercase tracking-wider mt-1">
            {profile.speedTier}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center gap-1">
          <span className="font-mono text-5xl font-black tabular-nums tracking-tight text-foreground sm:text-6xl">
            {animatedAcc}%
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Keystroke Accuracy
          </span>
          <span className="rounded bg-tile px-2 py-0.5 font-mono text-[10px] font-semibold text-muted uppercase tracking-wider mt-1">
            {profile.accuracyTier}
          </span>
        </div>
      </div>

      {/* Performance Dimension Meters */}
      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>Performance Intelligence Matrix</span>
          <span>4-Dimension Assessment</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <DimensionBar
            label="Speed"
            score={profile.speedScore}
            tier={profile.speedTier}
            icon={<Gauge className="size-3.5 text-amber" />}
            colorClass="bg-amber"
          />
          <DimensionBar
            label="Accuracy"
            score={profile.accuracyScore}
            tier={profile.accuracyTier}
            icon={<Target className="size-3.5 text-emerald-400" />}
            colorClass="bg-emerald-500"
          />
          <DimensionBar
            label="Consistency"
            score={profile.consistencyScore}
            tier={profile.consistencyTier}
            icon={<Activity className="size-3.5 text-blue-400" />}
            colorClass="bg-blue-500"
          />
          <DimensionBar
            label="Control"
            score={profile.controlScore}
            tier={profile.controlTier}
            icon={<ShieldCheck className="size-3.5 text-purple-400" />}
            colorClass="bg-purple-500"
          />
        </div>
      </div>
    </div>
  )
}
