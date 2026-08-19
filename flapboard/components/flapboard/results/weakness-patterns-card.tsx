'use client'

import React from 'react'
import type { PracticeRecommendation, WeaknessItem } from '@/lib/weakness/types'
import { generatePracticeRecommendation } from '@/lib/weakness/practice-generator'
import { ArrowRight, Flame, Layers, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WeaknessPatternsCardProps {
  weaknesses: WeaknessItem[]
  onSelectWeakness: (recommendation: PracticeRecommendation) => void
}

export function WeaknessPatternsCard({
  weaknesses,
  onSelectWeakness,
}: WeaknessPatternsCardProps) {
  if (!weaknesses || weaknesses.length <= 1) return null

  // Show secondary weaknesses (skip the primary one at index 0 which is already spotlighted)
  const secondaryItems = weaknesses.slice(1, 5)
  if (secondaryItems.length === 0) return null

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-panel-edge/70 bg-panel/50 p-4 sm:p-5 font-mono">
      <div className="flex items-center justify-between border-b border-panel-edge/50 pb-2.5 text-xs">
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-amber" />
          <span className="font-bold uppercase tracking-wider text-foreground">
            Secondary Friction Patterns
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-muted">
          {secondaryItems.length} Additional Signals
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {secondaryItems.map((item) => {
          const rec = generatePracticeRecommendation(item)
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-md border border-panel-edge/60 bg-tile/60 p-3.5 transition-colors hover:border-panel-edge"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded border border-panel-edge bg-panel text-xs font-bold text-amber shadow-inner">
                      {item.target.length <= 4 ? item.target : '🔍'}
                    </span>
                    <span className="text-xs font-bold text-foreground">{item.title}</span>
                  </div>

                  <span
                    className={cn(
                      'rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                      item.severity === 'CRITICAL' && 'bg-error/20 text-error',
                      item.severity === 'HIGH' && 'bg-amber/20 text-amber',
                      item.severity !== 'CRITICAL' && item.severity !== 'HIGH' && 'bg-tile text-muted',
                    )}
                  >
                    {item.severity}
                  </span>
                </div>

                <p className="text-[11px] text-muted leading-relaxed">{item.description}</p>
                <span className="text-[10px] text-amber/80 font-semibold">{item.metricSummary}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectWeakness(rec)}
                className="flex items-center justify-between rounded border border-panel-edge bg-panel/70 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted hover:text-foreground hover:bg-panel transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Play className="size-2.5 fill-current text-amber" />
                  Practice This Pattern
                </span>
                <ArrowRight className="size-3" />
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
