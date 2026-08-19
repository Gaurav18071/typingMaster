import { apiClient } from './client'

export interface PracticePlanDto {
  skillId: number
  primaryTarget: string
  secondaryTargets: string[]
  difficultyLevel: number
  levelName: string
  practiceMode: string
  promptText: string
  targetAccuracy: number
  currentMastery: number
  reason: string
  durationEstimateSeconds: number
  category: string
}

export interface CurrentFocusDto {
  skillId: number
  primaryTarget: string
  category: string
  difficultyLevel: number
  levelName: string
  masteryScore: number
  status: 'DETECTED' | 'PRACTICING' | 'IMPROVING' | 'NEAR_MASTERY' | 'MASTERED'
  targetAccuracy: number
  reason: string
  estimatedDurationSeconds: number
  secondaryTargets: string[]
  isSpacedReview: boolean
  lastPracticedAt: string | null
}

export interface SubmitPracticeEvaluationDto {
  target: string
  difficultyLevel: number
  accuracy: number
  wpm: number
  durationSeconds: number
  errors?: number
  backspaceCount?: number
  promptText?: string
}

export interface PracticeEvaluationDto {
  sessionId: number
  target: string
  previousMastery: number
  newMastery: number
  masteryDelta: number
  status: 'DETECTED' | 'PRACTICING' | 'IMPROVING' | 'NEAR_MASTERY' | 'MASTERED'
  previousLevel: number
  newLevel: number
  levelChange: number // -1, 0, +1
  evaluationMessage: string
  nextRecommendation: string
  isMastered: boolean
}

export interface UserSkillDto {
  id: number
  target: string
  skillCategory: string
  level: number
  masteryScore: number
  status: 'DETECTED' | 'PRACTICING' | 'IMPROVING' | 'NEAR_MASTERY' | 'MASTERED'
  lastAccuracy: number | null
  lastWpm: number | null
  totalPracticeCount: number
  lastPracticedAt: string | null
  nextReviewAt: string | null
}

export interface UserSkillProfileDto {
  masteredSkills: UserSkillDto[]
  nearMasterySkills: UserSkillDto[]
  improvingSkills: UserSkillDto[]
  needsPracticeSkills: UserSkillDto[]
  totalSkillsTracked: number
  overallMasteryAverage: number
}

export interface AdaptiveSessionSummaryDto {
  id: number
  primaryTarget: string
  difficultyLevel: number
  targetAccuracy: number
  actualAccuracy: number
  actualWpm: number
  levelChange: number
  previousMastery: number
  newMastery: number
  explanation: string
  completedAt: string
}

export const adaptiveApi = {
  async getCurrentFocus(): Promise<CurrentFocusDto> {
    return await apiClient<CurrentFocusDto>('/api/adaptive/current-focus')
  },

  async getNextPlan(): Promise<PracticePlanDto> {
    return await apiClient<PracticePlanDto>('/api/adaptive/next-plan')
  },

  async evaluatePractice(payload: SubmitPracticeEvaluationDto): Promise<PracticeEvaluationDto> {
    return await apiClient<PracticeEvaluationDto>('/api/adaptive/evaluate', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async getSkills(): Promise<UserSkillProfileDto> {
    return await apiClient<UserSkillProfileDto>('/api/adaptive/skills')
  },

  async getHistory(): Promise<AdaptiveSessionSummaryDto[]> {
    return await apiClient<AdaptiveSessionSummaryDto[]>('/api/adaptive/history')
  },
}
