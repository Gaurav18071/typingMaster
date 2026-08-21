'use client'

import React from 'react'
import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp, AlertTriangle, CheckCircle2, Zap } from 'lucide-react'
import type { SessionComparisonDto } from '@/lib/api/progress'

interface SessionComparisonCardProps {
  comparison: SessionComparisonDto | null
}

export function SessionComparisonCard({ comparison }: SessionComparisonCardProps) {
  if (!comparison || !comparison.hasComparison) {
    return null
  }

  const wpmDelta = comparison.wpmDelta ?? 0
  const wpmPercent = comparison.wpmPercentDelta ?? 0
  const accDelta = comparison.accuracyDelta ?? 0
  const errReduction = comparison.errorPercentReduction ?? 0
  const quality = comparison.sessionQuality ?? 'GOOD'

  const qualityBadge = () => {
    switch (quality) {
      case 'EXCELLENT':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
            <Zap className="size-3" /> Excellent Run
          </span>
        )
      case 'ACCURACY_PROBLEM':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-rose-400 border border-rose-500/20">
            <AlertTriangle className="size-3" /> Precision Focus Needed
          </span>
        )
      case 'SPEED_PROBLEM':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400 border border-amber-500/20">
            <TrendingUp className="size-3" /> Below Velocity
          </span>
        )
      case 'INCONSISTENT':
        return (
          <span className="inline-flex items-center gap-1 rounded bg-orange-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-orange-400 border border-orange-500/20">
            <AlertTriangle className="size-3" /> Rhythm Variance High
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-400 border border-amber-500/20">
            <CheckCircle2 className="size-3" /> Solid Session
          </span>
        )
    }
  }

  return (
    <div className="rounded-xl border border-panel-edge bg-panel/70 p-5 shadow-lg backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-panel-edge pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Session Comparison
            </span>
            {qualityBadge()}
          </div>
          <p className="mt-1 text-sm text-foreground/80">
            {comparison.comparisonInsight || 'Velocity and precision deltas relative to your previous test.'}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {/* WPM Delta */}
        <div className="rounded-lg border border-panel-edge/60 bg-tile/40 p-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Speed Delta</span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono text-xl font-bold tabular-nums text-foreground">
              {comparison.currentWpm}
            </span>
            <span className="font-mono text-xs text-muted">WPM</span>
            <span
              className={`ml-auto flex items-center font-mono text-xs font-semibold ${
                wpmDelta > 0
                  ? 'text-emerald-400'
                  : wpmDelta < 0
                  ? 'text-rose-400'
                  : 'text-muted'
              }`}
            >
              {wpmDelta > 0 ? (
                <ArrowUpRight className="size-3.5" />
              ) : wpmDelta < 0 ? (
                <ArrowDownRight className="size-3.5" />
              ) : (
                <Minus className="size-3.5" />
              )}
              {wpmDelta > 0 ? `+${wpmDelta}` : wpmDelta}
            </span>
          </div>
          <span className="mt-0.5 block font-mono text-[10px] text-muted">
            Prev: {comparison.previousWpm} WPM ({wpmPercent > 0 ? `+${wpmPercent}%` : `${wpmPercent}%`})
          </span>
        </div>

        {/* Accuracy Delta */}
        <div className="rounded-lg border border-panel-edge/60 bg-tile/40 p-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Accuracy Delta</span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono text-xl font-bold tabular-nums text-foreground">
              {comparison.currentAccuracy?.toFixed(1)}%
            </span>
            <span
              className={`ml-auto flex items-center font-mono text-xs font-semibold ${
                accDelta > 0
                  ? 'text-emerald-400'
                  : accDelta < 0
                  ? 'text-rose-400'
                  : 'text-muted'
              }`}
            >
              {accDelta > 0 ? (
                <ArrowUpRight className="size-3.5" />
              ) : accDelta < 0 ? (
                <ArrowDownRight className="size-3.5" />
              ) : (
                <Minus className="size-3.5" />
              )}
              {accDelta > 0 ? `+${accDelta}%` : `${accDelta}%`}
            </span>
          </div>
          <span className="mt-0.5 block font-mono text-[10px] text-muted">
            Prev: {comparison.previousAccuracy?.toFixed(1)}%
          </span>
        </div>

        {/* Error Reduction */}
        <div className="rounded-lg border border-panel-edge/60 bg-tile/40 p-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Error Trend</span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-mono text-xl font-bold tabular-nums text-foreground">
              {comparison.currentErrors}
            </span>
            <span className="font-mono text-xs text-muted">errors</span>
            <span
              className={`ml-auto flex items-center font-mono text-xs font-semibold ${
                errReduction > 0
                  ? 'text-emerald-400'
                  : errReduction < 0
                  ? 'text-rose-400'
                  : 'text-muted'
              }`}
            >
              {errReduction > 0 ? `-${errReduction}%` : errReduction < 0 ? `+${Math.abs(errReduction)}%` : '0%'}
            </span>
          </div>
          <span className="mt-0.5 block font-mono text-[10px] text-muted">
            Prev: {comparison.previousErrors} errors
          </span>
        </div>
      </div>
    </div>
  )
}
