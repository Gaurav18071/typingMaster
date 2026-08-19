'use client'

import React from 'react'
import Link from 'next/link'
import { Play, Sparkles, Target, TrendingUp } from 'lucide-react'

export function DashboardEmptyState() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-amber-500/20 bg-[#121316] p-8 md:p-12 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 shadow-[0_0_30px_rgba(245,158,11,0.15)]">
        <TrendingUp className="h-8 w-8 text-amber-400" />
      </div>

      <div className="mt-6 font-mono text-xs uppercase tracking-widest text-amber-400/70">
        // Progress Starts Here
      </div>
      <h2 className="mt-2 font-mono text-2xl font-bold tracking-tight text-neutral-100 md:text-3xl">
        No Typing History Recorded Yet
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-400">
        Complete your first benchmark typing test to establish your baseline speed, record error patterns, and unlock long-term velocity trends.
      </p>

      <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 text-left">
        <div className="rounded-lg border border-white/5 bg-neutral-900/60 p-4">
          <Target className="h-5 w-5 text-amber-400 mb-2" />
          <div className="font-mono text-xs font-semibold text-neutral-200">1. Take Tests</div>
          <div className="text-[11px] text-neutral-400 mt-1">30s benchmark sessions record your raw velocity & accuracy.</div>
        </div>
        <div className="rounded-lg border border-white/5 bg-neutral-900/60 p-4">
          <Sparkles className="h-5 w-5 text-cyan-400 mb-2" />
          <div className="font-mono text-xs font-semibold text-neutral-200">2. Track Deltas</div>
          <div className="text-[11px] text-neutral-400 mt-1">Discover which key combinations accelerate and which hesitate.</div>
        </div>
        <div className="rounded-lg border border-white/5 bg-neutral-900/60 p-4">
          <TrendingUp className="h-5 w-5 text-emerald-400 mb-2" />
          <div className="font-mono text-xs font-semibold text-neutral-200">3. Target Practice</div>
          <div className="text-[11px] text-neutral-400 mt-1">Run targeted drills and verify quantifiable improvements.</div>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 font-mono text-sm font-semibold text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
        >
          <Play className="h-4 w-4 fill-neutral-950" />
          Start Benchmark Test
        </Link>
      </div>
    </div>
  )
}
