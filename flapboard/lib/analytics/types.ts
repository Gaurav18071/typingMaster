export interface RawKeystrokeEvent {
  key: string
  expected: string
  timestamp: number // performance.now() in ms
  isCorrect: boolean
  isBackspace: boolean
  charIndex: number
  wordIndex: number
}

export type SpeedTier = 'Novice' | 'Intermediate' | 'Proficient' | 'Advanced' | 'Master'
export type AccuracyTier = 'Needs Focus' | 'Fair' | 'Strong' | 'Near Perfect' | 'Flawless'
export type ConsistencyTier = 'Volatile' | 'Fluctuating' | 'Moderate' | 'Stable' | 'Metronomic'
export type ControlTier = 'Erratic' | 'Unsteady' | 'Controlled' | 'High Precision' | 'Pristine'

export interface PerformanceDimensions {
  speedScore: number // 0 - 100 (normalized to 120 WPM standard)
  accuracyScore: number // 0 - 100
  consistencyScore: number // 0 - 100
  controlScore: number // 0 - 100
  speedTier: SpeedTier
  accuracyTier: AccuracyTier
  consistencyTier: ConsistencyTier
  controlTier: ControlTier
}

export interface KeyAnalytics {
  char: string
  totalTyped: number
  errors: number
  corrections: number
  accuracy: number
  avgLatencyMs: number
}

export interface WordAnalytics {
  wordIndex: number
  word: string
  typedWord: string
  durationMs: number
  wpm: number
  isCorrect: boolean
  errorCount: number
  corrected: boolean
  hasHesitation: boolean
}

export interface HesitationEvent {
  charIndex: number
  wordIndex: number
  word: string
  expectedChar: string
  actualChar: string
  pauseMs: number
}

export interface TypingInsight {
  id: string
  type: 'positive' | 'neutral' | 'improvement'
  title: string
  description: string
}

export interface SessionSummary {
  wpm: number
  rawWpm: number
  cpm: number
  accuracy: number
  elapsedSeconds: number
  totalKeystrokes: number
  correctCharacters: number
  incorrectCharacters: number
  correctedErrors: number
  uncorrectedErrors: number
  backspaceCount: number
}

export interface RhythmAnalytics {
  consistencyPercentage: number
  averageInterKeystrokeMs: number
  interKeystrokeVariance: number
  interKeystrokeStdDev: number
  wpmSamples: number[]
  rawWpmSamples: number[]
  peakWpm: number
  lowWpm: number
}

export interface TypingSessionAnalytics {
  testId: string
  mode: { kind: 'time' | 'words'; value: number }
  targetText: string
  typedText: string
  completedAt: string // ISO string
  summary: SessionSummary
  performanceProfile: PerformanceDimensions
  rhythm: RhythmAnalytics
  hesitations: HesitationEvent[]
  characterStats: KeyAnalytics[]
  topErrorKeys: Array<{ char: string; errors: number; accuracy: number }>
  wordStats: WordAnalytics[]
  slowestWords: Array<{ word: string; durationMs: number; wpm: number }>
  problematicWords: Array<{ word: string; errors: number; corrected: boolean }>
  insights: TypingInsight[]
}

export interface RawSessionInput {
  testId?: string
  mode: { kind: 'time' | 'words'; value: number }
  prompt: string
  typed: string
  elapsedSeconds: number
  wpmSamples: number[]
  rawWpmSamples?: number[]
  events: RawKeystrokeEvent[]
}
