import { apiClient } from './client'

export interface WeaknessItemDto {
  area: string
  evidence: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH'
}

export interface RecommendationItemDto {
  type: 'ACCURACY' | 'SPEED' | 'RHYTHM' | 'KEY_PATTERN' | 'WORD_PATTERN'
  instruction: string
  target: string
}

export interface AiCoachResponseDto {
  summary: string
  strengths: string[]
  weaknesses: WeaknessItemDto[]
  recommendations: RecommendationItemDto[]
  recommendedDifficulty: 'EASY' | 'MEDIUM' | 'HARD'
  practiceFocus: string[]
  nextSessionGoal: string
  provider: 'LLM' | 'DETERMINISTIC_FALLBACK'
  analyzedAt: string
}

export interface AiAnalysisRequestDto {
  sessionId?: number
  mode?: string
  durationSeconds?: number
  wpm?: number
  rawWpm?: number
  accuracy?: number
  cpm?: number
  totalCharacters?: number
  correctCharacters?: number
  incorrectCharacters?: number
  backspaceCount?: number
  weakCharacters?: string[]
  weakWords?: string[]
  errorPatterns?: string[]
}

export const aiCoachApi = {
  async getTypingAnalysis(payload: AiAnalysisRequestDto): Promise<AiCoachResponseDto> {
    return await apiClient<AiCoachResponseDto>('/api/ai/typing-analysis', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
}
