export type SoundSettings = { typing: boolean; errors: boolean }

let ctx: AudioContext | null = null
let settings: SoundSettings = { typing: true, errors: true }
const listeners = new Set<() => void>()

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
 * Synthesize a short mechanical "clack" — a fast, band-passed noise burst
 * layered with a low thock, evoking a split-flap tile snapping into place.
 */
export function playClack(): void {
  if (!settings.typing) return
  const ac = ensureCtx()
  if (!ac) return
  const now = ac.currentTime
  const dur = 0.055

  // noise burst (the plastic "tick")
  const frames = Math.floor(ac.sampleRate * dur)
  const buffer = ac.createBuffer(1, frames, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < frames; i++) {
    const t = i / frames
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 6)
  }
  const noise = ac.createBufferSource()
  noise.buffer = buffer
  const bp = ac.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 1900 + Math.random() * 300
  bp.Q.value = 0.9
  const noiseGain = ac.createGain()
  noiseGain.gain.setValueAtTime(0.22, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur)
  noise.connect(bp).connect(noiseGain).connect(ac.destination)
  noise.start(now)
  noise.stop(now + dur)

  // low thock (the hinge)
  const osc = ac.createOscillator()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(150, now)
  osc.frequency.exponentialRampToValueAtTime(70, now + 0.04)
  const oscGain = ac.createGain()
  oscGain.gain.setValueAtTime(0.12, now)
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045)
  osc.connect(oscGain).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 0.05)
}

/**
 * Synthesize a short, soft error "buzz" — two slightly detuned low square
 * tones with a quick decay, distinct from the typing clack.
 */
export function playError(): void {
  if (!settings.errors) return
  const ac = ensureCtx()
  if (!ac) return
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
