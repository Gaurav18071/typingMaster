'use client'

import React from 'react'
import { Target, TrendingUp, CheckCircle, Award } from 'lucide-react'
import type { AdaptiveEffectivenessDto } from '@/lib/api/progress'

interface AdaptiveEffectivenessCardProps {
  effectiveness: AdaptiveEffectivenessDto | null
}

export function AdaptiveEffectivenessCard({ effectiveness }: AdaptiveEffectivenessCardProps) {
  if (!effectiveness || effectiveness.totalAdaptiveDrills === 0) {
    return null
  }

  const { totalAdaptiveDrills, averageAccuracyGain, averageErrorReductionPercent, topImprovedTargets, overallVerdict } =
    effectiveness

  return (
    <div className="rounded-xl border border-panel-edge bg-panel/70 p-5 shadow-lg backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-panel-edge pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded bg-amber-500/10 text-amber-400">
              <Target className="size-4" />
            </div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Adaptive Drill Effectiveness
            </span>
          </div>
          <p className="mt-1 text-sm text-foreground/80">{overallVerdict}</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="font-mono text-[10px] uppercase text-muted">Avg Error Reduction</span>
            <div className="font-mono text-lg font-bold text-emerald-400">
              {averageErrorReductionPercent > 0 ? `-${averageErrorReductionPercent}%` : `${averageErrorReductionPercent}%`}
            </div>
          </div>
          <div className="text-right">
            <span className="font-mono text-[10px] uppercase text-muted">Accuracy Delta</span>
            <div className="font-mono text-lg font-bold text-amber-400">
              {averageAccuracyGain > 0 ? `+${averageAccuracyGain}%` : `${averageAccuracyGain}%`}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {topImprovedTargets.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-tile/40 p-3">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-sm font-bold uppercase text-foreground">{item.target}</span>
                <span className="rounded bg-panel-edge px-1.5 py-0.2 font-mono text-[9px] uppercase text-muted">
                  {item.category}
                </span>
              </div>
              <span className="font-mono text-[11px] text-muted">
                {item.baselineErrorRate}% err → {item.postPracticeErrorRate}% err
              </span>
            </div>

            <div className="text-right">
              <span className="font-mono text-xs font-bold text-emerald-400">
                {item.errorReductionPercent > 0 ? `-${item.errorReductionPercent}%` : '0%'}
              </span>
              <span className="block font-mono text-[10px] text-muted">{item.practiceCount} drills</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
