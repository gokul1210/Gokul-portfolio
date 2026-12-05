/**
 * Lightweight Web Audio API Synthesizer for Intro Sequence
 * --------------------------------------------------------
 * Produces subtle command-centre ambience, energy streak whoosh,
 * digital glass impact, and reveal resonance with zero external audio files.
 * Always remains muted unless explicitly enabled by the user.
 */
class IntroAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.enabled = false
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.28
      this.masterGain.connect(this.ctx.destination)
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    return this.ctx
  }

  setEnabled(value) {
    this.enabled = value
    if (value) {
      this.ensureContext()
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04)
    }
    if (value && this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.28, this.ctx.currentTime, 0.04)
    }
  }

  playAmbience() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const subOsc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()

    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(58, now)

    subOsc.type = 'sine'
    subOsc.frequency.setValueAtTime(116, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(160, now)
    filter.frequency.linearRampToValueAtTime(240, now + 1.4)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.14, now + 0.4)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2)

    osc.connect(filter)
    subOsc.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    subOsc.start(now)
    osc.stop(now + 2.25)
    subOsc.stop(now + 2.25)
  }

  playRadarPing() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(980, now)
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.25)

    gain.gain.setValueAtTime(0.08, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)

    osc.connect(gain)
    gain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + 0.36)
  }

  playStreakWhoosh() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const duration = 0.85
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI)
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 3.2
    filter.frequency.setValueAtTime(280, now)
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.55)
    filter.frequency.exponentialRampToValueAtTime(520, now + duration)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.01, now)
    gain.gain.linearRampToValueAtTime(0.32, now + 0.45)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    noise.start(now)
    noise.stop(now + duration)
  }

  playGlassImpact() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime

    // Low kinetic thump
    const thump = ctx.createOscillator()
    const thumpGain = ctx.createGain()
    thump.type = 'triangle'
    thump.frequency.setValueAtTime(140, now)
    thump.frequency.exponentialRampToValueAtTime(34, now + 0.32)

    thumpGain.gain.setValueAtTime(0.45, now)
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)

    thump.connect(thumpGain)
    thumpGain.connect(this.masterGain)
    thump.start(now)
    thump.stop(now + 0.36)

    // Crystalline glass crackle frequencies
    const shimmerFreqs = [1850, 2640, 3420, 4280]
    shimmerFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const delay = idx * 0.025

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + delay)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.85, now + delay + 0.28)

      gain.gain.setValueAtTime(0.07, now + delay)
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.3)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(now + delay)
      osc.stop(now + delay + 0.32)
    })
  }

  playRevealChord() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const notes = [196, 293.66, 392, 493.88] // G3, D4, G4, B4 warm cinematic pad

    notes.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.07, now + 0.35)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(now)
      osc.stop(now + 1.85)
    })
  }

  dispose() {
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {})
    }
    this.ctx = null
    this.masterGain = null
  }
}

export const introAudio = new IntroAudioEngine()
