import type {
  HesitationEvent,
  KeyAnalytics,
  PerformanceDimensions,
  RhythmAnalytics,
  SessionSummary,
  TypingInsight,
  WordAnalytics,
} from './types'

export function generateSessionInsights(params: {
  summary: SessionSummary
  profile: PerformanceDimensions
  rhythm: RhythmAnalytics
  hesitations: HesitationEvent[]
  characterStats: KeyAnalytics[]
  topErrorKeys: Array<{ char: string; errors: number; accuracy: number }>
  wordStats: WordAnalytics[]
  slowestWords: Array<{ word: string; durationMs: number; wpm: number }>
}): TypingInsight[] {
  const { summary, profile, rhythm, hesitations, topErrorKeys, wordStats } = params
  const insights: TypingInsight[] = []

  // 1. Overall Speed & Accuracy Insight
  if (summary.accuracy === 100 && summary.wpm >= 40) {
    insights.push({
      id: 'flawless-execution',
      type: 'positive',
      title: 'Flawless Precision',
      description: `Zero errors recorded across ${summary.correctCharacters} characters. Flawless keystroke accuracy.`,
    })
  } else if (summary.accuracy >= 97 && summary.wpm >= 60) {
    insights.push({
      id: 'high-performance',
      type: 'positive',
      title: 'High Velocity & Control',
      description: `You maintained a strong ${summary.wpm} WPM while keeping precision at ${summary.accuracy}%.`,
    })
  } else if (summary.accuracy < 92) {
    insights.push({
      id: 'accuracy-focus',
      type: 'improvement',
      title: 'Accuracy Priority',
      description: `Accuracy was ${summary.accuracy}%. Slowing down slightly to eliminate typos will naturally increase net WPM.`,
    })
  }

  // 2. Correction & Error Classification Insight
  if (summary.correctedErrors > 0 && summary.uncorrectedErrors === 0) {
    insights.push({
      id: 'strong-correction',
      type: 'positive',
      title: 'Active Correction Discipline',
      description: `All ${summary.correctedErrors} typing mistakes were caught and fixed in real-time, leaving zero uncorrected errors.`,
    })
  } else if (summary.uncorrectedErrors > 0) {
    insights.push({
      id: 'uncorrected-errors',
      type: 'improvement',
      title: 'Uncorrected Errors Remaining',
      description: `${summary.uncorrectedErrors} typo${summary.uncorrectedErrors > 1 ? 's were' : ' was'} left uncorrected in the final text.`,
    })
  }

  // 3. Backspace & Motion Efficiency
  if (summary.totalKeystrokes > 20 && summary.backspaceCount > summary.totalKeystrokes * 0.12) {
    insights.push({
      id: 'high-backspaces',
      type: 'neutral',
      title: 'Backspace Overhead',
      description: `${summary.backspaceCount} backspaces pressed (${Math.round((summary.backspaceCount / summary.totalKeystrokes) * 100)}% of keystrokes). Smoother pacing will reduce backspace overhead.`,
    })
  }

  // 4. Rhythm & Consistency Insight
  if (rhythm.consistencyPercentage >= 78) {
    insights.push({
      id: 'metronomic-rhythm',
      type: 'positive',
      title: 'Steady Rhythm',
      description: `High typing consistency (${rhythm.consistencyPercentage}%). Your keystrokes maintained uniform intervals throughout.`,
    })
  } else if (rhythm.consistencyPercentage < 55 && rhythm.wpmSamples.length >= 3) {
    insights.push({
      id: 'bursty-rhythm',
      type: 'neutral',
      title: 'Fluctuating Pace',
      description: `Your typing speed fluctuated between ${rhythm.lowWpm} and ${rhythm.peakWpm} WPM. Focusing on a steady cadence improves endurance.`,
    })
  }

  // 5. Word Complexity Analysis
  const longWords = wordStats.filter((w) => w.word.length >= 6)
  const shortWords = wordStats.filter((w) => w.word.length < 6)
  if (longWords.length >= 2 && shortWords.length >= 2) {
    const longWordErrors = longWords.reduce((acc, w) => acc + w.errorCount, 0)
    const shortWordErrors = shortWords.reduce((acc, w) => acc + w.errorCount, 0)
    const longErrRate = longWordErrors / longWords.length
    const shortErrRate = shortWordErrors / shortWords.length

    if (longErrRate > shortErrRate * 1.8 && longWordErrors >= 2) {
      const sampleWord = longWords.find((w) => w.errorCount > 0)?.word || 'complex words'
      insights.push({
        id: 'long-word-friction',
        type: 'improvement',
        title: 'Longer Word Friction',
        description: `Error frequency was higher on longer words (e.g. "${sampleWord}"). Slowing down slightly for multi-syllable words helps maintain flow.`,
      })
    }
  }

  // 6. Key-Specific Bottlenecks
  if (topErrorKeys.length > 0 && topErrorKeys[0].errors >= 2) {
    const top = topErrorKeys[0]
    const keyName = top.char === ' ' ? 'Spacebar' : `'${top.char.toUpperCase()}'`
    insights.push({
      id: 'key-bottleneck',
      type: 'neutral',
      title: `Key Bottleneck: ${keyName}`,
      description: `${keyName} had ${top.errors} mistake${top.errors > 1 ? 's' : ''} (${top.accuracy}% key accuracy).`,
    })
  }

  // 7. Hesitation / Pause Patterns
  if (hesitations.length >= 2) {
    const sampleWord = hesitations[0].word
    insights.push({
      id: 'hesitations-detected',
      type: 'neutral',
      title: 'Hesitation Pauses',
      description: `Recorded ${hesitations.length} pause${hesitations.length > 1 ? 's' : ''} > 1.0s, including a ${Math.round(hesitations[0].pauseMs / 100) / 10}s pause on "${sampleWord}".`,
    })
  }

  // Default fallback if session was too short or standard
  if (insights.length === 0) {
    insights.push({
      id: 'solid-baseline',
      type: 'positive',
      title: 'Solid Baseline',
      description: `Clean typing session. Speed ${summary.wpm} WPM with ${summary.accuracy}% accuracy.`,
    })
  }

  return insights.slice(0, 4) // Present top 3-4 most relevant insights
}
