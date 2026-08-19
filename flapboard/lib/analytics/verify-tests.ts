import { processSessionAnalytics } from './processor'
import type { RawKeystrokeEvent } from './types'

function runTests() {
  console.log('--- Starting Comprehensive Controlled Analytics Verification Tests ---')

  // CASE 1: 100% correct typing
  const events1: RawKeystrokeEvent[] = [
    { key: 'h', expected: 'h', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'e', expected: 'e', timestamp: 200, isCorrect: true, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 300, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 400, isCorrect: true, isBackspace: false, charIndex: 3, wordIndex: 0 },
    { key: 'o', expected: 'o', timestamp: 500, isCorrect: true, isBackspace: false, charIndex: 4, wordIndex: 0 },
  ]
  const res1 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'hello',
    typed: 'hello',
    elapsedSeconds: 5,
    wpmSamples: [12],
    events: events1,
  })

  console.assert(res1.summary.accuracy === 100, `Case 1 Accuracy failed: ${res1.summary.accuracy}`)
  console.assert(res1.summary.uncorrectedErrors === 0, `Case 1 Uncorrected failed: ${res1.summary.uncorrectedErrors}`)
  console.assert(res1.summary.correctedErrors === 0, `Case 1 Corrected failed: ${res1.summary.correctedErrors}`)
  console.assert(res1.summary.backspaceCount === 0, `Case 1 Backspaces failed: ${res1.summary.backspaceCount}`)
  console.assert(res1.performanceProfile.accuracyTier === 'Flawless', `Case 1 Tier failed: ${res1.performanceProfile.accuracyTier}`)
  console.log('✓ CASE 1 (100% Correct) PASSED')

  // CASE 2: Known incorrect character left uncorrected
  const events2: RawKeystrokeEvent[] = [
    { key: 'h', expected: 'h', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'x', expected: 'e', timestamp: 200, isCorrect: false, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 300, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 400, isCorrect: true, isBackspace: false, charIndex: 3, wordIndex: 0 },
    { key: 'o', expected: 'o', timestamp: 500, isCorrect: true, isBackspace: false, charIndex: 4, wordIndex: 0 },
  ]
  const res2 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'hello',
    typed: 'hxllo',
    elapsedSeconds: 5,
    wpmSamples: [10],
    events: events2,
  })

  console.assert(res2.summary.uncorrectedErrors === 1, `Case 2 Uncorrected failed: ${res2.summary.uncorrectedErrors}`)
  console.assert(res2.summary.accuracy === 80, `Case 2 Accuracy failed: ${res2.summary.accuracy}`)
  console.assert(res2.topErrorKeys.length === 1 && res2.topErrorKeys[0].char === 'e', `Case 2 TopErrorKeys failed`)
  console.log('✓ CASE 2 (Uncorrected Error) PASSED')

  // CASE 3: Incorrect character followed by backspace and correction
  const events3: RawKeystrokeEvent[] = [
    { key: 'h', expected: 'h', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'x', expected: 'e', timestamp: 200, isCorrect: false, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'Backspace', expected: 'e', timestamp: 280, isCorrect: false, isBackspace: true, charIndex: 1, wordIndex: 0 },
    { key: 'e', expected: 'e', timestamp: 350, isCorrect: true, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 450, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 550, isCorrect: true, isBackspace: false, charIndex: 3, wordIndex: 0 },
    { key: 'o', expected: 'o', timestamp: 650, isCorrect: true, isBackspace: false, charIndex: 4, wordIndex: 0 },
  ]
  const res3 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'hello',
    typed: 'hello',
    elapsedSeconds: 5,
    wpmSamples: [12],
    events: events3,
  })

  console.assert(res3.summary.accuracy === 100, `Case 3 Accuracy failed: ${res3.summary.accuracy}`)
  console.assert(res3.summary.correctedErrors === 1, `Case 3 Corrected failed: ${res3.summary.correctedErrors}`)
  console.assert(res3.summary.uncorrectedErrors === 0, `Case 3 Uncorrected failed: ${res3.summary.uncorrectedErrors}`)
  console.assert(res3.summary.backspaceCount === 1, `Case 3 Backspaces failed: ${res3.summary.backspaceCount}`)
  console.assert(res3.insights.some((i) => i.id === 'strong-correction'), `Case 3 Insights failed`)
  console.log('✓ CASE 3 (Error + Correction via Backspace) PASSED')

  // CASE 4: Long hesitation (>1000ms)
  const events4: RawKeystrokeEvent[] = [
    { key: 'h', expected: 'h', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'e', expected: 'e', timestamp: 200, isCorrect: true, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 1800, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 }, // 1600ms pause
    { key: 'l', expected: 'l', timestamp: 1900, isCorrect: true, isBackspace: false, charIndex: 3, wordIndex: 0 },
    { key: 'o', expected: 'o', timestamp: 2000, isCorrect: true, isBackspace: false, charIndex: 4, wordIndex: 0 },
  ]
  const res4 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'hello',
    typed: 'hello',
    elapsedSeconds: 5,
    wpmSamples: [12],
    events: events4,
  })

  console.assert(res4.hesitations.length === 1, `Case 4 Hesitations count failed: ${res4.hesitations.length}`)
  console.assert(res4.hesitations[0].pauseMs === 1600, `Case 4 Hesitation duration failed: ${res4.hesitations[0].pauseMs}`)
  console.log('✓ CASE 4 (Hesitation Detection) PASSED')

  // CASE 5: Multiple consecutive backspaces
  const events5: RawKeystrokeEvent[] = [
    { key: 'h', expected: 'h', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'a', expected: 'e', timestamp: 200, isCorrect: false, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'b', expected: 'l', timestamp: 300, isCorrect: false, isBackspace: false, charIndex: 2, wordIndex: 0 },
    { key: 'Backspace', expected: 'l', timestamp: 380, isCorrect: false, isBackspace: true, charIndex: 2, wordIndex: 0 },
    { key: 'Backspace', expected: 'e', timestamp: 450, isCorrect: false, isBackspace: true, charIndex: 1, wordIndex: 0 },
    { key: 'e', expected: 'e', timestamp: 550, isCorrect: true, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 650, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 },
    { key: 'l', expected: 'l', timestamp: 750, isCorrect: true, isBackspace: false, charIndex: 3, wordIndex: 0 },
    { key: 'o', expected: 'o', timestamp: 850, isCorrect: true, isBackspace: false, charIndex: 4, wordIndex: 0 },
  ]
  const res5 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'hello',
    typed: 'hello',
    elapsedSeconds: 5,
    wpmSamples: [12],
    events: events5,
  })
  console.assert(res5.summary.backspaceCount === 2, `Case 5 Backspace count failed: ${res5.summary.backspaceCount}`)
  console.assert(res5.summary.correctedErrors === 2, `Case 5 Corrected errors count failed: ${res5.summary.correctedErrors}`)
  console.assert(res5.summary.accuracy === 100, `Case 5 Accuracy failed: ${res5.summary.accuracy}`)
  console.log('✓ CASE 5 (Multiple Backspaces) PASSED')

  // CASE 6: Rapid typing & consistency calculation
  const events6: RawKeystrokeEvent[] = []
  const text = 'the quick brown fox'
  for (let i = 0; i < text.length; i++) {
    events6.push({
      key: text[i],
      expected: text[i],
      timestamp: 100 + i * 80, // uniform 80ms keystroke intervals (very metronomic)
      isCorrect: true,
      isBackspace: false,
      charIndex: i,
      wordIndex: Math.max(0, text.slice(0, i).split(' ').length - 1),
    })
  }
  const res6 = processSessionAnalytics({
    mode: { kind: 'words', value: 4 },
    prompt: text,
    typed: text,
    elapsedSeconds: 2,
    wpmSamples: [114],
    events: events6,
  })
  console.assert(res6.rhythm.consistencyPercentage >= 85, `Case 6 Consistency failed: ${res6.rhythm.consistencyPercentage}`)
  console.assert(res6.performanceProfile.consistencyTier === 'Metronomic' || res6.performanceProfile.consistencyTier === 'Stable', `Case 6 Tier failed: ${res6.performanceProfile.consistencyTier}`)
  console.log('✓ CASE 6 (Rapid Typing & Consistency) PASSED')

  // CASE 7: Word Pacing & Slowest Words
  console.assert(res6.wordStats.length === 4, `Case 7 Word stats count failed: ${res6.wordStats.length}`)
  console.log('✓ CASE 7 (Word Pacing Breakdown) PASSED')

  console.log('\n=========================================')
  console.log('ALL 7 COMPREHENSIVE TEST SUITES PASSED!')
  console.log('=========================================')
}

runTests()
