'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Bot,
  TrendingUp,
  AlertTriangle,
  Target,
  ArrowRight,
  ShieldCheck,
  Zap,
  RotateCcw,
} from 'lucide-react'
import type { AiCoachResponseDto } from '@/lib/api/ai'
import type { PracticeRecommendation } from '@/lib/weakness/types'
import { cn } from '@/lib/utils'

interface AiCoachCardProps {
  coachingData: AiCoachResponseDto | null
  isLoading: boolean
  error?: string | null
  onStartPractice?: (rec: PracticeRecommendation) => void
  onRetry?: () => void
}

export function AiCoachCard({
  coachingData,
  isLoading,
  error,
  onStartPractice,
  onRetry,
}: AiCoachCardProps) {
  // Loading State
  if (isLoading) {
    return (
      <div className="steel-frame rounded-lg border border-amber/30 bg-panel/70 p-6 sm:p-8 backdrop-blur-xs">
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="relative mb-4 flex items-center justify-center">
            <div className="absolute size-14 rounded-full bg-amber/20 animate-ping" />
            <div className="relative flex size-12 items-center justify-center rounded-full border border-amber/40 bg-tile text-amber shadow-lg">
              <Bot className="size-6 animate-pulse" />
            </div>
          </div>

          <div className="font-mono text-xs uppercase tracking-[0.25em] text-amber font-bold animate-pulse">
            ANALYZING KEYSTROKE CADENCE & TRANSITION LATENCY...
          </div>
          <p className="mt-1 font-sans text-xs text-muted max-w-sm">
            Evaluating cadence variance, error clusters, and muscle memory bottlenecks.
          </p>
        </div>
      </div>
    )
  }

  // Error / Unavailable State
  if (error && !coachingData) {
    return (
      <div className="steel-frame rounded-lg border border-panel-edge bg-panel/70 p-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-error/30 bg-error/10 px-3 py-1 font-mono text-[10px] text-error mb-3">
          <AlertTriangle className="size-3.5" />
          <span>AI Service Notice</span>
        </div>
        <h4 className="font-mono text-base font-bold text-foreground">
          AI Coaching Temporarily Unavailable
        </h4>
        <p className="font-sans text-xs text-muted mt-1 max-w-md mx-auto">
          {error || 'Unable to connect to AI service. Your standard deterministic analytics remain fully accessible.'}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex items-center gap-1.5 rounded bg-tile border border-panel-edge px-3.5 py-1.5 font-mono text-xs text-foreground hover:border-amber transition-colors"
          >
            <RotateCcw className="size-3.5" />
            <span>Retry Analysis</span>
          </button>
        )}
      </div>
    )
  }

  if (!coachingData) return null

  // Convert AI recommendation to practice drill
  const handleLaunchPractice = () => {
    if (!onStartPractice) return

    const primaryRec = coachingData.recommendations[0]
    const drillPrompt =
      primaryRec?.target && primaryRec.target.length > 5
        ? primaryRec.target
        : (coachingData.practiceFocus.length > 0
            ? coachingData.practiceFocus.map(f => `${f} ${f} ${f}`).join(' ')
            : 'the quick brown fox jumps over the lazy dog')

    const practiceRec: PracticeRecommendation = {
      id: `ai_${Date.now()}`,
      title: `AI Coach: ${primaryRec?.type || 'ADAPTIVE'} Drill`,
      focus: primaryRec?.instruction || coachingData.nextSessionGoal || 'Targeted Muscle Memory',
      drillPrompt: drillPrompt.repeat(2).trim(),
      reason: coachingData.summary,
      targetLevel: coachingData.recommendedDifficulty === 'HARD' ? 3 : coachingData.recommendedDifficulty === 'EASY' ? 1 : 2,
    }

    onStartPractice(practiceRec)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="steel-frame flex flex-col gap-6 rounded-lg border border-panel-edge bg-panel/90 p-5 sm:p-7 shadow-xl"
    >
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-panel-edge/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-md border border-amber/40 bg-amber/10 text-amber">
            <Sparkles className="size-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber font-bold">
                AI Typing Intelligence
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider',
                  coachingData.provider === 'LLM'
                    ? 'bg-amber/15 text-amber border border-amber/30'
                    : 'bg-tile text-muted border border-panel-edge'
                )}
              >
                {coachingData.provider === 'LLM' ? (
                  <>
                    <Zap className="size-2.5" />
                    <span>LLM Engine</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="size-2.5" />
                    <span>Rule Engine</span>
                  </>
                )}
              </span>
            </div>
            <h3 className="font-mono text-base font-bold text-foreground sm:text-lg">
              Performance Intelligence Coach
            </h3>
          </div>
        </div>

        {/* Difficulty Pill */}
        <div className="flex items-center gap-1.5 rounded-tile border border-panel-edge bg-tile px-3 py-1 font-mono text-xs">
          <span className="text-[10px] uppercase text-muted">Recommended:</span>
          <span
            className={cn(
              'font-bold uppercase tracking-wider text-[11px]',
              coachingData.recommendedDifficulty === 'HARD'
                ? 'text-error'
                : coachingData.recommendedDifficulty === 'EASY'
                ? 'text-emerald-400'
                : 'text-amber'
            )}
          >
            {coachingData.recommendedDifficulty}
          </span>
        </div>
      </div>

      {/* 1. Performance Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="rounded-tile border border-amber/20 bg-amber/5 p-4"
      >
        <div className="font-mono text-[10px] uppercase tracking-wider text-amber font-semibold mb-1">
          Coaching Analysis
        </div>
        <p className="font-sans text-sm text-foreground/90 leading-relaxed font-medium">
          {coachingData.summary}
        </p>
      </motion.div>

      {/* 2. Grid: Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-2.5 rounded-tile border border-panel-edge bg-tile/40 p-4"
        >
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-bold">
            <TrendingUp className="size-3.5" />
            <span>Demonstrated Strengths</span>
          </div>

          <ul className="flex flex-col gap-2 font-sans text-xs text-foreground/80">
            {coachingData.strengths.map((str, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-mono font-bold shrink-0 mt-0.5">✓</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Weaknesses */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-2.5 rounded-tile border border-panel-edge bg-tile/40 p-4"
        >
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amber font-bold">
            <AlertTriangle className="size-3.5" />
            <span>Muscle Memory Bottlenecks</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {coachingData.weaknesses.map((w, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 rounded border border-panel-edge/60 bg-panel/50 p-2.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-foreground">{w.area}</span>
                  <span
                    className={cn(
                      'rounded px-1.5 py-0.2 font-mono text-[9px] font-bold uppercase tracking-wider',
                      w.severity === 'HIGH'
                        ? 'bg-error/15 text-error border border-error/30'
                        : w.severity === 'MEDIUM'
                        ? 'bg-amber/15 text-amber border border-amber/30'
                        : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                    )}
                  >
                    {w.severity}
                  </span>
                </div>
                <p className="font-sans text-[11px] text-muted">{w.evidence}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 3. Targeted Recommendations & Next Goal */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col gap-4 rounded-tile border border-panel-edge bg-tile/50 p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground font-bold">
            <Target className="size-3.5 text-amber" />
            <span>Targeted Practice Directives</span>
          </div>

          {coachingData.practiceFocus.length > 0 && (
            <div className="flex flex-wrap gap-1 font-mono text-[10px]">
              {coachingData.practiceFocus.map((f, idx) => (
                <span
                  key={idx}
                  className="rounded border border-panel-edge bg-panel px-2 py-0.5 text-muted"
                >
                  {f}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          {coachingData.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded border border-panel-edge/80 bg-panel/70 p-3 text-xs"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-amber shrink-0 mt-0.5 rounded bg-amber/10 border border-amber/20 px-1.5 py-0.5">
                {rec.type}
              </span>
              <div className="flex-1 font-sans text-foreground/90">
                <span>{rec.instruction}</span>
                {rec.target && (
                  <div className="mt-1 font-mono text-[11px] text-muted">
                    Target: <span className="text-amber font-semibold">{rec.target}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Next Session Goal & CTA */}
        <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-panel-edge/60 pt-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">
              Next Session Benchmark
            </div>
            <div className="font-mono text-xs text-foreground font-bold mt-0.5">
              🎯 {coachingData.nextSessionGoal}
            </div>
          </div>

          {onStartPractice && (
            <button
              type="button"
              onClick={handleLaunchPractice}
              className="inline-flex items-center justify-center gap-2 rounded-tile bg-amber px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-background hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-md shrink-0 cursor-pointer"
            >
              <span>Practice AI Focus</span>
              <ArrowRight className="size-3.5" />
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
