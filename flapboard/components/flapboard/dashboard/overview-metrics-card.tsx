'use client'

import React from 'react'
import type { DashboardOverviewDto, PerformanceIntelligenceDto } from '@/lib/api/progress'
import { Award, Zap, Crosshair, Hash, Clock, ArrowUpRight, ArrowDownRight, Minus, Flame, Activity, ShieldCheck } from 'lucide-react'

interface OverviewMetricsCardProps {
  overview: DashboardOverviewDto | PerformanceIntelligenceDto
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0m 00s'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  if (mins >= 60) {
    const hrs = (mins / 60).toFixed(1)
    return `${hrs}h`
  }
  return `${mins}m ${secs.toString().padStart(2, '0')}s`
}

export function OverviewMetricsCard({ overview }: OverviewMetricsCardProps) {
  const isPositiveChange = overview.wpmChangeLast7Days > 0
  const isNegativeChange = overview.wpmChangeLast7Days < 0

  const intel = overview as PerformanceIntelligenceDto
  const hasIntelligence = typeof intel.consistencyScore === 'number'

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {/* 1. Best WPM */}
        <div className="relative overflow-hidden rounded-xl border border-amber-500/30 bg-[#121316] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400/80">
              Best WPM
            </span>
            <Award className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold tracking-tight text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.3)]">
              {overview.bestWpm}
            </span>
            <span className="font-mono text-xs text-neutral-500">WPM</span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
            <span>Raw Peak: {intel.bestRawWpm || overview.bestWpm} WPM</span>
          </div>
        </div>

        {/* 2. Average / Median WPM */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121316] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Average Speed
            </span>
            <Zap className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold tracking-tight text-neutral-100">
              {overview.avgWpm}
            </span>
            <span className="font-mono text-xs text-neutral-500">WPM</span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
            {hasIntelligence && intel.medianWpm ? (
              <span>Median: {intel.medianWpm} WPM</span>
            ) : isPositiveChange ? (
              <span className="flex items-center text-emerald-400 font-semibold">
                <ArrowUpRight className="h-3 w-3" /> +{overview.wpmChangeLast7Days} 7d
              </span>
            ) : (
              <span className="text-neutral-500">Steady velocity</span>
            )}
          </div>
        </div>

        {/* 3. Average Accuracy */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121316] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Accuracy
            </span>
            <Crosshair className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold tracking-tight text-neutral-100">
              {overview.avgAccuracy}%
            </span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
            <span>Latest: {overview.latestAccuracy}%</span>
          </div>
        </div>

        {/* 4. Total Tests */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121316] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Tests Done
            </span>
            <Hash className="h-4 w-4 text-purple-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold tracking-tight text-neutral-100">
              {overview.totalTests}
            </span>
            <span className="font-mono text-xs text-neutral-500">runs</span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
            <span>{overview.last7DaysTests} past 7 days</span>
          </div>
        </div>

        {/* 5. Total Typing Time */}
        <div className="relative col-span-2 sm:col-span-1 overflow-hidden rounded-xl border border-white/10 bg-[#121316] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              Time Typing
            </span>
            <Clock className="h-4 w-4 text-amber-300" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-extrabold tracking-tight text-neutral-100">
              {formatDuration(overview.totalTimeSeconds)}
            </span>
          </div>
          <div className="mt-2 text-[10px] font-mono text-neutral-400 flex items-center gap-1">
            <span>Total keystroke time</span>
          </div>
        </div>
      </div>

      {/* Advanced Intelligence Secondary Bar */}
      {hasIntelligence && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Consistency Score */}
          <div className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-panel/40 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-400" />
              <span className="font-mono text-xs text-muted uppercase">Consistency Score</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-base font-bold text-foreground">
                {intel.consistencyScore?.toFixed(1)}%
              </span>
              <span className="font-mono text-[10px] text-muted">(CV StdDev)</span>
            </div>
          </div>

          {/* Improvement Progression Score */}
          <div className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-panel/40 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Activity className="size-4 text-cyan-400" />
              <span className="font-mono text-xs text-muted uppercase">Improvement Index</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className={`font-mono text-base font-bold ${
                (intel.improvementScore ?? 0) > 0
                  ? 'text-emerald-400'
                  : (intel.improvementScore ?? 0) < 0
                  ? 'text-rose-400'
                  : 'text-foreground'
              }`}>
                {(intel.improvementScore ?? 0) > 0 ? `+${intel.improvementScore}` : intel.improvementScore ?? 0}
              </span>
              <span className="font-mono text-[10px] text-muted">pts</span>
            </div>
          </div>

          {/* Active Practice Streak */}
          <div className="flex items-center justify-between rounded-lg border border-panel-edge/60 bg-panel/40 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-amber-400" />
              <span className="font-mono text-xs text-muted uppercase">Practice Streak</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-base font-bold text-amber-400">
                {intel.currentStreakDays ?? 0}
              </span>
              <span className="font-mono text-[10px] text-muted">days (Best: {intel.longestStreakDays ?? 0}d)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
