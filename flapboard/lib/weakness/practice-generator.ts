import type { PracticeRecommendation, WeaknessItem } from './types'

const KEY_VOCABULARY: Record<string, string[]> = {
  a: ['and', 'all', 'about', 'after', 'also', 'arrive', 'amber', 'active', 'board', 'platform', 'craft', 'track'],
  b: ['be', 'but', 'by', 'back', 'because', 'board', 'amber', 'about', 'balance', 'build', 'button', 'block'],
  c: ['can', 'could', 'come', 'clean', 'craft', 'console', 'because', 'action', 'focus', 'click', 'control', 'pace'],
  d: ['do', 'day', 'depart', 'difference', 'order', 'driver', 'could', 'good', 'would', 'sound', 'hold', 'speed'],
  e: ['the', 'be', 'have', 'there', 'they', 'we', 'see', 'other', 'think', 'even', 'these', 'give', 'depart', 'gate'],
  f: ['for', 'from', 'first', 'focus', 'flip', 'flap', 'flow', 'form', 'find', 'factor', 'frame', 'shift'],
  g: ['go', 'get', 'give', 'good', 'gate', 'signal', 'great', 'group', 'begin', 'engine', 'guide', 'ground'],
  h: ['have', 'his', 'her', 'how', 'how', 'there', 'their', 'what', 'who', 'which', 'him', 'think', 'other', 'than'],
  i: ['in', 'it', 'if', 'into', 'signal', 'arrive', 'flip', 'quiet', 'think', 'first', 'which', 'give', 'mind'],
  j: ['just', 'jump', 'join', 'judge', 'journey', 'major', 'project', 'adjust', 'object', 'enjoy'],
  k: ['know', 'like', 'look', 'think', 'back', 'work', 'track', 'craft', 'make', 'take', 'walk', 'speak'],
  l: ['will', 'all', 'like', 'look', 'only', 'also', 'well', 'signal', 'platform', 'flip', 'clean', 'console'],
  m: ['me', 'make', 'most', 'motion', 'more', 'much', 'some', 'them', 'come', 'time', 'master', 'metric'],
  n: ['not', 'on', 'one', 'now', 'new', 'no', 'into', 'than', 'even', 'clean', 'console', 'render', 'signal'],
  o: ['of', 'on', 'one', 'out', 'only', 'over', 'other', 'motion', 'focus', 'console', 'board', 'look', 'know'],
  p: ['people', 'platform', 'paper', 'pace', 'prompt', 'practice', 'perform', 'power', 'point', 'speed'],
  q: ['quiet', 'quick', 'quote', 'query', 'quest', 'quality', 'equal', 'require', 'square'],
  r: ['from', 'her', 'there', 'their', 'are', 'other', 'over', 'our', 'first', 'render', 'craft', 'arrive', 'track', 'order', 'driver'],
  s: ['say', 'she', 'so', 'see', 'some', 'these', 'us', 'signal', 'console', 'focus', 'speed', 'shift', 'space'],
  t: ['to', 'that', 'it', 'not', 'at', 'this', 'but', 'they', 'what', 'out', 'time', 'take', 'than', 'then', 'track'],
  u: ['you', 'up', 'out', 'use', 'us', 'quiet', 'under', 'unit', 'until', 'build', 'button', 'output'],
  v: ['have', 'over', 'even', 'give', 'arrive', 'view', 'value', 'drive', 'every', 'never', 'level', 'move'],
  w: ['with', 'will', 'would', 'what', 'who', 'which', 'when', 'work', 'way', 'want', 'well', 'flow', 'show'],
  x: ['next', 'index', 'exact', 'expect', 'expand', 'matrix', 'complex', 'extra', 'context', 'execute'],
  y: ['you', 'by', 'they', 'say', 'year', 'your', 'only', 'way', 'day', 'any', 'ready', 'every', 'key', 'rhythm'],
  z: ['zone', 'size', 'zero', 'zoom', 'prize', 'blaze', 'freeze', 'amaze', 'horizon', 'hazard'],
}

const BIGRAM_VOCABULARY: Record<string, string[]> = {
  th: ['the', 'that', 'this', 'they', 'there', 'their', 'other', 'think', 'than', 'then', 'these', 'with', 'through'],
  er: ['her', 'there', 'other', 'over', 'after', 'render', 'paper', 'amber', 'driver', 'order', 'server', 'barrier'],
  in: ['in', 'into', 'think', 'signal', 'motion', 'point', 'mind', 'find', 'begin', 'engine', 'during', 'machine'],
  re: ['render', 'require', 'return', 'result', 'record', 'ready', 'repeat', 'reduce', 'restore', 'respond', 'direct'],
  an: ['and', 'than', 'want', 'clean', 'can', 'balance', 'stand', 'hand', 'change', 'plan', 'channel', 'signal'],
  he: ['the', 'her', 'he', 'when', 'then', 'other', 'their', 'where', 'wheel', 'ahead', 'scheme'],
  on: ['on', 'one', 'only', 'motion', 'console', 'focus', 'signal', 'action', 'button', 'control', 'condition'],
  at: ['at', 'that', 'what', 'gate', 'track', 'craft', 'state', 'matter', 'format', 'pattern', 'plate'],
  ed: ['speed', 'render', 'used', 'worked', 'looked', 'turned', 'boarded', 'arrived', 'shifted', 'checked'],
  nd: ['and', 'sound', 'ground', 'find', 'stand', 'send', 'mind', 'blend', 'expand', 'second'],
  ha: ['have', 'than', 'what', 'half', 'habit', 'handle', 'hard', 'hazard', 'change', 'phase'],
  en: ['when', 'even', 'render', 'clean', 'console', 'engine', 'given', 'open', 'listen', 'screen'],
  es: ['these', 'console', 'speed', 'design', 'test', 'result', 'express', 'process', 'lesson', 'vessel'],
  or: ['for', 'work', 'word', 'order', 'board', 'platform', 'focus', 'record', 'motor', 'sensor', 'vector'],
  nt: ['not', 'into', 'want', 'depart', 'point', 'front', 'count', 'print', 'current', 'silent'],
  st: ['first', 'most', 'just', 'state', 'stage', 'fast', 'start', 'stone', 'custom', 'master'],
  ou: ['out', 'you', 'your', 'would', 'could', 'about', 'our', 'sound', 'ground', 'count', 'focus'],
  ar: ['arrive', 'paper', 'amber', 'board', 'track', 'craft', 'part', 'start', 'market', 'target', 'spark'],
  al: ['all', 'also', 'signal', 'platform', 'clean', 'balance', 'panel', 'manual', 'actual', 'digital'],
  de: ['depart', 'difference', 'order', 'render', 'design', 'delay', 'device', 'detail', 'direct', 'degree'],
}

const MULTI_SYLLABLE_WORDS = [
  'platform', 'difference', 'development', 'performance', 'intelligence',
  'mechanical', 'understanding', 'discipline', 'consistency', 'connection',
  'particular', 'communication', 'direction', 'condition', 'character',
  'experience', 'operation', 'production', 'measurement', 'resolution',
  'movement', 'instrument', 'frequency', 'progression', 'confidence'
]

const RHYTHM_ANCHORS = [
  'time', 'work', 'clean', 'focus', 'gate', 'amber', 'flip', 'board', 'track', 'quiet',
  'flow', 'wave', 'line', 'pulse', 'step', 'form', 'glow', 'pace', 'grid', 'tone'
]

function shuffle<T>(array: T[]): T[] {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function generatePracticeRecommendation(
  weakness: WeaknessItem | null,
  sessionStats?: { wpm: number; accuracy: number },
): PracticeRecommendation {
  if (!weakness) {
    // Flawless / High Performance drill
    const words = shuffle([...RHYTHM_ANCHORS, ...MULTI_SYLLABLE_WORDS]).slice(0, 16)
    return {
      id: 'rec_speed_mastery',
      title: 'Pace Acceleration & Cadence',
      focus: 'High Velocity Flow',
      description: 'Your previous run had strong accuracy. Practice high-speed continuous transitions.',
      drillPrompt: words.join(' '),
      drillType: 'speed_mastery',
      wordCount: words.length,
      targetKeys: [],
    }
  }

  // 1. Character Weakness Drill
  if (weakness.category === 'character') {
    const key = weakness.target.toLowerCase()
    const targetWords = KEY_VOCABULARY[key] || ['focus', 'craft', 'speed', 'clean']
    const anchors = shuffle(RHYTHM_ANCHORS).slice(0, 5)
    const combined = shuffle([...targetWords, ...targetWords.slice(0, 4), ...anchors]).slice(0, 16)

    return {
      id: `rec_key_${key}`,
      title: `Precision Drill: Key '${key.toUpperCase()}'`,
      focus: `Key '${key.toUpperCase()}' Muscle Memory`,
      description: `Targeted practice to reinforce finger placement and clean execution for key '${key.toUpperCase()}'.`,
      drillPrompt: combined.join(' '),
      drillType: 'targeted_keys',
      wordCount: combined.length,
      targetKeys: [key],
    }
  }

  // 2. Bigram Weakness Drill
  if (weakness.category === 'bigram') {
    const pair = weakness.target.toLowerCase()
    const targetWords = BIGRAM_VOCABULARY[pair] || ['through', 'other', 'order', 'render', 'clean']
    const anchors = shuffle(RHYTHM_ANCHORS).slice(0, 4)
    const combined = shuffle([...targetWords, ...targetWords.slice(0, 4), ...anchors]).slice(0, 16)

    return {
      id: `rec_bigram_${pair}`,
      title: `Pair Transition Drill: '${pair.toUpperCase()}'`,
      focus: `Bigram '${pair.toUpperCase()}' Transition`,
      description: `Smooth the timing gap and reduce typos during the '${pair.toUpperCase()}' finger transition.`,
      drillPrompt: combined.join(' '),
      drillType: 'bigram_flow',
      wordCount: combined.length,
      targetKeys: pair.split(''),
    }
  }

  // 3. Problematic Word Weakness Drill
  if (weakness.category === 'word') {
    const word = weakness.target.toLowerCase()
    const anchors = shuffle(RHYTHM_ANCHORS).slice(0, 6)
    const repeated = [word, word, word, word]
    const combined = shuffle([...repeated, ...anchors, ...shuffle(MULTI_SYLLABLE_WORDS).slice(0, 4)]).slice(0, 14)

    return {
      id: `rec_word_${word}`,
      title: `Word Mastery: "${word}"`,
      focus: `Overcoming "${word}" Friction`,
      description: `Master the keystroke sequence of "${word}" with interspersed rhythm reset words.`,
      drillPrompt: combined.join(' '),
      drillType: 'problem_words',
      wordCount: combined.length,
      targetKeys: Array.from(new Set(word.split(''))),
    }
  }

  // 4. Speed / Multi-syllable Word Drop Drill
  if (weakness.category === 'speed_drop') {
    const selectedMulti = shuffle(MULTI_SYLLABLE_WORDS).slice(0, 10)
    const anchors = shuffle(RHYTHM_ANCHORS).slice(0, 6)
    // Alternate long and short words for rhythmic breathing
    const alternated: string[] = []
    for (let i = 0; i < 8; i++) {
      if (selectedMulti[i]) alternated.push(selectedMulti[i])
      if (anchors[i]) alternated.push(anchors[i])
    }

    return {
      id: 'rec_multi_syllable',
      title: 'Long-Word Pacing & Stamina',
      focus: 'Multi-Syllable Word Cadence',
      description: 'Train steady keystroke rhythm across longer words without dropping precision.',
      drillPrompt: alternated.join(' '),
      drillType: 'rhythm_pacing',
      wordCount: alternated.length,
      targetKeys: [],
    }
  }

  // 5. Hesitation & Rhythm Cadence Drill
  const rhythmWords = shuffle([...RHYTHM_ANCHORS, ...RHYTHM_ANCHORS.slice(0, 6)]).slice(0, 16)
  return {
    id: 'rec_rhythm_flow',
    title: 'Metronomic Cadence Drill',
    focus: 'Consistent Keystroke Pacing',
    description: 'Eliminate hesitation pauses by focusing on an even, steady typing pulse.',
    drillPrompt: rhythmWords.join(' '),
    drillType: 'rhythm_pacing',
    wordCount: rhythmWords.length,
    targetKeys: [],
  }
}
