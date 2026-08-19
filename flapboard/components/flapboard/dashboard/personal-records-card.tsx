'use client'

import React from 'react'
import type { PersonalRecordsDto } from '@/lib/api/progress'
import { Trophy, Zap, Crosshair, Sparkles, Timer, ShieldCheck } from 'lucide-react'

interface PersonalRecordsCardProps {
  records: PersonalRecordsDto
}

export function PersonalRecordsCard({ records }: PersonalRecordsCardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 border-b border-white/5 pb-3">
        <Trophy className="h-4 w-4 text-amber-400" />
        <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
          Personal Records & Milestones
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Fastest Run */}
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-amber-400">
            <Zap className="h-3 w-3" />
            Fastest Run
          </div>
          <div className="mt-1.5 font-mono text-2xl font-black text-amber-400">
            {records.fastestWpm ? `${records.fastestWpm} WPM` : '—'}
          </div>
          <div className="mt-1 font-mono text-[10px] text-neutral-400">
            {records.fastestMode || 'Standard'}
          </div>
        </div>

        {/* Peak Accuracy */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-emerald-400">
            <Crosshair className="h-3 w-3" />
            Peak Precision
          </div>
          <div className="mt-1.5 font-mono text-2xl font-black text-emerald-400">
            {records.bestAccuracy ? `${records.bestAccuracy}%` : '—'}
          </div>
          <div className="mt-1 font-mono text-[10px] text-neutral-400">
            Best accuracy mark
          </div>
        </div>

        {/* Highest CPM */}
        <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-cyan-400">
            <Sparkles className="h-3 w-3" />
            Peak Velocity
          </div>
          <div className="mt-1.5 font-mono text-2xl font-black text-cyan-400">
            {records.highestCpm ? `${records.highestCpm} CPM` : '—'}
          </div>
          <div className="mt-1 font-mono text-[10px] text-neutral-400">
            Chars per minute
          </div>
        </div>

        {/* Cleanest Run */}
        <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-purple-400">
            <ShieldCheck className="h-3 w-3" />
            Cleanest Run
          </div>
          <div className="mt-1.5 font-mono text-2xl font-black text-purple-300">
            {records.cleanestRunWpm ? `${records.cleanestRunWpm} WPM` : '—'}
          </div>
          <div className="mt-1 font-mono text-[10px] text-neutral-400">
            {records.cleanestRunBackspaces === 0 ? '0 backspaces!' : `${records.cleanestRunBackspaces || 0} corrections`}
          </div>
        </div>
      </div>
    </div>
  )
}
