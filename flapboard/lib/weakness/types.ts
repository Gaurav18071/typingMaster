export type WeaknessCategory =
  | 'character'
  | 'bigram'
  | 'word'
  | 'speed_drop'
  | 'hesitation'
  | 'consistency'

export type WeaknessConfidence = 'HIGH' | 'MEDIUM' | 'LOW'
export type WeaknessSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export interface WeaknessEvidence {
  occurrences: number
  errors: number
  hesitations: number
  avgLatencyMs: number
  errorRate: number // 0 to 1
  sampleWords?: string[]
}

export interface WeaknessItem {
  id: string
  category: WeaknessCategory
  target: string // e.g. 'R', 'TH', 'through', 'Multi-syllable Words'
  title: string
  description: string
  metricSummary: string // e.g. '18% error rate (3 errors / 16 typed)'
  evidence: WeaknessEvidence
  confidence: WeaknessConfidence
  confidenceScore: number // 0 to 100
  severity: WeaknessSeverity
  severityScore: number // 0 to 100
}

export type DrillType =
  | 'targeted_keys'
  | 'bigram_flow'
  | 'problem_words'
  | 'rhythm_pacing'
  | 'speed_mastery'

export interface PracticeRecommendation {
  id: string
  title: string
  focus: string
  description: string
  drillPrompt: string
  drillType: DrillType
  wordCount: number
  targetKeys: string[]
}

export interface WeaknessProfile {
  primaryWeakness: WeaknessItem | null
  weaknesses: WeaknessItem[]
  hasWeaknesses: boolean
  recommendation: PracticeRecommendation
}

export interface PracticeContext {
  active: boolean
  title: string
  focus: string
  weaknessId?: string
}
