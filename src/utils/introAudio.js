/**
 * Natural Acoustic Web Audio Engine for Live-Action Style Intro
 * -------------------------------------------------------------
 * Synthesizes realistic room tone, glass stress thud, natural glass
 * fracture transients, and settling shard clinks with zero external files.
 * Muted by default unless enabled by user interaction.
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
      this.masterGain.gain.value = 0.34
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
      this.masterGain.gain.setTargetAtTime(0.34, this.ctx.currentTime, 0.04)
    }
  }

  // Subtle quiet indoor room air tone
  playRoomAmbience() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const duration = 1.6
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(220, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.06, now + 0.35)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    noise.start(now)
    noise.stop(now + duration + 0.05)
  }

  // Fast natural air rush right before glass contact
  playExteriorImpactApproach() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const duration = 0.28
    const bufferSize = Math.floor(ctx.sampleRate * duration)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(i / bufferSize, 1.5)
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.4
    filter.frequency.setValueAtTime(420, now)
    filter.frequency.exponentialRampToValueAtTime(1600, now + duration)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.02, now)
    gain.gain.linearRampToValueAtTime(0.22, now + duration)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    noise.start(now)
    noise.stop(now + duration + 0.02)
  }

  // Realistic physical plate-glass crack + cascading glass shards
  playRealisticGlassShatter() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime

    // 1. Heavy kinetic thud against large glass pane
    const thud = ctx.createOscillator()
    const thudGain = ctx.createGain()
    thud.type = 'sine'
    thud.frequency.setValueAtTime(115, now)
    thud.frequency.exponentialRampToValueAtTime(32, now + 0.22)

    thudGain.gain.setValueAtTime(0.55, now)
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)

    thud.connect(thudGain)
    thudGain.connect(this.masterGain)
    thud.start(now)
    thud.stop(now + 0.26)

    // 2. Initial sharp crack noise burst
    const crackDur = 0.22
    const crackBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * crackDur), ctx.sampleRate)
    const crackData = crackBuf.getChannelData(0)
    for (let i = 0; i < crackData.length; i++) {
      crackData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045))
    }
    const crackSrc = ctx.createBufferSource()
    crackSrc.buffer = crackBuf

    const crackFilter = ctx.createBiquadFilter()
    crackFilter.type = 'highpass'
    crackFilter.frequency.setValueAtTime(1600, now)

    const crackGain = ctx.createGain()
    crackGain.gain.setValueAtTime(0.45, now)
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + crackDur)

    crackSrc.connect(crackFilter)
    crackFilter.connect(crackGain)
    crackGain.connect(this.masterGain)
    crackSrc.start(now)
    crackSrc.stop(now + crackDur + 0.02)

    // 3. Cascading real glass shard clinks (randomized acoustic frequencies)
    const shardTimings = [0.06, 0.11, 0.17, 0.23, 0.31, 0.39, 0.48, 0.59, 0.72]
    shardTimings.forEach((offset, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const baseFreq = 2200 + ((idx * 577) % 3400)

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(baseFreq, now + offset)
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.78, now + offset + 0.14)

      const amp = Math.max(0.02, 0.12 - idx * 0.01)
      gain.gain.setValueAtTime(amp, now + offset)
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(now + offset)
      osc.stop(now + offset + 0.17)
    })
  }

  // Warm subtle cinematic room swell on personal portrait reveal
  playRevealSwell() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const notes = [130.81, 196.0, 261.63] // Warm C3-G3-C4 acoustic pad

    notes.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.065, now + 0.35)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.45)

      osc.connect(gain)
      gain.connect(this.masterGain)
      osc.start(now)
      osc.stop(now + 1.5)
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
