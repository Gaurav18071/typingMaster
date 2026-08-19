'use client'

import React from 'react'
import type { TypingInsight } from '@/lib/analytics/types'
import { AlertCircle, CheckCircle2, Info, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SessionInsightsCard({ insights }: { insights: TypingInsight[] }) {
  if (!insights || insights.length === 0) return null

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-panel-edge/70 bg-panel/50 p-4 sm:p-5">
      <div className="flex items-center gap-2 border-b border-panel-edge/50 pb-2.5 font-mono text-xs">
        <Lightbulb className="size-4 text-amber" />
        <span className="font-bold uppercase tracking-wider text-foreground">
          Session Intelligence · What Happened?
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className={cn(
              'flex flex-col gap-1 rounded-md border p-3 font-mono text-xs transition-colors',
              insight.type === 'positive' && 'border-emerald-500/25 bg-emerald-500/5 text-foreground',
              insight.type === 'improvement' && 'border-amber/25 bg-amber/5 text-foreground',
              insight.type === 'neutral' && 'border-panel-edge bg-tile/50 text-foreground',
            )}
          >
            <div className="flex items-center gap-1.5 font-bold">
              {insight.type === 'positive' && <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />}
              {insight.type === 'improvement' && <AlertCircle className="size-3.5 text-amber shrink-0" />}
              {insight.type === 'neutral' && <Info className="size-3.5 text-blue-400 shrink-0" />}
              <span className="text-[11px] uppercase tracking-wider">{insight.title}</span>
            </div>
            <p className="text-[11px] text-muted leading-relaxed">{insight.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
