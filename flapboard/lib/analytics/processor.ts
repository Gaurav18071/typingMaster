import { generateSessionInsights } from './insights'
import type {
  AccuracyTier,
  ConsistencyTier,
  ControlTier,
  HesitationEvent,
  KeyAnalytics,
  PerformanceDimensions,
  RawKeystrokeEvent,
  RawSessionInput,
  RhythmAnalytics,
  SessionSummary,
  SpeedTier,
  TypingSessionAnalytics,
  WordAnalytics,
} from './types'

function getSpeedTier(wpm: number): SpeedTier {
  if (wpm >= 90) return 'Master'
  if (wpm >= 70) return 'Advanced'
  if (wpm >= 50) return 'Proficient'
  if (wpm >= 30) return 'Intermediate'
  return 'Novice'
}

function getAccuracyTier(accuracy: number): AccuracyTier {
  if (accuracy === 100) return 'Flawless'
  if (accuracy >= 97) return 'Near Perfect'
  if (accuracy >= 93) return 'Strong'
  if (accuracy >= 85) return 'Fair'
  return 'Needs Focus'
}

function getConsistencyTier(consistency: number): ConsistencyTier {
  if (consistency >= 82) return 'Metronomic'
  if (consistency >= 70) return 'Stable'
  if (consistency >= 55) return 'Moderate'
  if (consistency >= 40) return 'Fluctuating'
  return 'Volatile'
}

function getControlTier(control: number): ControlTier {
  if (control >= 95) return 'Pristine'
  if (control >= 85) return 'High Precision'
  if (control >= 70) return 'Controlled'
  if (control >= 50) return 'Unsteady'
  return 'Erratic'
}

export function processSessionAnalytics(input: RawSessionInput): TypingSessionAnalytics {
  const {
    testId = `test_${Date.now()}`,
    mode,
    prompt,
    typed,
    elapsedSeconds,
    wpmSamples = [],
    rawWpmSamples = [],
    events = [],
  } = input

  const safeElapsed = Math.max(0.1, elapsedSeconds)
  const minutes = safeElapsed / 60

  // 1. Character & Error Classifications
  let correctCharacters = 0
  let uncorrectedErrors = 0

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === prompt[i]) {
      correctCharacters++
    } else {
      uncorrectedErrors++
    }
  }

  const backspaceEvents = events.filter((e) => e.isBackspace)
  const backspaceCount = backspaceEvents.length
  const totalKeystrokes = events.length

  // Calculate corrected errors:
  // Track positions where an error event occurred, but the final character at that position is correct.
  const errorPositions = new Set<number>()
  events.forEach((e) => {
    if (!e.isBackspace && !e.isCorrect) {
      errorPositions.add(e.charIndex)
    }
  })

  let correctedErrors = 0
  errorPositions.forEach((pos) => {
    if (pos < typed.length && typed[pos] === prompt[pos]) {
      correctedErrors++
    }
  })

  const incorrectCharacters = uncorrectedErrors
  const wpm = Math.max(0, Math.round(correctCharacters / 5 / minutes))
  const rawWpm = Math.max(0, Math.round(typed.length / 5 / minutes))
  const cpm = Math.max(0, Math.round(correctCharacters / minutes))
  const accuracy = typed.length === 0 ? 100 : Math.round((correctCharacters / typed.length) * 100)

  const summary: SessionSummary = {
    wpm,
    rawWpm,
    cpm,
    accuracy,
    elapsedSeconds: safeElapsed,
    totalKeystrokes,
    correctCharacters,
    incorrectCharacters,
    correctedErrors,
    uncorrectedErrors,
    backspaceCount,
  }

  // 2. Rhythm, IKIs and Consistency Analysis
  const nonBackspaceEvents = events.filter((e) => !e.isBackspace)
  const ikis: number[] = []

  for (let i = 1; i < nonBackspaceEvents.length; i++) {
    const diff = nonBackspaceEvents[i].timestamp - nonBackspaceEvents[i - 1].timestamp
    // Filter out long idle gaps (> 3500ms) from rhythm variance calculation
    if (diff > 0 && diff <= 3500) {
      ikis.push(diff)
    }
  }

  let avgIki = 0
  let ikiVariance = 0
  let ikiStdDev = 0
  let consistencyPercentage = 80

  if (ikis.length >= 3) {
    avgIki = ikis.reduce((sum, v) => sum + v, 0) / ikis.length
    ikiVariance = ikis.reduce((sum, v) => sum + Math.pow(v - avgIki, 2), 0) / ikis.length
    ikiStdDev = Math.sqrt(ikiVariance)
    const cv = avgIki > 0 ? ikiStdDev / avgIki : 0
    // Normalized consistency formula: metronomic typists have CV around 0.25 (consistency ~85-90%)
    consistencyPercentage = Math.max(10, Math.min(100, Math.round((1 - Math.min(1, cv * 0.7)) * 100)))
  } else if (accuracy === 100 && wpm > 0) {
    consistencyPercentage = 90
  }

  const cleanWpmSamples = wpmSamples.length > 0 ? wpmSamples : [wpm]
  const cleanRawSamples = rawWpmSamples.length > 0 ? rawWpmSamples : cleanWpmSamples
  const peakWpm = Math.max(...cleanWpmSamples, wpm)
  const lowWpm = Math.min(...cleanWpmSamples.filter((v) => v > 0), wpm)

  const rhythm: RhythmAnalytics = {
    consistencyPercentage,
    averageInterKeystrokeMs: Math.round(avgIki),
    interKeystrokeVariance: Math.round(ikiVariance),
    interKeystrokeStdDev: Math.round(ikiStdDev),
    wpmSamples: cleanWpmSamples,
    rawWpmSamples: cleanRawSamples,
    peakWpm,
    lowWpm: lowWpm === Infinity ? 0 : lowWpm,
  }

  // 3. Hesitation Detection (intervals >= 1000ms)
  const hesitations: HesitationEvent[] = []
  const promptWords = prompt.split(' ')

  for (let i = 1; i < nonBackspaceEvents.length; i++) {
    const diff = nonBackspaceEvents[i].timestamp - nonBackspaceEvents[i - 1].timestamp
    if (diff >= 1000) {
      const event = nonBackspaceEvents[i]
      const wordIdx = event.wordIndex
      const word = promptWords[wordIdx] || ''
      hesitations.push({
        charIndex: event.charIndex,
        wordIndex: wordIdx,
        word,
        expectedChar: event.expected,
        actualChar: event.key,
        pauseMs: Math.round(diff),
      })
    }
  }

  // 4. Character-Level Intelligence
  const keyMap = new Map<
    string,
    { total: number; errors: number; corrections: number; latencies: number[] }
  >()

  for (let i = 0; i < nonBackspaceEvents.length; i++) {
    const ev = nonBackspaceEvents[i]
    const key = ev.expected.toLowerCase()
    if (!keyMap.has(key)) {
      keyMap.set(key, { total: 0, errors: 0, corrections: 0, latencies: [] })
    }
    const record = keyMap.get(key)!
    record.total++
    if (!ev.isCorrect) {
      record.errors++
    }
    if (i > 0) {
      const latency = ev.timestamp - nonBackspaceEvents[i - 1].timestamp
      if (latency <= 3000) {
        record.latencies.push(latency)
      }
    }
  }

  const characterStats: KeyAnalytics[] = []
  keyMap.forEach((val, char) => {
    const avgLatency =
      val.latencies.length > 0
        ? Math.round(val.latencies.reduce((a, b) => a + b, 0) / val.latencies.length)
        : 0
    const keyAcc = val.total > 0 ? Math.round(((val.total - val.errors) / val.total) * 100) : 100
    characterStats.push({
      char,
      totalTyped: val.total,
      errors: val.errors,
      corrections: val.corrections,
      accuracy: keyAcc,
      avgLatencyMs: avgLatency,
    })
  })

  // Top error-prone keys
  const topErrorKeys = characterStats
    .filter((k) => k.errors > 0)
    .sort((a, b) => b.errors - a.errors || a.accuracy - b.accuracy)
    .slice(0, 5)
    .map((k) => ({ char: k.char, errors: k.errors, accuracy: k.accuracy }))

  // 5. Word-Level Intelligence
  const wordStats: WordAnalytics[] = []
  let currentWordStartChar = 0

  promptWords.forEach((word, wIdx) => {
    const wordEndChar = currentWordStartChar + word.length
    // Find all events belonging to this word
    const wordEvents = events.filter(
      (e) => e.charIndex >= currentWordStartChar && e.charIndex < wordEndChar,
    )

    if (wordEvents.length > 0) {
      const firstTs = wordEvents[0].timestamp
      const lastTs = wordEvents[wordEvents.length - 1].timestamp
      const durationMs = Math.max(80, Math.round(lastTs - firstTs))
      const wordWpm = Math.round(((word.length + 1) / 5) / (durationMs / 60000))
      const errorCount = wordEvents.filter((e) => !e.isBackspace && !e.isCorrect).length
      const typedSlice = typed.slice(currentWordStartChar, wordEndChar)
      const isCorrect = typedSlice === word
      const hasHesitation = hesitations.some((h) => h.wordIndex === wIdx)

      wordStats.push({
        wordIndex: wIdx,
        word,
        typedWord: typedSlice,
        durationMs,
        wpm: isNaN(wordWpm) || wordWpm < 0 ? 0 : wordWpm,
        isCorrect,
        errorCount,
        corrected: errorCount > 0 && isCorrect,
        hasHesitation,
      })
    }

    currentWordStartChar = wordEndChar + 1 // +1 for the space
  })

  const slowestWords = [...wordStats]
    .filter((w) => w.word.length >= 3)
    .sort((a, b) => b.durationMs - a.durationMs)
    .slice(0, 4)
    .map((w) => ({ word: w.word, durationMs: w.durationMs, wpm: w.wpm }))

  const problematicWords = wordStats
    .filter((w) => w.errorCount > 0)
    .sort((a, b) => b.errorCount - a.errorCount)
    .slice(0, 4)
    .map((w) => ({ word: w.word, errors: w.errorCount, corrected: w.corrected }))

  // 6. Performance Dimensions Profile Scoring
  const speedScore = Math.min(100, Math.max(0, Math.round((wpm / 120) * 100)))
  const accuracyScore = accuracy
  const consistencyScore = consistencyPercentage
  const controlPenalty = uncorrectedErrors * 8 + (backspaceCount > 0 ? Math.min(30, backspaceCount * 1.5) : 0)
  const controlScore = Math.max(0, Math.min(100, Math.round(100 - controlPenalty)))

  const performanceProfile: PerformanceDimensions = {
    speedScore,
    accuracyScore,
    consistencyScore,
    controlScore,
    speedTier: getSpeedTier(wpm),
    accuracyTier: getAccuracyTier(accuracy),
    consistencyTier: getConsistencyTier(consistencyPercentage),
    controlTier: getControlTier(controlScore),
  }

  // 7. Deterministic Insights Generation
  const insights = generateSessionInsights({
    summary,
    profile: performanceProfile,
    rhythm,
    hesitations,
    characterStats,
    topErrorKeys,
    wordStats,
    slowestWords,
  })

  return {
    testId,
    mode,
    targetText: prompt,
    typedText: typed,
    completedAt: new Date().toISOString(),
    summary,
    performanceProfile,
    rhythm,
    hesitations,
    characterStats,
    topErrorKeys,
    wordStats,
    slowestWords,
    problematicWords,
    insights,
  }
}
