import { apiClient } from './client'
import type { TypingSessionDto } from './types'

export interface DashboardOverviewDto {
  bestWpm: number
  avgWpm: number
  avgAccuracy: number
  totalTests: number
  totalTimeSeconds: number
  latestWpm: number
  latestAccuracy: number
  last7DaysTests: number
  last7DaysAvgWpm: number
  wpmChangeLast7Days: number
}

export interface TrendHistoryPointDto {
  testIndex: number
  sessionId: number
  wpm: number
  rawWpm: number
  accuracy: number
  durationSeconds: number
  mode: string
  completedAt: string
}

export interface ProgressTrendsDto {
  historyPoints: TrendHistoryPointDto[]
  trendStatus: 'IMPROVING' | 'STABLE' | 'DECLINING' | 'INSUFFICIENT_DATA'
  wpmSlope: number
  accuracySlope: number
  trendMessage: string
  speedAccuracyInsight: string
  movingAvgWpm: number
}

export interface PersonalRecordsDto {
  fastestWpm: number | null
  fastestDate: string | null
  fastestMode: string | null
  bestAccuracy: number | null
  bestAccuracyDate: string | null
  bestAccuracyMode: string | null
  highestCpm: number | null
  highestCpmDate: string | null
  longestDurationSeconds: number | null
  cleanestRunWpm: number | null
  cleanestRunAccuracy: number | null
  cleanestRunBackspaces: number | null
}

export interface WeaknessProgressItemDto {
  target: string
  category: string
  currentErrorRate: number
  previousErrorRate: number
  errorRateDelta: number
  status: 'IMPROVING' | 'NEEDS_PRACTICE' | 'PERSISTENT' | 'RESOLVED'
  practiceCount: number
}

export interface WeaknessProgressDto {
  activeWeaknesses: WeaknessProgressItemDto[]
  improvingWeaknesses: WeaknessProgressItemDto[]
  persistentWeaknesses: WeaknessProgressItemDto[]
  totalWeaknessesTracked: number
}

export interface PracticeHistoryItemDto {
  id: number
  target: string
  category: string
  beforeAccuracy: number
  afterAccuracy: number
  accuracyDelta: number
  wpm: number
  completedAt: string
}

export interface NextActionRecommendationDto {
  actionType: 'PRACTICE_TARGET' | 'TAKE_TEST' | 'PUSH_SPEED' | 'FOCUS_ACCURACY'
  title: string
  description: string
  target: string | null
  category: string | null
  buttonText: string
  drillType: string | null
}

export const progressApi = {
  async getOverview(): Promise<DashboardOverviewDto> {
    return await apiClient<DashboardOverviewDto>('/api/progress/overview')
  },

  async getTrends(): Promise<ProgressTrendsDto> {
    return await apiClient<ProgressTrendsDto>('/api/progress/trends')
  },

  async getRecords(): Promise<PersonalRecordsDto> {
    return await apiClient<PersonalRecordsDto>('/api/progress/records')
  },

  async getWeaknesses(): Promise<WeaknessProgressDto> {
    return await apiClient<WeaknessProgressDto>('/api/progress/weaknesses')
  },

  async getPracticeHistory(): Promise<PracticeHistoryItemDto[]> {
    return await apiClient<PracticeHistoryItemDto[]>('/api/progress/practice-history')
  },

  async getRecommendation(): Promise<NextActionRecommendationDto> {
    return await apiClient<NextActionRecommendationDto>('/api/progress/recommendation')
  },

  async getSessionDetail(id: number): Promise<TypingSessionDto> {
    return await apiClient<TypingSessionDto>(`/api/typing/sessions/${id}`)
  },
}
