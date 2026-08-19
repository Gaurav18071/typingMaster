// Deterministic Linguistic Content Engine for Adaptive Learning (Sprint 7)

export interface AdaptivePromptConfig {
  target: string
  level: number
  category?: string
  wordCount?: number
}

const LEVEL1_PATTERNS: Record<string, string[]> = {
  th: ['th', 'the', 'that', 'this', 'then', 'them', 'with', 'path', 'both', 'math', 'moth', 'cloth'],
  er: ['er', 'her', 'per', 'other', 'after', 'order', 'water', 'paper', 'power', 'amber', 'server', 'river'],
  in: ['in', 'into', 'main', 'rain', 'line', 'mind', 'find', 'kind', 'point', 'train', 'gain', 'join'],
  st: ['st', 'stay', 'star', 'fast', 'most', 'just', 'past', 'step', 'stop', 'rest', 'test', 'cast'],
  re: ['re', 'read', 'real', 'render', 'ready', 'reset', 'rest', 'reach', 'record', 'reply'],
  an: ['an', 'and', 'than', 'want', 'clean', 'can', 'hand', 'land', 'plan', 'band'],
  on: ['on', 'one', 'only', 'upon', 'iron', 'icon', 'moon', 'soon', 'tone', 'zone'],
}

const LEVEL2_WORDS: Record<string, string[]> = {
  th: ['there', 'their', 'think', 'three', 'thing', 'thought', 'through', 'together', 'method', 'author', 'weather', 'brother'],
  er: ['render', 'server', 'driver', 'barrier', 'matter', 'better', 'letter', 'modern', 'pattern', 'number', 'finger', 'corner'],
  in: ['inside', 'signal', 'motion', 'engine', 'begin', 'during', 'machine', 'window', 'string', 'spring', 'margin', 'origin'],
  st: ['master', 'custom', 'system', 'status', 'stream', 'street', 'strong', 'listen', 'faster', 'forest', 'steady', 'artist'],
  re: ['require', 'return', 'result', 'repeat', 'reduce', 'restore', 'respond', 'direct', 'report', 'reform'],
  an: ['balance', 'channel', 'signal', 'standard', 'danger', 'expand', 'manner', 'planet', 'annual'],
  on: ['motion', 'console', 'focus', 'signal', 'action', 'button', 'control', 'condition', 'lesson', 'season'],
}

const LEVEL3_PHRASES: Record<string, string[]> = {
  th: [
    'through the quiet morning',
    'they thought about their future method',
    'with both hands firmly on the board',
    'the third path through the city',
    'together they reached the other side',
  ],
  er: [
    'a better order for the server system',
    'modern paper and amber driver details',
    'matter of steady power and clean pace',
    'render every character without error',
    'after the river crossed the northern border',
  ],
  in: [
    'steady signal inside the main engine',
    'find the line inside the machine',
    'point of begin during early spring',
    'train the mind for clean continuous motion',
  ],
  st: [
    'fast start on the custom stream',
    'master the steady rhythm and status',
    'listen to the clean mechanical tone',
    'strong pace without lost concentration',
  ],
}

const LEVEL4_PASSAGES: Record<string, string> = {
  th: 'Through deliberate focus and continuous rhythm, they thought about their technique, developing the muscle memory to transition through every difficult sequence without friction or hesitation.',
  er: 'The modern terminal rendered every character in clear amber tones, providing the operator with greater feedback and precision as the mechanical speed increased without error.',
  in: 'Inside the machine, a steady signal guided the incoming stream, enabling the mind to find rhythm during high-speed typing runs.',
  st: 'Mastering keystroke consistency starts with steady pacing; when you eliminate pauses and maintain form, high speed naturally follows.',
}

const ANCHOR_WORDS = ['focus', 'clean', 'rhythm', 'pace', 'board', 'light', 'wave', 'pulse', 'grid', 'flow', 'tone', 'step']

function shuffle<T>(array: T[]): T[] {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function generateAdaptiveContent(config: AdaptivePromptConfig): string {
  const targetKey = config.target.toLowerCase()
  const level = Math.max(1, Math.min(4, config.level || 1))

  if (level === 4) {
    return (
      LEVEL4_PASSAGES[targetKey] ||
      LEVEL4_PASSAGES.th ||
      'Focus on steady rhythm and continuous keystroke coordination to build fluid velocity.'
    )
  }

  if (level === 3) {
    const phrases = LEVEL3_PHRASES[targetKey] || LEVEL3_PHRASES.th
    return shuffle(phrases).slice(0, 3).join('. ') + '.'
  }

  if (level === 2) {
    const targetWords = LEVEL2_WORDS[targetKey] || LEVEL2_WORDS.th
    const selectedWords = shuffle(targetWords).slice(0, 8)
    const selectedAnchors = shuffle(ANCHOR_WORDS).slice(0, 4)
    return shuffle([...selectedWords, ...selectedAnchors]).join(' ')
  }

  // Level 1: Basic Patterns (70% target patterns, 30% anchors)
  const patterns = LEVEL1_PATTERNS[targetKey] || LEVEL1_PATTERNS.th
  const selectedPatterns = shuffle(patterns).slice(0, 10)
  const selectedAnchors = shuffle(ANCHOR_WORDS).slice(0, 3)
  return shuffle([...selectedPatterns, ...selectedAnchors]).join(' ')
}
