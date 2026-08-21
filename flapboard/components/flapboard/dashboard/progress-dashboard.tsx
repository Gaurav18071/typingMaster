'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import {
  progressApi,
  DashboardOverviewDto,
  PerformanceIntelligenceDto,
  ProgressTrendsDto,
  PersonalRecordsDto,
  WeaknessProgressDto,
  PracticeHistoryItemDto,
  NextActionRecommendationDto,
  SessionComparisonDto,
  AdaptiveEffectivenessDto,
  CharacterInsightsDto,
} from '@/lib/api/progress'
import { adaptiveApi, UserSkillProfileDto, CurrentFocusDto } from '@/lib/api/adaptive'
import { typingApi } from '@/lib/api/typing'
import type { TypingSessionDto } from '@/lib/api/types'
import { CurrentFocusCard } from './current-focus-card'
import { OverviewMetricsCard } from './overview-metrics-card'
import { SessionComparisonCard } from './session-comparison-card'
import { AdaptiveEffectivenessCard } from './adaptive-effectiveness-card'
import { CharacterInsightsCard } from './character-insights-card'
import { WpmTrendChart } from './wpm-trend-chart'
import { PersonalRecordsCard } from './personal-records-card'
import { WeaknessProgressCard } from './weakness-progress-card'
import { PracticeHistoryCard } from './practice-history-card'
import { RecentSessionsList } from './recent-sessions-list'
import { NextActionCard } from './next-action-card'
import { SessionDetailModal } from './session-detail-modal'
import { DashboardEmptyState } from './dashboard-empty-state'
import { MasteryOverviewCard } from './mastery-overview-card'
import { AdaptiveTrainerModal } from '@/components/flapboard/adaptive/adaptive-trainer-modal'
import { Activity, RefreshCw, AlertCircle, Lock, Play, Target } from 'lucide-react'

export function ProgressDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading: authLoading, openLoginModal } = useAuth()

  const [currentFocus, setCurrentFocus] = useState<CurrentFocusDto | null>(null)
  const [overview, setOverview] = useState<DashboardOverviewDto | null>(null)
  const [performanceIntelligence, setPerformanceIntelligence] = useState<PerformanceIntelligenceDto | null>(null)
  const [sessionComparison, setSessionComparison] = useState<SessionComparisonDto | null>(null)
  const [adaptiveEffectiveness, setAdaptiveEffectiveness] = useState<AdaptiveEffectivenessDto | null>(null)
  const [characterInsights, setCharacterInsights] = useState<CharacterInsightsDto | null>(null)
  const [trends, setTrends] = useState<ProgressTrendsDto | null>(null)
  const [records, setRecords] = useState<PersonalRecordsDto | null>(null)
  const [weaknesses, setWeaknesses] = useState<WeaknessProgressDto | null>(null)
  const [practiceHistory, setPracticeHistory] = useState<PracticeHistoryItemDto[]>([])
  const [recommendation, setRecommendation] = useState<NextActionRecommendationDto | null>(null)
  const [recentSessions, setRecentSessions] = useState<TypingSessionDto[]>([])
  const [skillProfile, setSkillProfile] = useState<UserSkillProfileDto | null>(null)
  const [isTrainerOpen, setIsTrainerOpen] = useState(false)

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedSession, setSelectedSession] = useState<TypingSessionDto | null>(null)

  const loadDashboardData = async () => {
    if (!isAuthenticated) return
    setIsLoading(true)
    setError(null)

    try {
      const [
        focusRes,
        overviewRes,
        intelRes,
        comparisonRes,
        effectivenessRes,
        insightsRes,
        trendsRes,
        recordsRes,
        weaknessesRes,
        practiceRes,
        recRes,
        sessionsRes,
        skillsRes,
      ] = await Promise.all([
        adaptiveApi.getCurrentFocus().catch(() => null),
        progressApi.getOverview(),
        progressApi.getPerformanceIntelligence().catch(() => null),
        progressApi.getComparison().catch(() => null),
        progressApi.getAdaptiveEffectiveness().catch(() => null),
        progressApi.getCharacterInsights().catch(() => null),
        progressApi.getTrends(),
        progressApi.getRecords(),
        progressApi.getWeaknesses(),
        progressApi.getPracticeHistory(),
        progressApi.getRecommendation(),
        typingApi.getSessions(),
        adaptiveApi.getSkills().catch(() => null),
      ])

      if (focusRes) setCurrentFocus(focusRes)
      setOverview(overviewRes)
      if (intelRes) setPerformanceIntelligence(intelRes)
      if (comparisonRes) setSessionComparison(comparisonRes)
      if (effectivenessRes) setAdaptiveEffectiveness(effectivenessRes)
      if (insightsRes) setCharacterInsights(insightsRes)
      setTrends(trendsRes)
      setRecords(recordsRes)
      setWeaknesses(weaknessesRes)
      setPracticeHistory(practiceRes)
      setRecommendation(recRes)
      setRecentSessions(sessionsRes)
      if (skillsRes) setSkillProfile(skillsRes)
    } catch (err: any) {
      console.error('Failed to load dashboard data:', err)
      setError(err?.message || 'Failed to load progress analytics')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData()
    } else if (!authLoading) {
      setIsLoading(false)
    }
  }, [isAuthenticated, authLoading])

  const handleExecuteAction = (rec: NextActionRecommendationDto) => {
    if (rec.actionType === 'PRACTICE_TARGET' && rec.target) {
      router.push(`/?practice=${encodeURIComponent(rec.target)}&drill=${encodeURIComponent(rec.drillType || 'targeted_keys')}`)
    } else {
      router.push('/')
    }
  }

  const handleLaunchTargetPractice = (target: string, drillType: string) => {
    router.push(`/?practice=${encodeURIComponent(target)}&drill=${encodeURIComponent(drillType)}`)
  }

  // 1. Unauthenticated View
  if (!authLoading && !isAuthenticated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
          <Lock className="h-8 w-8 text-amber-400" />
        </div>
        <h2 className="mt-6 font-mono text-2xl font-bold text-neutral-100 md:text-3xl">
          Progress Tracking Requires Authentication
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-neutral-400">
          Sign in or create a free account to persist your typing runs, analyze velocity trajectories, and monitor weakness improvements over time.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={openLoginModal}
            className="rounded-lg bg-amber-500 px-6 py-3 font-mono text-sm font-bold text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition hover:bg-amber-400"
          >
            Sign In to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // 2. Loading Skeleton View
  if (isLoading || authLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="h-8 w-48 animate-pulse rounded bg-neutral-800" />
          <div className="h-8 w-24 animate-pulse rounded bg-neutral-800" />
        </div>
        <div className="h-44 animate-pulse rounded-2xl bg-neutral-900 border border-white/5" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-neutral-900 border border-white/5" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-xl bg-neutral-900 border border-white/5" />
      </div>
    )
  }

  // 3. Error Fallback
  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-rose-400" />
        <h3 className="mt-4 font-mono text-xl font-bold text-neutral-100">Unable to Load Progress</h3>
        <p className="mt-2 text-xs text-neutral-400">{error}</p>
        <button
          onClick={loadDashboardData}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 font-mono text-xs font-semibold text-neutral-200 hover:bg-neutral-700 transition"
        >
          <RefreshCw className="h-4 w-4" /> Retry
        </button>
      </div>
    )
  }

  // 4. Empty State (0 tests)
  if (!overview || overview.totalTests === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DashboardEmptyState />
      </div>
    )
  }

  // 5. Full Active Dashboard
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      {/* Header Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/5 pb-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            // Flapboard Advanced Performance Intelligence
          </div>
          <h1 className="mt-1 font-mono text-2xl font-black tracking-tight text-neutral-100">
            Performance Intelligence Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsTrainerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-1.5 font-mono text-xs font-bold text-amber-400 transition hover:bg-amber-500/20"
          >
            <Target className="h-3.5 w-3.5" />
            Adaptive Practice
          </button>
          <button
            onClick={loadDashboardData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-neutral-900 px-3 py-1.5 font-mono text-xs text-neutral-300 transition hover:border-amber-500/40 hover:text-neutral-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-1.5 font-mono text-xs font-bold text-neutral-950 shadow-[0_0_15px_rgba(245,158,11,0.2)] transition hover:bg-amber-400"
          >
            <Play className="h-3.5 w-3.5 fill-neutral-950" />
            New Test
          </button>
        </div>
      </div>

      {/* 1. CURRENT FOCUS Component (Adaptive Learning Engine Spotlight) */}
      <CurrentFocusCard
        focus={currentFocus}
        onStartPractice={() => setIsTrainerOpen(true)}
      />

      {/* 2. Overview Metrics & Consistency / Streak Intel */}
      <OverviewMetricsCard overview={performanceIntelligence || overview} />

      {/* 3. Session-over-Session Comparison */}
      {sessionComparison && sessionComparison.hasComparison && (
        <SessionComparisonCard comparison={sessionComparison} />
      )}

      {/* 4. Adaptive Drill Effectiveness */}
      {adaptiveEffectiveness && adaptiveEffectiveness.totalAdaptiveDrills > 0 && (
        <AdaptiveEffectivenessCard effectiveness={adaptiveEffectiveness} />
      )}

      {/* 5. Key & Bigram Diagnostic Matrix */}
      {characterInsights && (
        <CharacterInsightsCard insights={characterInsights} />
      )}

      {/* 6. Skill Mastery & Adaptive Learning Matrix */}
      <MasteryOverviewCard
        profile={skillProfile}
        onLaunchSkillPractice={(target, level) => {
          router.push(`/?practice=${encodeURIComponent(target)}&level=${level}&drill=adaptive_drill`)
        }}
      />

      {/* 7. Next Recommended Action */}
      {recommendation && (
        <NextActionCard
          recommendation={recommendation}
          onExecuteAction={handleExecuteAction}
        />
      )}

      {/* 8. WPM & Accuracy Trend Graph with 7-Session Moving Average */}
      {trends && <WpmTrendChart trends={trends} />}

      {/* 9. Personal Records & Weakness Evolution Grid */}
      <div className="grid grid-cols-1 gap-6">
        {records && <PersonalRecordsCard records={records} />}
        {weaknesses && (
          <WeaknessProgressCard
            weaknesses={weaknesses}
            onLaunchPractice={handleLaunchTargetPractice}
          />
        )}
      </div>

      {/* 10. Targeted Practice History */}
      {practiceHistory.length > 0 && (
        <PracticeHistoryCard history={practiceHistory} />
      )}

      {/* 11. Recent Sessions Table */}
      <RecentSessionsList
        sessions={recentSessions}
        onSelectSession={(s) => setSelectedSession(s)}
      />

      {/* Detail Modal */}
      <SessionDetailModal
        session={selectedSession}
        isOpen={!!selectedSession}
        onClose={() => setSelectedSession(null)}
      />

      {/* Adaptive Trainer Modal */}
      <AdaptiveTrainerModal
        isOpen={isTrainerOpen}
        onClose={() => setIsTrainerOpen(false)}
        onLaunchDrillInEngine={(prompt, title, focus, target, level) => {
          router.push(`/?practice=${encodeURIComponent(target)}&level=${level}&drill=adaptive_drill`)
        }}
      />
    </div>
  )
}
