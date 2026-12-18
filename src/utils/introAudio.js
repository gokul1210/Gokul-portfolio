/**
 * Minimal Ambient Web Audio Engine for Portfolio Reveal
 * -----------------------------------------------------
 * Muted by default until explicitly enabled by user interaction.
 * Synthesizes only a subtle, calm harmonic ambient chord swell.
 */
class IntroAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.runGain = null
    this.enabled = false
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.enabled ? 0.25 : 0
      this.masterGain.connect(this.ctx.destination)
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    if (!this.runGain) {
      this.runGain = this.ctx.createGain()
      this.runGain.gain.value = 1
      this.runGain.connect(this.masterGain)
    }

    return this.ctx
  }

  setEnabled(value) {
    this.enabled = Boolean(value)
    if (this.enabled) {
      const ctx = this.ensureContext()
      if (ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime)
        this.masterGain.gain.setTargetAtTime(0.25, ctx.currentTime, 0.04)
      }
    } else if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime)
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04)
    }
  }

  stopActive() {
    if (!this.ctx || !this.runGain) return
    const prevRun = this.runGain
    try {
      prevRun.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03)
      setTimeout(() => {
        try {
          prevRun.disconnect()
        } catch {
          // Ignore disconnect errors
        }
      }, 100)
    } catch {
      // Ignore cleanup errors
    }
    this.runGain = this.ctx.createGain()
    this.runGain.gain.value = 1
    this.runGain.connect(this.masterGain)
  }

  /**
   * Subtle, calm ambient harmonic swell on intro text reveal
   */
  playRevealTone() {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx || !this.runGain) return

    const now = ctx.currentTime
    const notes = [196.0, 293.66, 392.0] // Soft G3-D4-G4 open fifth ambient pad

    notes.forEach((freq) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.08, now + 0.45)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8)

      osc.connect(gain)
      gain.connect(this.runGain)
      osc.start(now)
      osc.stop(now + 1.85)
    })
  }

  dispose() {
    this.stopActive()
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {})
    }
    this.ctx = null
    this.masterGain = null
    this.runGain = null
  }
}

export const introAudio = new IntroAudioEngine()
