'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import type { Stats } from '@/hooks/use-typing-engine'
import type { TypingSessionAnalytics } from '@/lib/analytics/types'
import type { PracticeRecommendation, WeaknessProfile } from '@/lib/weakness/types'
import { processSessionAnalytics } from '@/lib/analytics/processor'
import { analyzeWeaknesses } from '@/lib/weakness/engine'
import { TypingProfileCard } from './results/typing-profile-card'
import { SpeedRhythmChart } from './results/speed-rhythm-chart'
import { ErrorIntelligenceCard } from './results/error-intelligence-card'
import { WordPerformanceCard } from './results/word-performance-card'
import { SessionInsightsCard } from './results/session-insights-card'
import { WeaknessSpotlightCard } from './results/weakness-spotlight-card'
import { WeaknessPatternsCard } from './results/weakness-patterns-card'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/use-auth'
import { Activity, BarChart3, Crosshair, Keyboard, RotateCcw, SlidersHorizontal } from 'lucide-react'

export function ResultsPanel({
  stats,
  samples,
  rawSamples,
  analytics,
  weaknessProfile,
  onRestart,
  onChangeTest,
  onStartPractice,
}: {
  stats: Stats
  samples: number[]
  rawSamples?: number[]
  analytics?: TypingSessionAnalytics | null
  weaknessProfile?: WeaknessProfile | null
  onRestart: () => void
  onChangeTest?: () => void
  onStartPractice?: (recommendation: PracticeRecommendation) => void
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [activeTab, setActiveTab] = useState<'weakness' | 'profile' | 'rhythm' | 'keys'>('weakness')

  // Fallback safe analytics
  const safeAnalytics = useMemo(() => {
    if (analytics) return analytics
    return processSessionAnalytics({
      mode: { kind: 'time', value: Math.round(stats.elapsed) || 30 },
      prompt: '',
      typed: '',
      elapsedSeconds: stats.elapsed || 1,
      wpmSamples: samples,
      rawWpmSamples: rawSamples,
      events: [],
    })
  }, [analytics, stats, samples, rawSamples])

  // Fallback safe weakness profile
  const safeWeaknessProfile = useMemo(() => {
    if (weaknessProfile) return weaknessProfile
    return analyzeWeaknesses(safeAnalytics, [])
  }, [weaknessProfile, safeAnalytics])

  // Update Personal Best record if new score is higher
  useEffect(() => {
    if (typeof window !== 'undefined' && stats.wpm > 0) {
      const currentPB = parseInt(localStorage.getItem('flapboard-pb') || '0', 10)
      if (stats.wpm > currentPB) {
        localStorage.setItem('flapboard-pb', stats.wpm.toString())
      }
    }
  }, [stats.wpm])

  // Auto-focus restart button & listen to key shortcuts
  useEffect(() => {
    buttonRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault()
        onRestart()
      } else if (e.key.toLowerCase() === 'p' && onStartPractice && safeWeaknessProfile?.recommendation) {
        e.preventDefault()
        onStartPractice(safeWeaknessProfile.recommendation)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onRestart, onStartPractice, safeWeaknessProfile])

  const handlePracticeClick = (rec: PracticeRecommendation) => {
    if (onStartPractice) {
      onStartPractice(rec)
    } else {
      onRestart()
    }
  }

  const { isAuthenticated, user, openRegisterModal } = useAuth()

  return (
    <div className="panel-rise w-full rounded-lg border border-panel-edge bg-panel p-5 shadow-2xl shadow-black/25 sm:p-8">
      {/* Header Tag & Cloud Sync Indicator */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-panel-edge/60 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              Sprint 5 · Persistent Typing Intelligence
            </span>
            {isAuthenticated ? (
              <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Cloud Saved
              </span>
            ) : (
              <button
                type="button"
                onClick={openRegisterModal}
                className="inline-flex items-center gap-1 rounded bg-amber/10 border border-amber/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber hover:bg-amber/20 transition-colors"
                title="Create an account to save this result to PostgreSQL"
              >
                <span>Guest Mode · Save Result</span>
              </button>
            )}
          </div>
          <h2 className="font-mono text-lg font-bold tracking-tight text-foreground sm:text-xl mt-0.5">
            Typing Intelligence Report
          </h2>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-tile border border-panel-edge/80 bg-tile/90 p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('weakness')}
            className={cn(
              'flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold transition-colors',
              activeTab === 'weakness'
                ? 'bg-amber text-background shadow-sm'
                : 'text-muted hover:text-foreground',
            )}
          >
            <Crosshair className="size-3.5" />
            <span>Weakness & Drill</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={cn(
              'flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold transition-colors',
              activeTab === 'profile'
                ? 'bg-amber text-background shadow-sm'
                : 'text-muted hover:text-foreground',
            )}
          >
            <BarChart3 className="size-3.5" />
            <span>Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rhythm')}
            className={cn(
              'flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold transition-colors',
              activeTab === 'rhythm'
                ? 'bg-amber text-background shadow-sm'
                : 'text-muted hover:text-foreground',
            )}
          >
            <Activity className="size-3.5" />
            <span>Rhythm</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('keys')}
            className={cn(
              'flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold transition-colors',
              activeTab === 'keys'
                ? 'bg-amber text-background shadow-sm'
                : 'text-muted hover:text-foreground',
            )}
          >
            <Keyboard className="size-3.5" />
            <span>Keys & Words</span>
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="flex flex-col gap-6">
        {activeTab === 'weakness' && (
          <>
            <WeaknessSpotlightCard
              primaryWeakness={safeWeaknessProfile.primaryWeakness}
              recommendation={safeWeaknessProfile.recommendation}
              onStartPractice={handlePracticeClick}
            />

            <WeaknessPatternsCard
              weaknesses={safeWeaknessProfile.weaknesses}
              onSelectWeakness={handlePracticeClick}
            />

            <SessionInsightsCard insights={safeAnalytics.insights} />
          </>
        )}

        {activeTab === 'profile' && (
          <>
            <TypingProfileCard
              summary={safeAnalytics.summary}
              profile={safeAnalytics.performanceProfile}
            />

            {/* Secondary Stats Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 font-mono">
              <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge/50 bg-panel/40 p-2.5">
                <span className="text-lg font-bold tabular-nums text-foreground">
                  {safeAnalytics.summary.rawWpm}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted">Raw WPM</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge/50 bg-panel/40 p-2.5">
                <span className="text-lg font-bold tabular-nums text-foreground">
                  {safeAnalytics.summary.cpm}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted">CPM</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge/50 bg-panel/40 p-2.5">
                <span className="text-lg font-bold tabular-nums text-emerald-400">
                  {safeAnalytics.summary.correctCharacters}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted">Correct</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge/50 bg-panel/40 p-2.5">
                <span className="text-lg font-bold tabular-nums text-error">
                  {safeAnalytics.summary.incorrectCharacters}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted">Uncorrected</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-md border border-panel-edge/50 bg-panel/40 p-2.5 col-span-2 sm:col-span-1">
                <span className="text-lg font-bold tabular-nums text-amber">
                  {safeAnalytics.summary.backspaceCount}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted">Backspaces</span>
              </div>
            </div>

            <SessionInsightsCard insights={safeAnalytics.insights} />
          </>
        )}

        {activeTab === 'rhythm' && (
          <>
            <SpeedRhythmChart rhythm={safeAnalytics.rhythm} />
            <SessionInsightsCard
              insights={safeAnalytics.insights.filter((i) => i.id.includes('rhythm') || i.id.includes('velocity') || i.id.includes('baseline'))}
            />
          </>
        )}

        {activeTab === 'keys' && (
          <>
            <ErrorIntelligenceCard
              summary={safeAnalytics.summary}
              topErrorKeys={safeAnalytics.topErrorKeys}
            />
            <WordPerformanceCard
              slowestWords={safeAnalytics.slowestWords}
              problematicWords={safeAnalytics.problematicWords}
              hesitations={safeAnalytics.hesitations}
            />
          </>
        )}
      </div>

      {/* Action Buttons: RETEST vs PRACTICE vs CHANGE TEST */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-panel-edge/60 pt-6">
        <button
          ref={buttonRef}
          type="button"
          onClick={onRestart}
          className={cn(
            'group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile bg-amber px-7 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background',
            'transition-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber',
          )}
        >
          <RotateCcw className="size-4" />
          <span>Retest Standard</span>
          <kbd className="rounded bg-black/20 px-1.5 py-0.5 text-[10px] text-background/90 group-hover:bg-black/30">
            ↵
          </kbd>
        </button>

        {safeWeaknessProfile?.recommendation && (
          <button
            type="button"
            onClick={() => handlePracticeClick(safeWeaknessProfile.recommendation)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile border border-amber/50 bg-amber/15 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-amber hover:bg-amber/25 transition-colors"
          >
            <Crosshair className="size-4" />
            <span>Practice Drill (P)</span>
          </button>
        )}

        {onChangeTest && (
          <button
            type="button"
            onClick={onChangeTest}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-tile border border-panel-edge bg-tile px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-muted hover:text-foreground hover:bg-tile-edge transition-colors"
          >
            <SlidersHorizontal className="size-4" />
            <span>Change Mode</span>
          </button>
        )}
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-muted">
        Press <kbd className="rounded border border-panel-edge px-1.5 py-0.5">Enter</kbd> to retest or{' '}
        <kbd className="rounded border border-panel-edge px-1.5 py-0.5">P</kbd> to launch targeted weakness drill
      </p>
    </div>
  )
}
