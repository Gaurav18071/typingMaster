'use client'

import React from 'react'
import type { NextActionRecommendationDto } from '@/lib/api/progress'
import { Sparkles, ArrowRight, Zap, Target } from 'lucide-react'

interface NextActionCardProps {
  recommendation: NextActionRecommendationDto
  onExecuteAction: (recommendation: NextActionRecommendationDto) => void
}

export function NextActionCard({ recommendation, onExecuteAction }: NextActionCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-neutral-900/80 to-[#121316] p-5 shadow-[0_4px_30px_rgba(245,158,11,0.1)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 text-amber-400">
            {recommendation.actionType === 'PRACTICE_TARGET' ? (
              <Target className="h-5 w-5" />
            ) : (
              <Zap className="h-5 w-5" />
            )}
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
              // Recommended Next Step
            </div>
            <h4 className="mt-0.5 font-mono text-base font-bold text-neutral-100">
              {recommendation.title}
            </h4>
            <p className="mt-1 text-xs text-neutral-300 max-w-xl">
              {recommendation.description}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <button
            onClick={() => onExecuteAction(recommendation)}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 font-mono text-xs font-bold text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] transition hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]"
          >
            <span>{recommendation.buttonText}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
