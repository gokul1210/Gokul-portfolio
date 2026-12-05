import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FastForward, Shield, Volume2, VolumeX } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { introAudio } from '../utils/introAudio'

// Deterministic polygonal glass shards arranged radially around the impact center (50%, 50%)
function createGlassShards(count = 20) {
  const shards = []
  for (let i = 0; i < count; i++) {
    const startAngle = (i / count) * Math.PI * 2
    const endAngle = ((i + 1) / count) * Math.PI * 2
    const midAngle = (startAngle + endAngle) / 2

    const rInner = i % 2 === 0 ? 4 : 9
    const rOuter1 = 56 + (i % 3) * 14
    const rOuter2 = 62 + ((i + 1) % 3) * 12

    const x0 = 50 + Math.cos(midAngle) * rInner
    const y0 = 50 + Math.sin(midAngle) * rInner
    const x1 = 50 + Math.cos(startAngle) * rOuter1
    const y1 = 50 + Math.sin(startAngle) * rOuter1
    const x2 = 50 + Math.cos(endAngle) * rOuter2
    const y2 = 50 + Math.sin(endAngle) * rOuter2

    const clipPath = `polygon(${x0.toFixed(1)}% ${y0.toFixed(1)}%, ${x1.toFixed(1)}% ${y1.toFixed(1)}%, ${x2.toFixed(1)}% ${y2.toFixed(1)}%)`

    // Natural outward radial drift vector
    const velocity = 420 + (i % 4) * 110
    const dx = Math.cos(midAngle) * velocity
    const dy = Math.sin(midAngle) * velocity + 45 // slight gravity pull
    const rotateZ = ((i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 11))
    const rotateX = (i % 3 - 1) * 32
    const rotateY = ((i + 1) % 3 - 1) * 36
    const delay = (i % 5) * 0.025

    shards.push({
      id: i,
      clipPath,
      dx,
      dy,
      rotateZ,
      rotateX,
      rotateY,
      delay,
      tint: i % 3 === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(203, 213, 225, 0.09)',
    })
  }
  return shards
}

// Radial & concentric glass fracture SVG paths centered at (500, 500) in a 1000x1000 viewBox
const CRACK_PATHS = [
  'M500 500 L482 418 L495 310 L452 170 L420 20',
  'M500 500 L560 440 L645 388 L760 275 L920 150',
  'M500 500 L592 505 L710 482 L855 510 L995 492',
  'M500 500 L565 588 L660 680 L745 820 L860 985',
  'M500 500 L488 610 L465 730 L490 870 L455 995',
  'M500 500 L410 562 L320 635 L195 750 L40 910',
  'M500 500 L398 488 L280 512 L150 475 L5 520',
  'M500 500 L425 432 L330 345 L210 220 L85 75',
  'M500 500 L542 395 L575 260 L615 110 L655 5',
  'M500 500 L375 390 L245 340 L110 285 L5 245',
  'M500 500 L608 552 L735 605 L880 685 L995 760',
  'M500 500 L390 618 L315 740 L245 885 L190 995',
  // Concentric fracture arcs
  'M425 432 Q500 400 560 440 Q610 500 565 588 Q490 625 410 562 Q380 495 425 432',
  'M330 345 Q495 280 645 388 Q740 495 660 680 Q475 760 320 635 Q255 495 330 345',
]

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState(1) // 1: Command Centre, 2: Streak, 3: Impact+Shatter, 4: Reveal, 5: Personal Intro
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [exiting, setExiting] = useState(false)
  const canvasRef = useRef(null)
  const shards = useMemo(() => createGlassShards(20), [])

  const finishIntro = () => {
    if (exiting) return
    setExiting(true)
    introAudio.dispose()
    setTimeout(() => {
      onComplete()
    }, 450)
  }

  // Toggle optional Web Audio API sound effects (muted by default)
  const handleToggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    introAudio.setEnabled(next)
    if (next) {
      if (phase <= 1) introAudio.playAmbience()
      else if (phase === 2) introAudio.playStreakWhoosh()
      else if (phase >= 4) introAudio.playRevealChord()
    }
  }

  // Main deterministic cinematic timeline (~6.8s total)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReduced)

    if (prefersReduced) {
      setPhase(5)
      const autoTimer = setTimeout(() => finishIntro(), 2800)
      return () => clearTimeout(autoTimer)
    }

    const timers = []

    // Scene 1 sound cue
    timers.push(setTimeout(() => {
      introAudio.playAmbience()
      introAudio.playRadarPing()
    }, 150))

    // Scene 2: Energy light streak travels across screen
    timers.push(setTimeout(() => {
      setPhase(2)
      introAudio.playStreakWhoosh()
    }, 1550))

    // Scene 3: Glass impact + cracking + shard dispersion
    timers.push(setTimeout(() => {
      setPhase(3)
      introAudio.playGlassImpact()
    }, 2450))

    // Scene 4: Glass moves out of screen & reveals portfolio behind
    timers.push(setTimeout(() => {
      setPhase(4)
    }, 3550))

    // Scene 5: Personal introduction with uploaded portrait & ENTER PORTFOLIO button
    timers.push(setTimeout(() => {
      setPhase(5)
      introAudio.playRevealChord()
    }, 4200))

    // Automatic smooth transition into the main portfolio (~6.9s total)
    timers.push(setTimeout(() => {
      finishIntro()
    }, 7000))

    // Absolute safety failsafe so portfolio is never blocked
    const failsafe = setTimeout(() => {
      finishIntro()
    }, 8800)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(failsafe)
      introAudio.dispose()
    }
  }, [])

  // Lightweight Canvas particles for light streak sparks & floating glass micro-shards
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reducedMotion) return

    const ctx = canvas.getContext('2d')
    let rafId
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const particles = []

    const spawnBurst = (cx, cy, count) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 2.2 + Math.random() * 8.5
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.5 + Math.random() * 3.5,
          alpha: 0.75 + Math.random() * 0.25,
          decay: 0.012 + Math.random() * 0.015,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.14,
          isCyan: Math.random() > 0.45,
        })
      }
    }

    if (phase === 3) {
      spawnBurst(w / 2, h / 2, w < 640 ? 28 : 52)
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const render = () => {
      ctx.clearRect(0, 0, w, h)

      // Ambient drifting command-centre dust in phases 1-2
      if (phase <= 2 && particles.length < 24 && Math.random() > 0.75) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.25 - Math.random() * 0.35,
          size: 1 + Math.random() * 1.5,
          alpha: 0.35,
          decay: 0.004,
          rotation: 0,
          vRot: 0,
          isCyan: Math.random() > 0.5,
        })
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += phase >= 3 ? 0.06 : 0 // subtle gravity on glass dust
        p.rotation += p.vRot
        p.alpha -= p.decay

        if (p.alpha <= 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.isCyan
          ? `rgba(103, 232, 249, ${p.alpha})`
          : `rgba(226, 232, 240, ${p.alpha})`

        // Tiny triangular glass micro-shard
        ctx.beginPath()
        ctx.moveTo(0, -p.size)
        ctx.lineTo(p.size * 0.85, p.size * 0.8)
        ctx.lineTo(-p.size * 0.75, p.size * 0.5)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      rafId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [phase, reducedMotion])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        exiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Portfolio Opening Sequence"
    >
      {/* Dynamic Backdrop: Full black/command-centre in Scenes 1-3, smoothly illuminating portfolio behind in Scenes 4-5 */}
      <motion.div
        animate={{
          opacity: phase >= 5 ? 0.84 : phase >= 4 ? 0.76 : 0.98,
        }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#0b1326_0%,#050811_55%,#020307_100%)]"
      />

      {/* Tactical HUD Grid & Subtle Military Command Atmosphere (Scenes 1–3) */}
      <motion.div
        animate={{
          opacity: phase >= 4 ? 0.15 : 0.75,
          scale: phase === 2 ? 1.04 : phase >= 3 ? 1.08 : 1,
        }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        {/* Ultra-subtle grid */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(52, 211, 153, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.05) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Subtle Radar Ring & Sweep */}
        {phase <= 3 && !reducedMotion && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-[320px] w-[320px] rounded-full border border-emerald-400/15 sm:h-[480px] sm:w-[480px]">
              <div className="absolute inset-8 rounded-full border border-dashed border-cyan-400/15" />
              <div className="absolute inset-20 rounded-full border border-emerald-400/10" />
              {/* Radar Sweep Cone */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(16, 185, 129, 0.16) 0deg, rgba(34, 211, 238, 0.05) 38deg, transparent 70deg)',
                }}
              />
            </div>
          </div>
        )}

        {/* Corner Tactical Reticles & Coordinates */}
        <div className="absolute top-6 left-6 hidden font-mono text-[10px] tracking-[0.22em] text-emerald-400/70 uppercase sm:block">
          <div>SYS.SEC // NODE-2304</div>
          <div className="mt-1 text-slate-500">LAT 13.027° N &bull; LON 80.016° E</div>
        </div>

        <div className="absolute bottom-6 left-6 hidden font-mono text-[10px] tracking-[0.2em] text-slate-500 uppercase sm:block">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400/80 mr-2" />
          TELEMETRY LINK ACTIVE
        </div>

        {/* Minimal Crosshair Frame */}
        <div className="absolute top-5 left-5 h-6 w-6 border-t border-l border-emerald-400/35" />
        <div className="absolute top-5 right-5 h-6 w-6 border-t border-r border-emerald-400/35" />
        <div className="absolute bottom-5 left-5 h-6 w-6 border-b border-l border-emerald-400/35" />
        <div className="absolute bottom-5 right-5 h-6 w-6 border-b border-r border-emerald-400/35" />
      </motion.div>

      {/* Canvas Layer: Micro-particles & Glass Dust */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" aria-hidden="true" />

      {/* Top Controls: Mute/Unmute Sound & Skip Intro (Always Accessible) */}
      <div className="absolute top-5 right-5 z-50 flex items-center gap-2.5 sm:top-7 sm:right-7">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundEnabled ? 'Mute intro audio' : 'Unmute intro audio'}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-950/75 px-3 py-2 font-mono text-[11px] font-medium text-slate-300 backdrop-blur-md transition-colors hover:border-cyan-400/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-cyan-400" /> : <VolumeX className="h-3.5 w-3.5 text-slate-400" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>

        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-950/75 px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase backdrop-blur-md transition-colors hover:border-cyan-400/60 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          Skip Intro
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* SCENE 1: INITIALIZING SYSTEM / GOKUL'S PORTFOLIO */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div
            key="scene-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
            className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            <div className="mb-5 flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] tracking-[0.25em] text-emerald-300 uppercase">
              <Shield className="h-3.5 w-3.5" />
              Command Interface Ready
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1, 0.8] }}
              transition={{ duration: 1.1 }}
              className="font-mono text-xs tracking-[0.35em] text-cyan-300 uppercase sm:text-sm"
            >
              INITIALIZING SYSTEM...
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.28em' }}
              animate={{ opacity: 1, letterSpacing: '0.18em' }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-4 font-display text-xl font-bold text-white sm:text-3xl"
            >
              INITIALIZING GOKUL&apos;S PORTFOLIO
            </motion.h1>

            <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800 sm:w-64">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 2: CINEMATIC ENERGY LIGHT STREAK (ABSTRACT OPTICAL PULSE) */}
      <AnimatePresence>
        {phase === 2 && !reducedMotion && (
          <motion.div
            key="scene-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            aria-hidden="true"
          >
            {/* Light-speed streak traveling from bottom-left depth to center glass target */}
            <motion.div
              initial={{ x: '-45vw', y: '28vh', scaleX: 1.8, scaleY: 0.6, opacity: 0.2 }}
              animate={{ x: '0vw', y: '0vh', scaleX: 0.45, scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
              style={{ transform: 'rotate(-24deg)' }}
            >
              {/* Motion-blur light tail */}
              <div className="h-2 w-72 rounded-full bg-gradient-to-r from-transparent via-cyan-400/75 to-white blur-[4px] sm:w-[460px]" />
              {/* Intense bright optical head */}
              <div className="absolute right-0 h-5 w-16 rounded-full bg-white shadow-[0_0_40px_14px_rgba(34,211,238,0.85)] blur-[1px]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 3 & 4: DIGITAL GLASS IMPACT, CRACKING & SHATTERING SHARDS */}
      {(phase === 3 || phase === 4) && !reducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
          style={{ perspective: 1100 }}
          aria-hidden="true"
        >
          {/* Brief Impact Flash & Radial Shockwave */}
          <motion.div
            initial={{ opacity: 0.75 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(224,242,254,0.85)_0%,rgba(34,211,238,0.28)_30%,transparent_70%)]"
          />

          <motion.div
            initial={{ scale: 0.05, opacity: 0.9 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300/80 shadow-[0_0_30px_rgba(34,211,238,0.6)]"
          />

          {/* SVG Glass Fracture Lines */}
          <motion.svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            initial={{ opacity: 1 }}
            animate={{ opacity: phase >= 4 ? 0 : 0.95 }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <filter id="glass-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {CRACK_PATHS.map((d, idx) => (
              <motion.path
                key={idx}
                d={d}
                fill="none"
                stroke={idx % 3 === 0 ? 'rgba(165, 243, 252, 0.95)' : 'rgba(241, 245, 249, 0.85)'}
                strokeWidth={idx < 12 ? 2.2 : 1.4}
                filter="url(#glass-glow)"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.24, delay: idx * 0.012, ease: 'easeOut' }}
              />
            ))}
          </motion.svg>

          {/* 20 Multi-Faceted Glass Shards Dispersing Naturally Outward */}
          {shards.map((shard) => (
            <motion.div
              key={shard.id}
              initial={{
                x: 0,
                y: 0,
                scale: 1,
                rotateZ: 0,
                rotateX: 0,
                rotateY: 0,
                opacity: 0.92,
              }}
              animate={
                phase === 3
                  ? {
                      // Slight impact recoil before dispersing
                      x: shard.dx * 0.03,
                      y: shard.dy * 0.03,
                      scale: 1.01,
                      opacity: 0.95,
                    }
                  : {
                      // Smooth slow-motion separation outward clearing the viewport
                      x: shard.dx,
                      y: shard.dy,
                      scale: 1.22,
                      rotateZ: shard.rotateZ,
                      rotateX: shard.rotateX,
                      rotateY: shard.rotateY,
                      opacity: 0,
                    }
              }
              transition={
                phase === 3
                  ? { duration: 0.22, ease: 'easeOut' }
                  : {
                      duration: 1.15,
                      delay: shard.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              style={{
                clipPath: shard.clipPath,
                background: `linear-gradient(135deg, ${shard.tint}, rgba(255, 255, 255, 0.04))`,
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 shadow-[inset_0_0_24px_rgba(255,255,255,0.12)]"
            />
          ))}
        </div>
      )}

      {/* SCENE 5: PERSONAL INTRODUCTION WITH REAL UPLOADED PORTRAIT & ENTER PORTFOLIO */}
      <AnimatePresence>
        {phase >= 5 && (
          <motion.div
            key="scene-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 flex h-full w-full items-center justify-center px-4 py-12"
          >
            <div className="relative flex w-full max-w-3xl flex-col items-center gap-7 rounded-3xl border border-slate-700/60 bg-[#070b18]/85 p-6 text-center shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:flex-row sm:p-9 sm:text-left">
              {/* Subtle Purple/Cyan Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-transparent to-cyan-400/20 blur-2xl"
              />

              {/* Real Uploaded Portrait (Unmodified Facial Identity) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="relative h-56 w-44 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/30 bg-black shadow-2xl sm:h-64 sm:w-52"
              >
                <img
                  src={profile.portraitUrl}
                  alt="Gokul S"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent"
                />
              </motion.div>

              {/* Personal Identity Details & Enter CTA */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="flex flex-col items-center sm:items-start"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                  Identity Verified
                </span>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  GOKUL S
                </h2>

                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase sm:text-sm">
                  AI &amp; DATA SCIENCE STUDENT
                </p>

                <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-300 uppercase sm:text-xs">
                  DEVELOPER | TECHNOLOGY ENTHUSIAST
                </p>

                <button
                  type="button"
                  onClick={finishIntro}
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_-5px_rgba(34,211,238,0.55)] transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  ENTER PORTFOLIO
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Subtle Auto-Transition Progress Indicator */}
                {!reducedMotion && (
                  <div className="mt-4 flex items-center gap-2.5 font-mono text-[10px] text-slate-400">
                    <span>ENTERING AUTOMATICALLY</span>
                    <div className="h-1 w-24 overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2.75, ease: 'linear' }}
                        className="h-full bg-cyan-400"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
