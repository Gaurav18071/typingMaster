'use client'

import React from 'react'
import type { SessionSummary } from '@/lib/analytics/types'
import { AlertCircle, CheckCircle2, Delete, Keyboard } from 'lucide-react'

export function ErrorIntelligenceCard({
  summary,
  topErrorKeys,
}: {
  summary: SessionSummary
  topErrorKeys: Array<{ char: string; errors: number; accuracy: number }>
}) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-panel-edge/70 bg-panel/50 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-panel-edge/50 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <Keyboard className="size-4 text-amber" />
          <span className="font-bold uppercase tracking-wider text-foreground">
            Error Classification & Key Friction
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          {summary.totalKeystrokes} Total Keystrokes
        </span>
      </div>

      {/* Error Breakdown Metric Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono">
        <div className="flex flex-col gap-1 rounded-md border border-panel-edge/60 bg-panel/40 p-3">
          <div className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-semibold">
            <CheckCircle2 className="size-3.5" />
            <span className="uppercase tracking-wider">Corrected</span>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">
            {summary.correctedErrors}
          </span>
          <span className="text-[10px] text-muted tracking-tight">Erased & fixed</span>
        </div>

        <div className="flex flex-col gap-1 rounded-md border border-panel-edge/60 bg-panel/40 p-3">
          <div className="flex items-center gap-1.5 text-error text-[11px] font-semibold">
            <AlertCircle className="size-3.5" />
            <span className="uppercase tracking-wider">Uncorrected</span>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">
            {summary.uncorrectedErrors}
          </span>
          <span className="text-[10px] text-muted tracking-tight">Left in final text</span>
        </div>

        <div className="flex flex-col gap-1 rounded-md border border-panel-edge/60 bg-panel/40 p-3">
          <div className="flex items-center gap-1.5 text-amber text-[11px] font-semibold">
            <Delete className="size-3.5" />
            <span className="uppercase tracking-wider">Backspaces</span>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">
            {summary.backspaceCount}
          </span>
          <span className="text-[10px] text-muted tracking-tight">Deletions pressed</span>
        </div>

        <div className="flex flex-col gap-1 rounded-md border border-panel-edge/60 bg-panel/40 p-3">
          <div className="flex items-center gap-1.5 text-blue-400 text-[11px] font-semibold">
            <Keyboard className="size-3.5" />
            <span className="uppercase tracking-wider">Raw Keystrokes</span>
          </div>
          <span className="text-2xl font-bold tabular-nums text-foreground">
            {summary.totalKeystrokes}
          </span>
          <span className="text-[10px] text-muted tracking-tight">Registered events</span>
        </div>
      </div>

      {/* Top Error-Prone Keys */}
      <div className="mt-1">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block mb-2.5">
          Most Error-Prone Keys
        </span>

        {topErrorKeys.length === 0 ? (
          <div className="flex items-center gap-2 rounded-md border border-panel-edge/40 bg-tile/40 px-3.5 py-3 font-mono text-xs text-muted">
            <CheckCircle2 className="size-4 text-emerald-400 shrink-0" />
            <span>Zero key mistakes registered during this run. Flawless accuracy!</span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {topErrorKeys.map((item) => (
              <div
                key={item.char}
                className="flex items-center gap-2.5 rounded-tile border border-panel-edge bg-tile px-3 py-1.5 font-mono text-xs"
              >
                <div className="flex size-6 items-center justify-center rounded border border-panel-edge bg-panel font-bold text-amber shadow-inner uppercase">
                  {item.char === ' ' ? '␣' : item.char}
                </div>
                <div className="flex flex-col text-[11px]">
                  <span className="font-semibold text-foreground">
                    {item.errors} {item.errors === 1 ? 'error' : 'errors'}
                  </span>
                  <span className="text-[9px] text-muted uppercase tracking-wider">
                    {item.accuracy}% Key Acc
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
