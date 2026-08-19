'use client'

import React from 'react'
import type { WeaknessProgressDto, WeaknessProgressItemDto } from '@/lib/api/progress'
import { Target, TrendingDown, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react'

interface WeaknessProgressCardProps {
  weaknesses: WeaknessProgressDto
  onLaunchPractice?: (target: string, drillType: string) => void
}

export function WeaknessProgressCard({ weaknesses, onLaunchPractice }: WeaknessProgressCardProps) {
  const hasData = weaknesses.totalWeaknessesTracked > 0

  if (!hasData) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 border-b border-white/5 pb-3">
          <Target className="h-4 w-4 text-amber-400" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
            Weakness Evolution & Target Progress
          </h3>
        </div>
        <div className="py-8 text-center text-xs text-neutral-400 font-mono">
          No weakness bottlenecks detected yet. Complete typing tests to begin identifying error hotspots.
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-amber-400" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
            Weakness Evolution & Target Progress
          </h3>
        </div>
        <span className="font-mono text-xs text-neutral-400">
          {weaknesses.totalWeaknessesTracked} Targets Monitored
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Improving Weaknesses */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            Improving Targets ({weaknesses.improvingWeaknesses.length})
          </div>
          <div className="mt-3 space-y-2">
            {weaknesses.improvingWeaknesses.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">No targets currently classified as improving.</div>
            ) : (
              weaknesses.improvingWeaknesses.map((item) => (
                <div key={item.target} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-emerald-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{item.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-bold text-emerald-400">
                      {item.errorRateDelta}% error
                    </div>
                    <div className="text-[9px] font-mono text-neutral-400">
                      {item.previousErrorRate}% → {item.currentErrorRate}%
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Active Weaknesses */}
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-400">
            <Target className="h-4 w-4" />
            Needs Practice ({weaknesses.activeWeaknesses.length})
          </div>
          <div className="mt-3 space-y-2">
            {weaknesses.activeWeaknesses.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">No active single-target bottlenecks.</div>
            ) : (
              weaknesses.activeWeaknesses.map((item) => (
                <div key={item.target} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-amber-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{item.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">{item.currentErrorRate}% err</span>
                  </div>
                  {onLaunchPractice && (
                    <button
                      onClick={() => onLaunchPractice(item.target, 'targeted_keys')}
                      className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-amber-300 transition hover:bg-amber-500/30"
                    >
                      Practice <ArrowRight className="h-2.5 w-2.5" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Persistent Weaknesses */}
        <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-4">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-400">
            <AlertTriangle className="h-4 w-4" />
            Persistent Bottlenecks ({weaknesses.persistentWeaknesses.length})
          </div>
          <div className="mt-3 space-y-2">
            {weaknesses.persistentWeaknesses.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">No persistent repeat bottlenecks detected.</div>
            ) : (
              weaknesses.persistentWeaknesses.map((item) => (
                <div key={item.target} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-rose-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{item.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-rose-400">{item.currentErrorRate}% err</span>
                  </div>
                  {onLaunchPractice && (
                    <button
                      onClick={() => onLaunchPractice(item.target, 'targeted_keys')}
                      className="inline-flex items-center gap-1 rounded bg-rose-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-rose-300 transition hover:bg-rose-500/30"
                    >
                      Drill <ArrowRight className="h-2.5 w-2.5" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
