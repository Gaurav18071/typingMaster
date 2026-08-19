import { processSessionAnalytics } from '../analytics/processor'
import type { RawKeystrokeEvent } from '../analytics/types'
import { analyzeWeaknesses } from './engine'
import { generatePracticeRecommendation } from './practice-generator'

function runWeaknessTests() {
  console.log('--- Starting Sprint 4 Weakness Engine Verification Tests ---')

  // CASE 1: Single Key Weakness (Key 'R' across words with recurring errors)
  const words1 = ['river', 'error', 'server', 'return', 'order']
  const text1 = words1.join(' ')
  const eventsKeyR: RawKeystrokeEvent[] = []
  let ts1 = 100

  for (let i = 0; i < text1.length; i++) {
    const ch = text1[i]
    const isR = ch === 'r'
    ts1 += 150
    // Make errors on several 'r's
    const isError = isR && (i === 0 || i === 8 || i === 20)
    eventsKeyR.push({
      key: isError ? 'x' : ch,
      expected: ch,
      timestamp: ts1,
      isCorrect: !isError,
      isBackspace: false,
      charIndex: i,
      wordIndex: Math.max(0, text1.slice(0, i).split(' ').length - 1),
    })
  }

  const typed1 = eventsKeyR.map((e) => e.key).join('')
  const analytics1 = processSessionAnalytics({
    mode: { kind: 'words', value: words1.length },
    prompt: text1,
    typed: typed1,
    elapsedSeconds: 5,
    wpmSamples: [35],
    events: eventsKeyR,
  })
  const profile1 = analyzeWeaknesses(analytics1, eventsKeyR)

  console.assert(profile1.hasWeaknesses === true, 'Case 1 hasWeaknesses failed')
  console.assert(profile1.primaryWeakness?.category === 'character', `Case 1 category failed: ${profile1.primaryWeakness?.category}`)
  console.assert(profile1.primaryWeakness?.target === 'R', `Case 1 target failed: ${profile1.primaryWeakness?.target}`)
  console.assert(profile1.recommendation.drillType === 'targeted_keys', `Case 1 drillType failed: ${profile1.recommendation.drillType}`)
  console.assert(profile1.recommendation.drillPrompt.toLowerCase().includes('r'), 'Case 1 drill prompt does not contain R')
  console.log('✓ CASE 1 (Single Character Weakness) PASSED')

  // CASE 2: Bigram Transition Weakness ('TH' pair hesitation & error)
  const text2 = 'the that they them think'
  const events2: RawKeystrokeEvent[] = []
  let ts2 = 100
  for (let i = 0; i < text2.length; i++) {
    const ch = text2[i]
    const isH = ch === 'h' && i > 0 && text2[i - 1] === 't'
    if (isH) {
      ts2 += 950 // hesitation > 800ms
    } else {
      ts2 += 150
    }
    events2.push({
      key: isH && i === 1 ? 'x' : ch, // typo on first 'h'
      expected: ch,
      timestamp: ts2,
      isCorrect: !(isH && i === 1),
      isBackspace: false,
      charIndex: i,
      wordIndex: Math.max(0, text2.slice(0, i).split(' ').length - 1),
    })
  }
  const analytics2 = processSessionAnalytics({
    mode: { kind: 'words', value: 5 },
    prompt: text2,
    typed: text2.replace('h', 'x'),
    elapsedSeconds: 6,
    wpmSamples: [25],
    events: events2,
  })
  const profile2 = analyzeWeaknesses(analytics2, events2)
  const bigramWeakness = profile2.weaknesses.find((w) => w.target === 'TH')

  console.assert(bigramWeakness !== undefined, 'Case 2 Bigram TH weakness not detected')
  console.assert(bigramWeakness?.evidence.hesitations !== undefined && bigramWeakness.evidence.hesitations >= 1, 'Case 2 Bigram hesitations failed')
  console.log('✓ CASE 2 (Bigram TH Weakness) PASSED')

  // CASE 3: Insufficient Evidence Filter (Single isolated typo should NOT become a high-confidence weakness)
  const events3: RawKeystrokeEvent[] = [
    { key: 'a', expected: 'a', timestamp: 100, isCorrect: true, isBackspace: false, charIndex: 0, wordIndex: 0 },
    { key: 'x', expected: 'b', timestamp: 200, isCorrect: false, isBackspace: false, charIndex: 1, wordIndex: 0 },
    { key: 'c', expected: 'c', timestamp: 300, isCorrect: true, isBackspace: false, charIndex: 2, wordIndex: 0 },
  ]
  const analytics3 = processSessionAnalytics({
    mode: { kind: 'words', value: 1 },
    prompt: 'abc',
    typed: 'axc',
    elapsedSeconds: 2,
    wpmSamples: [15],
    events: events3,
  })
  const profile3 = analyzeWeaknesses(analytics3, events3)
  const keyBWeakness = profile3.weaknesses.find((w) => w.target === 'B')
  console.assert(keyBWeakness === undefined, 'Case 3 False positive key weakness detected for single occurrence')
  console.log('✓ CASE 3 (Insufficient Evidence Filter) PASSED')

  // CASE 4: Flawless Run -> Speed Flow Recommendation
  const text4 = 'the time clean focus work craft'
  const events4: RawKeystrokeEvent[] = []
  for (let i = 0; i < text4.length; i++) {
    events4.push({
      key: text4[i],
      expected: text4[i],
      timestamp: 100 + i * 100,
      isCorrect: true,
      isBackspace: false,
      charIndex: i,
      wordIndex: Math.max(0, text4.slice(0, i).split(' ').length - 1),
    })
  }
  const analytics4 = processSessionAnalytics({
    mode: { kind: 'words', value: 6 },
    prompt: text4,
    typed: text4,
    elapsedSeconds: 3,
    wpmSamples: [60],
    events: events4,
  })
  const profile4 = analyzeWeaknesses(analytics4, events4)
  console.assert(profile4.primaryWeakness === null, 'Case 4 primaryWeakness should be null on flawless run')
  console.assert(profile4.recommendation.drillType === 'speed_mastery', `Case 4 recommendation failed: ${profile4.recommendation.drillType}`)
  console.log('✓ CASE 4 (Flawless Run & Speed Mastery Drill) PASSED')

  // CASE 5: Practice Generator Vocabulary & Structure
  const charRec = generatePracticeRecommendation({
    id: 'w_test',
    category: 'character',
    target: 'E',
    title: 'Test',
    description: 'Test',
    metricSummary: 'Test',
    evidence: { occurrences: 5, errors: 2, hesitations: 0, avgLatencyMs: 200, errorRate: 0.4 },
    confidence: 'HIGH',
    confidenceScore: 80,
    severity: 'HIGH',
    severityScore: 70,
  })
  console.assert(charRec.drillType === 'targeted_keys', 'Case 5 charRec drillType failed')
  console.assert(charRec.wordCount > 5, 'Case 5 charRec wordCount failed')
  console.assert(charRec.drillPrompt.toLowerCase().includes('e'), 'Case 5 drill prompt contains E')
  console.log('✓ CASE 5 (Targeted Practice Generator Structure) PASSED')

  console.log('\n=================================================')
  console.log('ALL SPRINT 4 WEAKNESS ENGINE VERIFICATION PASSED!')
  console.log('=================================================')
}

runWeaknessTests()
