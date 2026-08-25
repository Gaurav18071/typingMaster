// API Contract Types for Flapboard Backend

export interface UserDto {
  id: number
  name?: string
  displayName: string
  email: string
  role?: 'USER' | 'ADMIN'
  createdAt: string
}

export interface AuthResponseDto {
  token: string
  tokenType: string
  user: UserDto
}

export interface CreateTypingSessionDto {
  mode: string
  durationSeconds: number
  wpm: number
  rawWpm: number
  accuracy: number
  cpm: number
  totalCharacters: number
  correctCharacters: number
  incorrectCharacters: number
  correctedErrors?: number
  uncorrectedErrors?: number
  backspaceCount?: number
  completedAt?: string
  weaknesses?: { target: string; category: string; errorRate: number; status?: string }[]
  isPractice?: boolean
  practiceTarget?: string
}

export interface TypingSessionDto {
  id: number
  userId: number
  mode: string
  durationSeconds: number
  wpm: number
  rawWpm: number
  accuracy: number
  cpm: number
  totalCharacters: number
  correctCharacters: number
  incorrectCharacters: number
  correctedErrors: number
  uncorrectedErrors: number
  backspaceCount: number
  completedAt: string
}

export interface UserProgressDto {
  user: UserDto
  bestWpm: number
  avgWpm: number
  avgAccuracy: number
  totalTests: number
  totalTimeSeconds: number
  latestSession: TypingSessionDto | null
}

export interface PageResponse<T> {
  content: T[]
  pageable: {
    pageNumber: number
    pageSize: number
  }
  totalElements: number
  totalPages: number
  last: boolean
  first: boolean
  empty: boolean
}

export interface ApiErrorDto {
  timestamp: string
  status: number
  error: string
  message: string
  path?: string
  fieldErrors?: string[]
}
