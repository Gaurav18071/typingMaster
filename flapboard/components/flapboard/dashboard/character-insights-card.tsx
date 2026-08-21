'use client'

import React from 'react'
import { Activity, KeyRound, AlertTriangle } from 'lucide-react'
import type { CharacterInsightsDto } from '@/lib/api/progress'

interface CharacterInsightsCardProps {
  insights: CharacterInsightsDto | null
}

export function CharacterInsightsCard({ insights }: CharacterInsightsCardProps) {
  if (!insights || (!insights.topMistakeKeys.length && !insights.topErrorBigrams.length)) {
    return null
  }

  return (
    <div className="rounded-xl border border-panel-edge bg-panel/70 p-5 shadow-lg backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-panel-edge pb-3">
        <div className="flex size-7 items-center justify-center rounded bg-amber-500/10 text-amber-400">
          <KeyRound className="size-4" />
        </div>
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            Key & Bigram Diagnostic Matrix
          </span>
          <p className="text-xs text-muted/80">Recurrent character transition bottlenecks detected from session history</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Top Problematic Keys */}
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
            Frequent Mistake Keys
          </span>
          <div className="mt-2 space-y-1.5">
            {insights.topMistakeKeys.slice(0, 4).map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-tile/40 px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 items-center justify-center rounded border border-panel-edge bg-panel font-mono text-xs font-bold uppercase text-amber-400">
                    {item.character}
                  </span>
                  <span className="font-mono text-xs text-foreground/80">{item.errorCount} recorded errors</span>
                </div>
                <span className="font-mono text-xs font-bold text-rose-400">{item.errorRate}% error</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Problematic Bigrams */}
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
            Transition Bottlenecks (Bigrams)
          </span>
          <div className="mt-2 space-y-1.5">
            {insights.topErrorBigrams.slice(0, 4).map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-tile/40 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400">
                    {item.bigram}
                  </span>
                  <span className="font-mono text-[11px] text-muted">{item.suggestion}</span>
                </div>
                <span className="font-mono text-xs font-bold text-amber-400">{item.errorRate}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
