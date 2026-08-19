'use client'

import React from 'react'
import type { DashboardOverviewDto } from '@/lib/api/progress'
import { Award, Zap, Crosshair, Hash, Clock, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'

interface OverviewMetricsCardProps {
  overview: DashboardOverviewDto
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

  return (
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
          <span>Personal Peak</span>
        </div>
      </div>

      {/* 2. Average WPM */}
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
          {isPositiveChange ? (
            <span className="flex items-center text-emerald-400 font-semibold">
              <ArrowUpRight className="h-3 w-3" /> +{overview.wpmChangeLast7Days} 7d
            </span>
          ) : isNegativeChange ? (
            <span className="flex items-center text-rose-400 font-semibold">
              <ArrowDownRight className="h-3 w-3" /> {overview.wpmChangeLast7Days} 7d
            </span>
          ) : (
            <span className="flex items-center text-neutral-500">
              <Minus className="h-3 w-3" /> Steady 7d
            </span>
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
  )
}
