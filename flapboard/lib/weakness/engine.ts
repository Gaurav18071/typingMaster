import type { RawKeystrokeEvent, TypingSessionAnalytics } from '../analytics/types'
import { generatePracticeRecommendation } from './practice-generator'
import type {
  WeaknessConfidence,
  WeaknessItem,
  WeaknessProfile,
  WeaknessSeverity,
} from './types'

export function analyzeWeaknesses(
  analytics: TypingSessionAnalytics,
  events: RawKeystrokeEvent[] = [],
): WeaknessProfile {
  const { summary, rhythm, characterStats, wordStats, hesitations, targetText } = analytics
  const detectedWeaknesses: WeaknessItem[] = []
  const avgIki = rhythm.averageInterKeystrokeMs || 180

  // -------------------------------------------------------------
  // 1. Character Weaknesses (Systemic Key Friction)
  // -------------------------------------------------------------
  characterStats.forEach((keyStat) => {
    const { char, totalTyped, errors, avgLatencyMs } = keyStat
    if (char === ' ' || totalTyped < 2) return

    const errorRate = totalTyped > 0 ? errors / totalTyped : 0

    // Evidence threshold: at least 2 typed and either 2+ errors or >=15% error rate with at least 1 error
    if (errors >= 2 || (errors >= 1 && errorRate >= 0.15)) {
      const confidenceScore = Math.min(
        100,
        Math.round((totalTyped / 8) * 60 + (errors / totalTyped) * 40),
      )
      const severityScore = Math.min(
        100,
        Math.round(errorRate * 70 + Math.min(30, errors * 10)),
      )

      let confidence: WeaknessConfidence = 'LOW'
      if (confidenceScore >= 70) confidence = 'HIGH'
      else if (confidenceScore >= 45) confidence = 'MEDIUM'

      let severity: WeaknessSeverity = 'LOW'
      if (severityScore >= 75) severity = 'CRITICAL'
      else if (severityScore >= 50) severity = 'HIGH'
      else if (severityScore >= 30) severity = 'MEDIUM'

      const keyUpper = char.toUpperCase()

      detectedWeaknesses.push({
        id: `weakness_key_${char}`,
        category: 'character',
        target: keyUpper,
        title: `Key '${keyUpper}' Friction`,
        description: `Frequent errors when typing key '${keyUpper}'. Average keystroke latency was ${avgLatencyMs}ms.`,
        metricSummary: `${Math.round(errorRate * 100)}% error rate (${errors} mistake${errors > 1 ? 's' : ''} / ${totalTyped} typed)`,
        evidence: {
          occurrences: totalTyped,
          errors,
          hesitations: 0,
          avgLatencyMs,
          errorRate,
        },
        confidence,
        confidenceScore,
        severity,
        severityScore,
      })
    }
  })

  // -------------------------------------------------------------
  // 2. Character-Pair (Bigram) Weaknesses
  // -------------------------------------------------------------
  const nonBackspaceEvents = events.filter((e) => !e.isBackspace)
  const bigramMap = new Map<
    string,
    { occurrences: number; errors: number; hesitations: number; latencies: number[]; words: Set<string> }
  >()

  const promptWords = targetText.split(' ')

  for (let i = 1; i < nonBackspaceEvents.length; i++) {
    const prev = nonBackspaceEvents[i - 1]
    const curr = nonBackspaceEvents[i]

    // Only inspect pairs in the same word
    if (prev.wordIndex === curr.wordIndex && curr.expected && prev.expected) {
      const pair = (prev.expected + curr.expected).toLowerCase()
      if (pair.trim().length === 2 && !pair.includes(' ')) {
        if (!bigramMap.has(pair)) {
          bigramMap.set(pair, { occurrences: 0, errors: 0, hesitations: 0, latencies: [], words: new Set() })
        }
        const record = bigramMap.get(pair)!
        record.occurrences++
        if (!curr.isCorrect || !prev.isCorrect) {
          record.errors++
        }
        const diff = curr.timestamp - prev.timestamp
        if (diff >= 800) {
          record.hesitations++
        }
        if (diff > 0 && diff <= 3000) {
          record.latencies.push(diff)
        }
        const w = promptWords[curr.wordIndex]
        if (w) record.words.add(w)
      }
    }
  }

  bigramMap.forEach((val, pair) => {
    const { occurrences, errors, hesitations: pairHesitations, latencies, words } = val
    const avgLatency = latencies.length > 0 ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length) : avgIki
    const errorRate = occurrences > 0 ? errors / occurrences : 0

    // Evidence threshold for bigrams: appears >= 2 times, and has errors >= 1 or hesitations >= 1 or latency > 1.8x avg
    if (occurrences >= 2 && (errors >= 1 || pairHesitations >= 1 || avgLatency > avgIki * 1.8)) {
      const pairUpper = pair.toUpperCase()
      const confidenceScore = Math.min(
        100,
        Math.round((occurrences / 5) * 55 + (errors / occurrences) * 30 + (pairHesitations > 0 ? 15 : 0)),
      )
      const severityScore = Math.min(
        100,
        Math.round(errorRate * 60 + (pairHesitations * 15) + (avgLatency > avgIki * 1.5 ? 25 : 0)),
      )

      let confidence: WeaknessConfidence = 'LOW'
      if (confidenceScore >= 65) confidence = 'HIGH'
      else if (confidenceScore >= 40) confidence = 'MEDIUM'

      let severity: WeaknessSeverity = 'LOW'
      if (severityScore >= 70) severity = 'CRITICAL'
      else if (severityScore >= 45) severity = 'HIGH'
      else if (severityScore >= 25) severity = 'MEDIUM'

      detectedWeaknesses.push({
        id: `weakness_bigram_${pair}`,
        category: 'bigram',
        target: pairUpper,
        title: `Pair Transition: '${pairUpper}'`,
        description: `Delay or error during '${pairUpper}' transition (${avgLatency}ms average interval).`,
        metricSummary: `${errors} error${errors === 1 ? '' : 's'}, ${pairHesitations} pause${pairHesitations === 1 ? '' : 's'} (${occurrences} occurrences)`,
        evidence: {
          occurrences,
          errors,
          hesitations: pairHesitations,
          avgLatencyMs: avgLatency,
          errorRate,
          sampleWords: Array.from(words).slice(0, 3),
        },
        confidence,
        confidenceScore,
        severity,
        severityScore,
      })
    }
  })

  // -------------------------------------------------------------
  // 3. Problematic Word Weaknesses
  // -------------------------------------------------------------
  const avgWordDuration = wordStats.length > 0
    ? wordStats.reduce((sum, w) => sum + w.durationMs, 0) / wordStats.length
    : 800

  wordStats.forEach((w) => {
    if (w.word.length < 3) return
    const hasError = w.errorCount > 0
    const isSlow = w.durationMs > avgWordDuration * 1.8

    if (hasError || isSlow) {
      // 1-occurrence word has calibrated confidence to distinguish from systemic key weaknesses
      const confidenceScore = hasError && isSlow ? 55 : 40
      const severityScore = Math.min(
        70,
        Math.round((hasError ? 35 + Math.min(25, w.errorCount * 10) : 0) + (isSlow ? 20 : 0)),
      )

      let confidence: WeaknessConfidence = confidenceScore >= 60 ? 'HIGH' : 'MEDIUM'
      let severity: WeaknessSeverity = severityScore >= 60 ? 'HIGH' : 'MEDIUM'

      detectedWeaknesses.push({
        id: `weakness_word_${w.word}`,
        category: 'word',
        target: `"${w.word}"`,
        title: `Word Friction: "${w.word}"`,
        description: `${hasError ? `${w.errorCount} error${w.errorCount > 1 ? 's' : ''}` : 'Slow execution'} (${(w.durationMs / 1000).toFixed(2)}s, ${w.wpm} WPM).`,
        metricSummary: `${(w.durationMs / 1000).toFixed(2)}s duration · ${w.errorCount} error${w.errorCount === 1 ? '' : 's'}`,
        evidence: {
          occurrences: 1,
          errors: w.errorCount,
          hesitations: w.hasHesitation ? 1 : 0,
          avgLatencyMs: w.durationMs,
          errorRate: hasError ? 1 : 0,
          sampleWords: [w.word],
        },
        confidence,
        confidenceScore,
        severity,
        severityScore,
      })
    }
  })

  // -------------------------------------------------------------
  // 4. Speed / Multi-syllable Word Drop Weakness
  // -------------------------------------------------------------
  const longWords = wordStats.filter((w) => w.word.length >= 6)
  const shortWords = wordStats.filter((w) => w.word.length < 6)

  if (longWords.length >= 2 && shortWords.length >= 2) {
    const longAvgWpm = longWords.reduce((s, w) => s + w.wpm, 0) / longWords.length
    const shortAvgWpm = shortWords.reduce((s, w) => s + w.wpm, 0) / shortWords.length
    const longErrors = longWords.reduce((s, w) => s + w.errorCount, 0)
    const shortErrors = shortWords.reduce((s, w) => s + w.errorCount, 0)

    const speedDropRatio = shortAvgWpm > 0 ? (shortAvgWpm - longAvgWpm) / shortAvgWpm : 0

    if (speedDropRatio >= 0.22 || (longErrors >= 2 && longErrors > shortErrors * 1.8)) {
      const confidenceScore = 75
      const severityScore = Math.min(85, Math.round(speedDropRatio * 100 + longErrors * 10))

      detectedWeaknesses.push({
        id: 'weakness_speed_drop_long_words',
        category: 'speed_drop',
        target: 'Longer Words (6+ chars)',
        title: 'Long-Word Speed & Accuracy Drop',
        description: `Pacing dropped from ${Math.round(shortAvgWpm)} WPM on short words to ${Math.round(longAvgWpm)} WPM on multi-syllable words.`,
        metricSummary: `${Math.round(speedDropRatio * 100)}% speed reduction on longer words`,
        evidence: {
          occurrences: longWords.length,
          errors: longErrors,
          hesitations: 0,
          avgLatencyMs: 0,
          errorRate: longWords.length > 0 ? longErrors / longWords.length : 0,
          sampleWords: longWords.map((w) => w.word).slice(0, 3),
        },
        confidence: 'HIGH',
        confidenceScore,
        severity: severityScore >= 60 ? 'HIGH' : 'MEDIUM',
        severityScore,
      })
    }
  }

  // -------------------------------------------------------------
  // 5. Hesitation Weakness
  // -------------------------------------------------------------
  if (hesitations.length >= 2) {
    const sampleWords = hesitations.map((h) => h.word).filter(Boolean)
    detectedWeaknesses.push({
      id: 'weakness_hesitations',
      category: 'hesitation',
      target: 'Inter-Word Pauses',
      title: 'Hesitation Pauses (> 1.0s)',
      description: `Recorded ${hesitations.length} hesitation pauses, interrupting flow before words like "${sampleWords[0] || '...'}"`,
      metricSummary: `${hesitations.length} hesitation events exceeding 1.0s pause`,
      evidence: {
        occurrences: hesitations.length,
        errors: 0,
        hesitations: hesitations.length,
        avgLatencyMs: Math.round(hesitations.reduce((s, h) => s + h.pauseMs, 0) / hesitations.length),
        errorRate: 0,
        sampleWords: sampleWords.slice(0, 3),
      },
      confidence: hesitations.length >= 3 ? 'HIGH' : 'MEDIUM',
      confidenceScore: Math.min(100, hesitations.length * 25),
      severity: hesitations.length >= 3 ? 'HIGH' : 'MEDIUM',
      severityScore: Math.min(80, hesitations.length * 20 + 20),
    })
  }

  // -------------------------------------------------------------
  // 6. Consistency / Rhythm Instability
  // -------------------------------------------------------------
  if (rhythm.consistencyPercentage < 58 && rhythm.wpmSamples.length >= 4) {
    const paceSpread = Math.max(0, rhythm.peakWpm - rhythm.lowWpm)
    detectedWeaknesses.push({
      id: 'weakness_consistency_rhythm',
      category: 'consistency',
      target: 'Pacing Stability',
      title: 'Rhythm Fluctuations',
      description: `Typing cadence varied between bursts (${rhythm.peakWpm} WPM) and stalls (${rhythm.lowWpm} WPM).`,
      metricSummary: `${paceSpread} WPM spread between peak and low pace (${rhythm.consistencyPercentage}% consistency)`,
      evidence: {
        occurrences: rhythm.wpmSamples.length,
        errors: 0,
        hesitations: 0,
        avgLatencyMs: rhythm.averageInterKeystrokeMs,
        errorRate: 0,
      },
      confidence: 'HIGH',
      confidenceScore: 80,
      severity: 'MEDIUM',
      severityScore: 50,
    })
  }

  // -------------------------------------------------------------
  // Rank Weaknesses & Determine Primary Weakness
  // -------------------------------------------------------------
  detectedWeaknesses.sort((a, b) => {
    const impactA = a.severityScore * 0.6 + a.confidenceScore * 0.4
    const impactB = b.severityScore * 0.6 + b.confidenceScore * 0.4
    return impactB - impactA
  })

  const primaryWeakness = detectedWeaknesses[0] || null
  const recommendation = generatePracticeRecommendation(primaryWeakness, {
    wpm: summary.wpm,
    accuracy: summary.accuracy,
  })

  return {
    primaryWeakness,
    weaknesses: detectedWeaknesses.slice(0, 6),
    hasWeaknesses: detectedWeaknesses.length > 0,
    recommendation,
  }
}
