import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FastForward, Terminal, Volume2, VolumeX } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { introAudio } from '../utils/introAudio'

export default function IntroAnimation({ soundEnabled = false, onToggleSound, onComplete }) {
  const finishedRef = useRef(false)
  const [exiting, setExiting] = useState(false)
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  const finishIntro = useCallback(
    (immediate = false) => {
      if (finishedRef.current) return
      finishedRef.current = true
      setExiting(true)
      introAudio.stopActive()

      if (immediate) {
        onComplete?.()
      } else {
        window.setTimeout(() => {
          onComplete?.()
        }, 420)
      }
    },
    [onComplete]
  )

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishIntro(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [finishIntro])

  useEffect(() => {
    if (soundEnabled) {
      introAudio.playRevealTone()
    }
  }, [soundEnabled])

  useEffect(() => {
    const durationMs = reducedMotion ? 650 : 2150
    const timer = window.setTimeout(() => {
      finishIntro(false)
    }, durationMs)

    return () => {
      window.clearTimeout(timer)
    }
  }, [finishIntro, reducedMotion])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Intro Reveal"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#030303] px-4 select-none ${
        exiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Subtle Developer Coordinate Grid */}
      <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      {/* Blended Electric Blue Core -> Crimson Red Outer Edge Ambient Glows */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(circle, rgba(22,119,255,0.2) 0%, rgba(255,48,79,0.12) 55%, transparent 78%)',
        }}
        className="pointer-events-none absolute top-1/3 left-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[125px]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.15, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(circle, rgba(22,119,255,0.16) 0%, rgba(255,48,79,0.14) 60%, transparent 80%)',
        }}
        className="pointer-events-none absolute right-1/3 bottom-1/3 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full blur-[125px]"
      />

      {/* Minimal Floating Geometric Elements */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Slow rotating subtle geometric ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1677FF]/15 sm:h-[460px] sm:w-[460px]"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#FF304F]/15 sm:h-[380px] sm:w-[380px]"
          />

          {/* Floating wireframe geometric diamonds & code accents */}
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [45, 52, 45] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[22%] left-[18%] h-4 w-4 rounded-sm border border-[#1677FF]/45"
          />
          <motion.div
            animate={{ y: [8, -8, 8], rotate: [12, 0, 12] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[18%] bottom-[24%] h-5 w-5 rounded-full border border-[#FF304F]/45"
          />
          <motion.span
            animate={{ y: [-6, 6, -6], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[28%] right-[22%] hidden font-mono text-xs text-[#1677FF]/60 sm:block"
          >
            &lt;/&gt;
          </motion.span>
          <motion.span
            animate={{ y: [6, -6, 6], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[28%] left-[22%] hidden font-mono text-xs text-[#FF304F]/60 sm:block"
          >
            {'{ AI }'}
          </motion.span>
        </div>
      )}

      {/* Top-Right Controls: Optional Ambient Audio Toggle & Skip */}
      <div className="pointer-events-auto absolute top-5 right-5 z-20 flex items-center gap-2 sm:top-7 sm:right-7">
        {onToggleSound && (
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute intro audio' : 'Unmute intro audio'}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#101014]/85 px-3 py-1.5 font-mono text-[11px] font-medium text-[#A1A1AA] backdrop-blur-md transition-colors hover:border-[#1677FF]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#1677FF]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 opacity-70" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => finishIntro(true)}
          aria-label="Skip intro"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#101014]/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-md transition-colors hover:border-[#FF304F]/60 hover:text-[#FF304F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
        >
          <span>Skip</span>
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Smooth Cinematic Developer Text Reveal */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1677FF]/30 bg-[#101014]/90 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase"
        >
          <Terminal className="h-3.5 w-3.5 text-[#1677FF]" />
          <span>Portfolio &bull; {profile.brandHandle}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF304F]" />
        </motion.div>

        {/* Masked Smooth Typography Reveal for GOKUL S */}
        <div className="overflow-hidden px-2">
          <motion.h1
            initial={{ y: '100%', opacity: 0, letterSpacing: '0.18em' }}
            animate={{ y: '0%', opacity: 1, letterSpacing: '-0.02em' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-extrabold text-white sm:text-7xl"
          >
            GOKUL <span className="gradient-text">S</span>
          </motion.h1>
        </div>

        {/* Sleek Electric Blue -> Crimson Red Gradient Line Sweep */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 h-[2px] w-48 origin-center rounded-full bg-gradient-to-r from-[#1677FF] via-blue-400 to-[#FF304F] sm:w-64"
        />

        {/* Smooth Subtitle Fade-In */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.65, ease: 'easeOut' }}
          className="mt-5 font-mono text-xs tracking-wider text-[#A1A1AA] sm:text-sm"
        >
          {profile.subtitle}
        </motion.p>

        {/* Subtle Progress Reveal Bar */}
        <div className="mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-zinc-900">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: reducedMotion ? 0.5 : 1.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-gradient-to-r from-[#1677FF] to-[#FF304F]"
          />
        </div>
      </div>
    </motion.div>
  )
}
