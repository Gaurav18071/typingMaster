'use client'

import React from 'react'
import type { CurrentFocusDto } from '@/lib/api/adaptive'
import { Target, Zap, Shield, ArrowRight, Sparkles, Clock, CheckCircle2, RefreshCw } from 'lucide-react'

interface CurrentFocusCardProps {
  focus: CurrentFocusDto | null
  loading?: boolean
  onStartPractice: () => void
  onViewSkills?: () => void
}

export function CurrentFocusCard({
  focus,
  loading = false,
  onStartPractice,
  onViewSkills,
}: CurrentFocusCardProps) {
  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-white/10 bg-[#121316] p-6 text-neutral-400">
        <div className="h-4 w-32 rounded bg-neutral-800" />
        <div className="mt-4 h-8 w-48 rounded bg-neutral-800" />
        <div className="mt-4 h-16 w-full rounded bg-neutral-900" />
      </div>
    )
  }

  if (!focus) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#121316] p-6 text-center text-neutral-400">
        <Target className="mx-auto h-8 w-8 text-neutral-600 mb-2" />
        <p className="font-mono text-xs">Complete a typing session to generate your adaptive focus target.</p>
      </div>
    )
  }

  const isMastered = focus.status === 'MASTERED'
  const isSpaced = focus.isSpacedReview

  const statusConfig = {
    DETECTED: { label: 'Detected Friction', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
    PRACTICING: { label: 'Active Practice', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    IMPROVING: { label: 'Steady Progress', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
    NEAR_MASTERY: { label: 'Near Mastery', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
    MASTERED: { label: 'Mastered Skill', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
  }[focus.status] || { label: focus.status, color: 'text-neutral-400 border-white/10 bg-neutral-800' }

  const levelBadges = [
    'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    'text-amber-400 border-amber-500/30 bg-amber-500/10',
    'text-purple-400 border-purple-500/30 bg-purple-500/10',
  ]
  const levelBadge = levelBadges[Math.min(3, focus.difficultyLevel - 1)] || levelBadges[0]

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-b from-[#181a20] to-[#101114] p-6 shadow-[0_0_30px_rgba(245,158,11,0.08)] text-neutral-100">
      {/* Mechanical Background Accent */}
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      {/* Top Banner Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400">
                // Adaptive Learning Engine
              </span>
              {isSpaced && (
                <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-purple-300">
                  <RefreshCw className="h-2.5 w-2.5 animate-spin" /> Spaced Review
                </span>
              )}
            </div>
            <h2 className="font-mono text-lg font-black tracking-tight text-neutral-100">
              CURRENT FOCUS
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-bold ${statusConfig.color}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
            {statusConfig.label}
          </span>
          <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs font-bold ${levelBadge}`}>
            <Shield className="h-3 w-3" />
            {focus.levelName}
          </span>
        </div>
      </div>

      {/* Main Focus Content Grid */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Target Flap Display */}
        <div className="md:col-span-4 flex flex-col items-center md:items-start justify-center p-4 rounded-xl border border-white/5 bg-neutral-900/80">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">Target Combination</span>
          <div className="mt-2 flex items-center gap-1.5">
            {focus.primaryTarget.split('').map((char, i) => (
              <div
                key={i}
                className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-amber-500/60 bg-gradient-to-b from-[#222] to-[#111] font-mono text-3xl font-black text-amber-300 shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)]"
              >
                {char.toUpperCase()}
              </div>
            ))}
          </div>
          <span className="mt-2 font-mono text-[11px] text-neutral-400">
            Category: <strong className="text-neutral-200 capitalize">{focus.category}</strong>
          </span>
        </div>

        {/* Mastery Progression Bar & Goal */}
        <div className="md:col-span-8 flex flex-col justify-between h-full space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-neutral-400">Skill Mastery Level</span>
              <span className="text-amber-400 font-bold">{Math.round(focus.masteryScore)}% / 100%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-950 border border-white/10 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-emerald-400 transition-all duration-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                style={{ width: `${Math.max(8, Math.min(100, focus.masteryScore))}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="rounded-lg border border-white/5 bg-neutral-900/40 p-2.5">
              <span className="text-[10px] text-neutral-400 block uppercase">Target Accuracy</span>
              <span className="text-base font-bold text-emerald-400">{focus.targetAccuracy}%</span>
            </div>
            <div className="rounded-lg border border-white/5 bg-neutral-900/40 p-2.5">
              <span className="text-[10px] text-neutral-400 block uppercase">Estimated Drill</span>
              <span className="text-base font-bold text-neutral-200">~{focus.estimatedDurationSeconds}s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why you're seeing this block */}
      <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs text-neutral-300 font-sans">
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Why you&apos;re seeing this:</span>
        </div>
        <p className="leading-relaxed text-neutral-300 font-mono text-xs">{focus.reason}</p>
      </div>

      {/* Action CTA Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
        {onViewSkills && (
          <button
            onClick={onViewSkills}
            className="rounded-lg border border-white/10 bg-neutral-900/80 px-4 py-2.5 font-mono text-xs font-bold text-neutral-300 hover:border-amber-500/40 hover:text-neutral-100 transition"
          >
            Browse All Skills ({focus.secondaryTargets.length + 1})
          </button>
        )}

        <button
          onClick={onStartPractice}
          className="ml-auto inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-mono text-xs font-black uppercase tracking-wider text-neutral-950 shadow-[0_0_25px_rgba(245,158,11,0.35)] transition-all hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Practice Now</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
