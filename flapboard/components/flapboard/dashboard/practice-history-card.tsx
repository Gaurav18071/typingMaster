'use client'

import React from 'react'
import type { PracticeHistoryItemDto } from '@/lib/api/progress'
import { Dumbbell, ArrowUpRight, CheckCircle2 } from 'lucide-react'

interface PracticeHistoryCardProps {
  history: PracticeHistoryItemDto[]
}

export function PracticeHistoryCard({ history }: PracticeHistoryCardProps) {
  if (!history || history.length === 0) {
    return null
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 border-b border-white/5 pb-3">
        <Dumbbell className="h-4 w-4 text-cyan-400" />
        <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
          Targeted Practice History & Accuracy Deltas
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {history.slice(0, 6).map((item) => (
          <div key={item.id} className="rounded-lg border border-white/5 bg-neutral-900/50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="rounded bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-400 border border-cyan-500/20">
                Target: {item.target.toUpperCase()}
              </span>
              <span className="font-mono text-[10px] text-neutral-400">
                {new Date(item.completedAt).toLocaleDateString()}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between">
              <div>
                <div className="text-[10px] font-mono text-neutral-400">Accuracy Progression</div>
                <div className="font-mono text-sm font-semibold text-neutral-200">
                  {item.beforeAccuracy}% → {item.afterAccuracy}%
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center font-mono text-xs font-bold text-emerald-400">
                  <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                  +{item.accuracyDelta}%
                </span>
              </div>
            </div>

            <div className="mt-2 text-[10px] text-neutral-400 border-t border-white/5 pt-2">
              Accuracy increased following this practice session.
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
