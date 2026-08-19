'use client'

import React from 'react'
import type { HesitationEvent, WordAnalytics } from '@/lib/analytics/types'
import { AlertCircle, CheckCircle2, Clock, Hourglass, Sparkles } from 'lucide-react'

export function WordPerformanceCard({
  slowestWords,
  problematicWords,
  hesitations,
}: {
  slowestWords: Array<{ word: string; durationMs: number; wpm: number }>
  problematicWords: Array<{ word: string; errors: number; corrected: boolean }>
  hesitations: HesitationEvent[]
}) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-panel-edge/70 bg-panel/50 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-panel-edge/50 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-amber" />
          <span className="font-bold uppercase tracking-wider text-foreground">
            Word-Level Pacing & Bottlenecks
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Pacing Analysis
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Slowest Words */}
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted flex items-center gap-1.5">
            <Hourglass className="size-3 text-amber" />
            Words That Slowed You Down
          </span>

          {slowestWords.length === 0 ? (
            <div className="rounded-md border border-panel-edge/40 bg-tile/40 p-3 font-mono text-xs text-muted">
              Fast, balanced pacing across all words.
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              {slowestWords.map((item, idx) => (
                <div
                  key={`${item.word}-${idx}`}
                  className="flex items-center justify-between rounded-tile border border-panel-edge/60 bg-tile/70 px-3 py-2"
                >
                  <span className="font-semibold text-foreground tracking-wide">
                    &quot;{item.word}&quot;
                  </span>
                  <div className="flex items-center gap-2.5 text-[11px]">
                    <span className="text-amber font-bold">
                      {(item.durationMs / 1000).toFixed(2)}s
                    </span>
                    <span className="text-[10px] text-muted">({item.wpm} WPM)</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Problematic / Mistyped Words */}
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted flex items-center gap-1.5">
            <AlertCircle className="size-3 text-error" />
            Words With Mistakes
          </span>

          {problematicWords.length === 0 ? (
            <div className="flex items-center gap-2 rounded-md border border-panel-edge/40 bg-tile/40 p-3 font-mono text-xs text-muted">
              <Sparkles className="size-3.5 text-amber shrink-0" />
              <span>Clean word flow with no mistyped words!</span>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              {problematicWords.map((item, idx) => (
                <div
                  key={`${item.word}-${idx}`}
                  className="flex items-center justify-between rounded-tile border border-panel-edge/60 bg-tile/70 px-3 py-2"
                >
                  <span className="font-semibold text-foreground tracking-wide">
                    &quot;{item.word}&quot;
                  </span>
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-error font-semibold">
                      {item.errors} {item.errors === 1 ? 'error' : 'errors'}
                    </span>
                    {item.corrected ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        <CheckCircle2 className="size-2.5" /> fixed
                      </span>
                    ) : (
                      <span className="text-error/80 bg-error/10 px-1.5 py-0.5 rounded">
                        uncorrected
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hesitations Strip if any */}
      {hesitations.length > 0 && (
        <div className="mt-1 border-t border-panel-edge/50 pt-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted block mb-2">
            Recorded Hesitations (&gt; 1.0s pause)
          </span>
          <div className="flex flex-wrap gap-2">
            {hesitations.slice(0, 4).map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-tile border border-panel-edge bg-tile px-2.5 py-1 font-mono text-[11px]"
              >
                <span className="text-muted">Pause before</span>
                <span className="font-semibold text-amber">&quot;{h.word}&quot;</span>
                <span className="text-muted font-bold">{(h.pauseMs / 1000).toFixed(2)}s</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
