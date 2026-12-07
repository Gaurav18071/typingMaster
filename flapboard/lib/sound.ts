export type SoundSettings = { typing: boolean; errors: boolean }

let ctx: AudioContext | null = null
let settings: SoundSettings = { typing: true, errors: true }
const listeners = new Set<() => void>()

// Audio buffers cache for audio files
let clackBuffer: AudioBuffer | null = null
let errorBuffer: AudioBuffer | null = null

if (typeof window !== 'undefined') {
  try {
    const raw = window.localStorage.getItem('flapboard-sound')
    if (raw) settings = { ...settings, ...(JSON.parse(raw) as Partial<SoundSettings>) }
  } catch {
    /* ignore malformed storage */
  }
}

function ensureCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/**
 * Load an audio file and return its buffer
 */
async function loadAudioFile(url: string): Promise<AudioBuffer | null> {
  const ac = ensureCtx()
  if (!ac) return null
  
  try {
    const response = await fetch(url)
    if (!response.ok) {
      console.warn(`Audio file not found: ${url}`)
      return null
    }
    const arrayBuffer = await response.arrayBuffer()
    
    // Check if the file is not empty
    if (arrayBuffer.byteLength === 0) {
      console.error(`Audio file is empty: ${url}`)
      return null
    }
    
    return await ac.decodeAudioData(arrayBuffer)
  } catch (error) {
    console.warn(`Failed to load audio file: ${url}. Using synthesized sound as fallback.`, error)
    return null
  }
}

/**
 * Preload audio files for better performance
 * Tries multiple formats: MP3, WAV, OGG
 */
export async function preloadSounds(): Promise<void> {
  if (typeof window === 'undefined') return
  
  // Load typing sound (try multiple formats)
  if (!clackBuffer) {
    clackBuffer = await loadAudioFile('/sounds/keypress.mp3')
    if (!clackBuffer) {
      clackBuffer = await loadAudioFile('/sounds/keypress.wav')
    }
    if (!clackBuffer) {
      clackBuffer = await loadAudioFile('/sounds/keypress.ogg')
    }
  }
  
  // Load error sound (try multiple formats)
  if (!errorBuffer) {
    errorBuffer = await loadAudioFile('/sounds/error.mp3')
    if (!errorBuffer) {
      errorBuffer = await loadAudioFile('/sounds/error.wav')
    }
    if (!errorBuffer) {
      errorBuffer = await loadAudioFile('/sounds/error.ogg')
    }
  }
}

/**
 * Play typing sound - supports both custom audio files and synthesized sound
 */
export function playClack(): void {
  if (!settings.typing) return
  const ac = ensureCtx()
  if (!ac) return

  // If custom audio file is loaded, use it
  if (clackBuffer) {
    const source = ac.createBufferSource()
    source.buffer = clackBuffer
    
    // Add slight volume and pitch variation for realism
    const gainNode = ac.createGain()
    gainNode.gain.value = 0.6 + Math.random() * 0.3 // Random volume between 0.6-0.9
    
    const playbackRate = 0.95 + Math.random() * 0.1 // Slight pitch variation
    source.playbackRate.value = playbackRate
    
    source.connect(gainNode).connect(ac.destination)
    source.start(0)
    return
  }

  // Fallback: Synthesized mechanical keyboard sound
  const now = ac.currentTime
  const dur = 0.08

  // Sharp metallic click (key strike)
  const frames = Math.floor(ac.sampleRate * dur)
  const buffer = ac.createBuffer(1, frames, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < frames; i++) {
    const t = i / frames
    // Sharp attack, quick decay
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 8) * (1 + Math.sin(t * 40) * 0.3)
  }
  const noise = ac.createBufferSource()
  noise.buffer = buffer
  
  // High-frequency emphasis for crisp click
  const hp = ac.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 2800 + Math.random() * 400
  hp.Q.value = 1.2
  
  const bp = ac.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 3500 + Math.random() * 500
  bp.Q.value = 1.5
  
  const noiseGain = ac.createGain()
  noiseGain.gain.setValueAtTime(0.28, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.6)
  noise.connect(hp).connect(bp).connect(noiseGain).connect(ac.destination)
  noise.start(now)
  noise.stop(now + dur)

  // Deep thock (bottom-out impact)
  const thock = ac.createOscillator()
  thock.type = 'sine'
  thock.frequency.setValueAtTime(180 + Math.random() * 20, now)
  thock.frequency.exponentialRampToValueAtTime(60, now + 0.06)
  const thockGain = ac.createGain()
  thockGain.gain.setValueAtTime(0.18, now)
  thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065)
  thock.connect(thockGain).connect(ac.destination)
  thock.start(now)
  thock.stop(now + 0.07)

  // Metallic resonance (spring/mechanism)
  const resonance = ac.createOscillator()
  resonance.type = 'triangle'
  resonance.frequency.setValueAtTime(800 + Math.random() * 200, now + 0.005)
  resonance.frequency.exponentialRampToValueAtTime(400, now + 0.045)
  const resGain = ac.createGain()
  resGain.gain.setValueAtTime(0, now + 0.005)
  resGain.gain.linearRampToValueAtTime(0.08, now + 0.012)
  resGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055)
  resonance.connect(resGain).connect(ac.destination)
  resonance.start(now + 0.005)
  resonance.stop(now + 0.06)
}

/**
 * Play error sound - supports both custom audio files and synthesized sound
 */
export function playError(): void {
  if (!settings.errors) return
  const ac = ensureCtx()
  if (!ac) return

  // If custom audio file is loaded, use it
  if (errorBuffer) {
    const source = ac.createBufferSource()
    source.buffer = errorBuffer
    
    const gainNode = ac.createGain()
    gainNode.gain.value = 0.5
    
    source.connect(gainNode).connect(ac.destination)
    source.start(0)
    return
  }

  // Fallback: Synthesized error buzz
  const now = ac.currentTime
  const dur = 0.14

  const bus = ac.createGain()
  bus.gain.setValueAtTime(0.0001, now)
  bus.gain.exponentialRampToValueAtTime(0.16, now + 0.008)
  bus.gain.exponentialRampToValueAtTime(0.0001, now + dur)

  const lp = ac.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 900

  for (const freq of [140, 146.5]) {
    const osc = ac.createOscillator()
    osc.type = 'square'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.78, now + dur)
    osc.connect(bus)
    osc.start(now)
    osc.stop(now + dur)
  }
  bus.connect(lp).connect(ac.destination)
}

export function getSoundSettings(): SoundSettings {
  return settings
}

export function setSoundSettings(next: SoundSettings): void {
  settings = next
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('flapboard-sound', JSON.stringify(settings))
  }
  listeners.forEach((l) => l())
}

export function subscribeSound(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
