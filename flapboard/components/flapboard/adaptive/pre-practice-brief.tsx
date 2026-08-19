'use client'

import React from 'react'
import type { PracticePlanDto } from '@/lib/api/adaptive'
import { Target, Zap, Shield, ArrowRight, X, Clock, Award } from 'lucide-react'

interface PrePracticeBriefProps {
  plan: PracticePlanDto
  onStart: () => void
  onClose: () => void
}

export function PrePracticeBrief({ plan, onStart, onClose }: PrePracticeBriefProps) {
  const levelColors = [
    'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    'text-amber-400 border-amber-500/30 bg-amber-500/10',
    'text-purple-400 border-purple-500/30 bg-purple-500/10',
  ]

  const levelColor = levelColors[Math.min(3, plan.difficultyLevel - 1)] || levelColors[0]

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-[#121316] p-6 shadow-2xl text-neutral-100 max-w-lg w-full">
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
            <Target className="h-4 w-4" />
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              // Adaptive Learning Engine
            </div>
            <h3 className="font-mono text-base font-bold">Targeted Practice Briefing</h3>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100 transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Target Focus Banner */}
      <div className="mt-5 rounded-xl border border-white/5 bg-neutral-900/60 p-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">Primary Focus</span>
            <div className="font-mono text-3xl font-black text-amber-400 tracking-tight mt-0.5">
              {plan.primaryTarget.toUpperCase()}
            </div>
          </div>
          <div className="text-right">
            <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs font-bold ${levelColor}`}>
              <Shield className="h-3 w-3" />
              {plan.levelName}
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/5 pt-3 text-xs font-mono">
          <div>
            <span className="text-neutral-400">Target Accuracy:</span>
            <span className="ml-1.5 text-emerald-400 font-bold">{plan.targetAccuracy}%</span>
          </div>
          <div className="text-right">
            <span className="text-neutral-400">Current Mastery:</span>
            <span className="ml-1.5 text-amber-300 font-bold">{Math.round(plan.currentMastery)}%</span>
          </div>
        </div>
      </div>

      {/* Why Explanation */}
      <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs text-neutral-300">
        <div className="font-mono text-[10px] font-bold text-amber-400 uppercase tracking-wide mb-1">
          // Why this practice was generated:
        </div>
        <p className="leading-relaxed">{plan.reason}</p>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
          <Clock className="h-3.5 w-3.5 text-neutral-400" />
          ~{plan.durationEstimateSeconds}s focused drill
        </span>

        <button
          onClick={onStart}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 font-mono text-xs font-bold text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
        >
          <span>Begin Adaptive Drill</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
