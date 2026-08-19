'use client'

import React from 'react'
import type { UserSkillProfileDto, UserSkillDto } from '@/lib/api/adaptive'
import { ShieldCheck, Target, TrendingUp, Sparkles, ArrowRight, Clock, Award } from 'lucide-react'

interface MasteryOverviewCardProps {
  profile: UserSkillProfileDto | null
  onLaunchSkillPractice: (target: string, level: number) => void
}

export function MasteryOverviewCard({ profile, onLaunchSkillPractice }: MasteryOverviewCardProps) {
  if (!profile || profile.totalSkillsTracked === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2 border-b border-white/5 pb-3">
          <Award className="h-4 w-4 text-amber-400" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
            Skill Mastery & Adaptive Learning Profile
          </h3>
        </div>
        <div className="py-6 text-center text-xs text-neutral-400 font-mono">
          No skills tracked yet. Take typing tests or practice drills to begin building your mastery profile.
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#121316] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-amber-400" />
          <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-100">
            Skill Mastery & Adaptive Learning Profile
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-neutral-400">
            Average Mastery: <strong className="text-amber-400 font-bold">{profile.overallMasteryAverage}%</strong>
          </span>
          <span className="rounded-full bg-neutral-800 px-2.5 py-0.5 font-mono text-[10px] text-neutral-300 border border-white/5">
            {profile.totalSkillsTracked} Targets
          </span>
        </div>
      </div>

      {/* 4-Tier Matrix */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* 1. Mastered Skills */}
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-emerald-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" /> Mastered ({profile.masteredSkills.length})
            </span>
            <span className="text-[10px] text-emerald-400/80">≥90%</span>
          </div>

          <div className="mt-3 space-y-2">
            {profile.masteredSkills.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">No skills fully mastered yet.</div>
            ) : (
              profile.masteredSkills.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-emerald-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{s.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">Lvl {s.level}</span>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-400">{Math.round(s.masteryScore)}%</span>
                    <span className="text-[11px] text-emerald-400 font-bold">✓</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 2. Near Mastery Skills */}
        <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-3.5">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-cyan-400">
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" /> Near Mastery ({profile.nearMasterySkills.length})
            </span>
            <span className="text-[10px] text-cyan-400/80">75-89%</span>
          </div>

          <div className="mt-3 space-y-2">
            {profile.nearMasterySkills.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">None currently in this range.</div>
            ) : (
              profile.nearMasterySkills.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-cyan-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{s.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">Lvl {s.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">{Math.round(s.masteryScore)}%</span>
                    <button
                      onClick={() => onLaunchSkillPractice(s.target, s.level)}
                      className="rounded bg-cyan-500/20 p-1 text-cyan-300 hover:bg-cyan-500/30 transition"
                      title="Practice this skill"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 3. Improving Skills */}
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3.5">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-amber-400">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" /> Improving ({profile.improvingSkills.length})
            </span>
            <span className="text-[10px] text-amber-400/80">50-74%</span>
          </div>

          <div className="mt-3 space-y-2">
            {profile.improvingSkills.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">None in improving status.</div>
            ) : (
              profile.improvingSkills.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-amber-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{s.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">Lvl {s.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400">{Math.round(s.masteryScore)}%</span>
                    <button
                      onClick={() => onLaunchSkillPractice(s.target, s.level)}
                      className="rounded bg-amber-500/20 p-1 text-amber-300 hover:bg-amber-500/30 transition"
                      title="Practice this skill"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 4. Needs Practice Skills */}
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3.5">
          <div className="flex items-center justify-between font-mono text-xs font-bold text-rose-400">
            <span className="flex items-center gap-1.5">
              <Target className="h-4 w-4" /> Needs Practice ({profile.needsPracticeSkills.length})
            </span>
            <span className="text-[10px] text-rose-400/80">&lt;50%</span>
          </div>

          <div className="mt-3 space-y-2">
            {profile.needsPracticeSkills.length === 0 ? (
              <div className="text-[11px] text-neutral-400 italic">No low-mastery bottlenecks.</div>
            ) : (
              profile.needsPracticeSkills.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded bg-neutral-900/60 p-2 border border-rose-500/20">
                  <div>
                    <span className="font-mono text-sm font-bold text-neutral-100 uppercase">{s.target}</span>
                    <span className="ml-2 font-mono text-[10px] text-neutral-400">Lvl {s.level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-rose-400">{Math.round(s.masteryScore)}%</span>
                    <button
                      onClick={() => onLaunchSkillPractice(s.target, s.level)}
                      className="rounded bg-rose-500/20 p-1 text-rose-300 hover:bg-rose-500/30 transition"
                      title="Practice this bottleneck"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
