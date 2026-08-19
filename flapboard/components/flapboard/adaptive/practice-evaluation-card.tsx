'use client'

import React from 'react'
import type { PracticeEvaluationDto } from '@/lib/api/adaptive'
import { Award, TrendingUp, TrendingDown, Minus, ArrowRight, RotateCcw, CheckCircle2, ShieldCheck } from 'lucide-react'

interface PracticeEvaluationCardProps {
  evaluation: PracticeEvaluationDto
  actualAccuracy: number
  actualWpm: number
  onContinue: () => void
  onRetest: () => void
}

export function PracticeEvaluationCard({
  evaluation,
  actualAccuracy,
  actualWpm,
  onContinue,
  onRetest,
}: PracticeEvaluationCardProps) {
  const isMastered = evaluation.isMastered || evaluation.status === 'MASTERED'
  const isLevelUp = evaluation.levelChange > 0
  const isLevelDown = evaluation.levelChange < 0
  const isPositiveMastery = evaluation.masteryDelta > 0

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-[#121316] p-6 shadow-2xl text-neutral-100 max-w-lg w-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            {isMastered ? <ShieldCheck className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
              // Practice Evaluation Complete
            </div>
            <h3 className="font-mono text-base font-bold">
              {isMastered ? 'Skill Mastered!' : `Target '${evaluation.target}' Evaluated`}
            </h3>
          </div>
        </div>

        <span className="rounded bg-neutral-800 px-2.5 py-1 font-mono text-[10px] font-bold text-neutral-300 border border-white/5">
          Level {evaluation.newLevel}
        </span>
      </div>

      {/* Metrics Row */}
      <div className="mt-5 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl border border-white/5 bg-neutral-900/60 p-3.5">
          <span className="font-mono text-[10px] uppercase text-neutral-400">Drill Accuracy</span>
          <div className="mt-1 font-mono text-2xl font-black text-emerald-400">
            {actualAccuracy}%
          </div>
          <div className="text-[10px] font-mono text-neutral-400">{actualWpm} WPM speed</div>
        </div>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5">
          <span className="font-mono text-[10px] uppercase text-amber-400">Mastery Score</span>
          <div className="mt-1 flex items-baseline justify-center gap-1.5 font-mono">
            <span className="text-2xl font-black text-amber-400">{evaluation.newMastery}%</span>
            {isPositiveMastery && (
              <span className="text-xs font-bold text-emerald-400">+{evaluation.masteryDelta}%</span>
            )}
          </div>
          <div className="text-[10px] font-mono text-neutral-400">
            {evaluation.previousMastery}% → {evaluation.newMastery}%
          </div>
        </div>
      </div>

      {/* Difficulty Level Adjustment Banner */}
      <div className="mt-4 rounded-lg border border-white/5 bg-neutral-900/40 p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-neutral-300 font-semibold">Difficulty Calibration:</span>
          {isLevelUp ? (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-400">
              <TrendingUp className="h-3.5 w-3.5" /> Promoted to Level {evaluation.newLevel}
            </span>
          ) : isLevelDown ? (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-rose-400">
              <TrendingDown className="h-3.5 w-3.5" /> Regressed to Level {evaluation.newLevel}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-cyan-400">
              <Minus className="h-3.5 w-3.5" /> Maintained Level {evaluation.newLevel}
            </span>
          )}
        </div>
        <p className="mt-2 text-xs text-neutral-300 leading-relaxed">
          {evaluation.evaluationMessage}
        </p>
      </div>

      {/* Next Recommendation */}
      <div className="mt-3 rounded-lg border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-300/90 font-mono">
        <span className="font-bold text-amber-400 mr-1">// Next Step:</span>
        {evaluation.nextRecommendation}
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={onRetest}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-neutral-900 px-4 py-2.5 font-mono text-xs font-bold text-neutral-300 hover:border-amber-500/40 hover:text-neutral-100 transition"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Retest on Benchmark</span>
        </button>

        <button
          onClick={onContinue}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 font-mono text-xs font-bold text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] transition hover:bg-amber-400"
        >
          <span>Next Adaptive Drill</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
