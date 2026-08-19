'use client'

import React from 'react'
import type { PracticeRecommendation, WeaknessItem } from '@/lib/weakness/types'
import { AlertTriangle, ArrowRight, CheckCircle2, Crosshair, Play, Sparkles, Target, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WeaknessSpotlightCardProps {
  primaryWeakness: WeaknessItem | null
  recommendation: PracticeRecommendation
  onStartPractice: (recommendation: PracticeRecommendation) => void
}

export function WeaknessSpotlightCard({
  primaryWeakness,
  recommendation,
  onStartPractice,
}: WeaknessSpotlightCardProps) {
  if (!primaryWeakness) {
    return (
      <div className="flex flex-col gap-4 rounded-lg border border-panel-edge/80 bg-panel/60 p-5 sm:p-6 shadow-inner">
        <div className="flex items-center justify-between border-b border-panel-edge/50 pb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-amber">
            <Sparkles className="size-4" />
            <span className="font-bold uppercase tracking-wider text-foreground">
              What Held You Back?
            </span>
          </div>
          <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
            Flawless Run
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2 font-mono">
          <div className="flex items-center gap-3.5">
            <div className="flex size-12 items-center justify-center rounded-tile border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shrink-0">
              <CheckCircle2 className="size-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Zero Significant Bottlenecks</h3>
              <p className="text-xs text-muted mt-0.5 leading-relaxed max-w-md">
                No recurring key friction or major hesitation patterns detected. Pacing and accuracy remained well-balanced.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartPractice(recommendation)}
            className="inline-flex items-center gap-2 rounded-tile bg-amber px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-background hover:scale-[1.02] active:scale-[0.98] transition-transform shrink-0"
          >
            <Zap className="size-3.5" />
            <span>Speed Flow Drill</span>
          </button>
        </div>
      </div>
    )
  }

  const isCritical = primaryWeakness.severity === 'CRITICAL'
  const isHigh = primaryWeakness.severity === 'HIGH'

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-amber/35 bg-panel/75 p-5 sm:p-6 shadow-xl shadow-black/20">
      {/* Header with Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-panel-edge/60 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-amber">
          <Crosshair className="size-4" />
          <span className="font-bold uppercase tracking-wider text-foreground">
            What Held You Back? · Primary Bottleneck
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Severity Badge */}
          <span
            className={cn(
              'rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider font-mono',
              isCritical && 'bg-error/20 text-error border border-error/30',
              isHigh && 'bg-amber/20 text-amber border border-amber/30',
              !isCritical && !isHigh && 'bg-blue-500/15 text-blue-400 border border-blue-500/25',
            )}
          >
            {primaryWeakness.severity} Impact
          </span>

          {/* Confidence Badge */}
          <span className="rounded border border-panel-edge bg-tile px-2 py-0.5 text-[10px] font-bold text-muted uppercase tracking-wider font-mono">
            {primaryWeakness.confidence} Confidence
          </span>
        </div>
      </div>

      {/* Main Weakness Spotlight Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 py-1">
        <div className="flex items-start gap-4">
          {/* Visual Flap Chip */}
          <div className="flex size-14 shrink-0 items-center justify-center rounded-tile border-2 border-amber/40 bg-tile text-xl font-bold font-mono text-amber shadow-inner">
            {primaryWeakness.target.length <= 4 ? primaryWeakness.target : '⌨️'}
          </div>

          <div className="flex flex-col font-mono">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
                {primaryWeakness.category.replace('_', ' ')} weakness
              </span>
              <span className="text-[10px] text-muted">·</span>
              <span className="text-[11px] text-foreground/80 font-semibold">
                {primaryWeakness.metricSummary}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-foreground mt-0.5">
              {primaryWeakness.title}
            </h3>
            <p className="text-xs text-muted mt-1 leading-relaxed max-w-lg">
              {primaryWeakness.description}
            </p>
          </div>
        </div>

        {/* Action Button: Start Practice Drill */}
        <button
          type="button"
          onClick={() => onStartPractice(recommendation)}
          className={cn(
            'group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile bg-amber px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background',
            'transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber shadow-md shadow-amber/15',
          )}
        >
          <Play className="size-3.5 fill-current" />
          <span>Practice Weakness</span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Practice Drill Preview Box */}
      <div className="rounded-md border border-panel-edge/60 bg-tile/50 p-3 font-mono text-xs">
        <div className="flex items-center justify-between text-muted text-[10px] uppercase tracking-wider mb-1.5">
          <span className="flex items-center gap-1.5">
            <Target className="size-3 text-amber" />
            Generated Targeted Drill: {recommendation.title}
          </span>
          <span>{recommendation.wordCount} words</span>
        </div>
        <p className="text-foreground/90 font-mono tracking-wide italic select-none">
          &ldquo;{recommendation.drillPrompt}&rdquo;
        </p>
      </div>
    </div>
  )
}
