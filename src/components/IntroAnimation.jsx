import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FastForward, Volume2, VolumeX } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { introAudio } from '../utils/introAudio'

// Exact normalized bounding box of the central window glass pane in intro-room-frame.png
const WINDOW_BOUNDS = {
  left: '32.12%',
  top: '16.41%',
  width: '35.76%',
  height: '55.21%',
}

// Physically believable irregular glass shards radiating from an off-center impact point (47%, 45%)
function createRealisticWindowShards(count = 26) {
  const shards = []
  const cx = 47
  const cy = 45

  for (let i = 0; i < count; i++) {
    const a1 = (i / count) * Math.PI * 2 + ((i % 3) - 1) * 0.04
    const a2 = ((i + 1) / count) * Math.PI * 2 + (((i + 1) % 3) - 1) * 0.04
    const aMid = (a1 + a2) / 2

    const rInner = i % 3 === 0 ? 1.5 : 4 + (i % 4) * 2
    const rOuter1 = 68 + (i % 3) * 14
    const rOuter2 = 72 + ((i + 1) % 3) * 14

    const clampPct = (v) => Math.max(0, Math.min(100, v))
    const x0 = clampPct(cx + Math.cos(aMid) * rInner)
    const y0 = clampPct(cy + Math.sin(aMid) * rInner)
    const x1 = clampPct(cx + Math.cos(a1) * rOuter1)
    const y1 = clampPct(cy + Math.sin(a1) * rOuter1)
    const x2 = clampPct(cx + Math.cos(a2) * rOuter2)
    const y2 = clampPct(cy + Math.sin(a2) * rOuter2)

    const clipPath = `polygon(${x0.toFixed(1)}% ${y0.toFixed(1)}%, ${x1.toFixed(1)}% ${y1.toFixed(1)}%, ${x2.toFixed(1)}% ${y2.toFixed(1)}%)`

    // Gravity-dominant natural fall + subtle radial dispersion toward camera
    const horizSpread = Math.cos(aMid) * (90 + (i % 4) * 55)
    const verticalFall = 420 + (i % 5) * 95 + Math.max(0, Math.sin(aMid) * 140)
    const rotateZ = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 13))
    const rotateX = ((i % 3) - 1) * 38
    const rotateY = (((i + 1) % 3) - 1) * 34
    const delay = (i % 6) * 0.028

    shards.push({
      id: i,
      clipPath,
      dx: horizSpread,
      dy: verticalFall,
      rotateZ,
      rotateX,
      rotateY,
      delay,
      reflectionAlpha: 0.16 + (i % 4) * 0.05,
    })
  }
  return shards
}

// Natural hairline glass fracture lines centered around impact point (470, 450) in 1000x1000 window space
const NATURAL_CRACKS = [
  'M470 450 L445 350 L465 215 L430 60 L410 0',
  'M470 450 L540 370 L635 280 L765 150 L920 10',
  'M470 450 L585 458 L720 432 L875 462 L1000 442',
  'M470 450 L552 548 L658 670 L762 840 L870 1000',
  'M470 450 L462 590 L440 735 L475 885 L445 1000',
  'M470 450 L375 535 L265 645 L130 790 L0 940',
  'M470 450 L345 438 L215 470 L95 435 L0 480',
  'M470 450 L385 355 L275 245 L155 110 L45 0',
  'M470 450 L515 310 L552 175 L590 45 L615 0',
  'M470 450 L325 320 L195 250 L65 190 L0 155',
  'M470 450 L610 520 L765 595 L915 695 L1000 765',
  'M470 450 L355 595 L265 745 L185 895 L135 1000',
  // Secondary concentric stress fractures
  'M395 365 Q470 325 540 370 Q595 450 552 548 Q470 595 375 535 Q335 445 395 365',
  'M290 265 Q465 185 635 280 Q745 435 658 670 Q460 760 265 645 Q195 455 290 265',
]

export default function IntroAnimation({ onComplete }) {
  // Phases: 1=Room Window, 2=Exterior Impact, 3=Glass Cracks+Break, 4=Window Push-Through, 5=Personal Reveal
  const [phase, setPhase] = useState(1)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [exiting, setExiting] = useState(false)
  const dustCanvasRef = useRef(null)
  const shards = useMemo(() => createRealisticWindowShards(26), [])

  const finishIntro = () => {
    if (exiting) return
    setExiting(true)
    introAudio.dispose()
    setTimeout(() => {
      onComplete()
    }, 380)
  }

  const handleToggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    introAudio.setEnabled(next)
    if (next) {
      if (phase === 1) introAudio.playRoomAmbience()
      else if (phase >= 5) introAudio.playRevealSwell()
    }
  }

  // ~5.2 second live-action-paced timeline
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReduced)

    if (prefersReduced) {
      setPhase(5)
      const autoTimer = setTimeout(() => finishIntro(), 2400)
      return () => clearTimeout(autoTimer)
    }

    const timers = []

    // Scene 1: Quiet daylight room tone
    timers.push(setTimeout(() => {
      introAudio.playRoomAmbience()
    }, 100))

    // Scene 2: Sudden unseen impact outside the window
    timers.push(setTimeout(() => {
      setPhase(2)
      introAudio.playExteriorImpactApproach()
    }, 1150))

    // Scene 3: Glass cracks & breaks naturally under gravity
    timers.push(setTimeout(() => {
      setPhase(3)
      introAudio.playRealisticGlassShatter()
    }, 1450))

    // Scene 4: Smooth camera push through the open window revealing portfolio
    timers.push(setTimeout(() => {
      setPhase(4)
    }, 2600))

    // Scene 5: Original portrait & personal intro
    timers.push(setTimeout(() => {
      setPhase(5)
      introAudio.playRevealSwell()
    }, 3400))

    // Clean automatic transition (~5.4s total)
    timers.push(setTimeout(() => {
      finishIntro()
    }, 5450))

    // Failsafe guard
    const failsafe = setTimeout(() => {
      finishIntro()
    }, 7500)

    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(failsafe)
      introAudio.dispose()
    }
  }, [])

  // Natural fine glass splinters & sunlit dust motes on Canvas
  useEffect(() => {
    const canvas = dustCanvasRef.current
    if (!canvas || reducedMotion) return

    const ctx = canvas.getContext('2d')
    let rafId
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const particles = []

    // Subtle sunlit dust motes floating indoors in Scene 1
    for (let i = 0; i < 20; i++) {
      particles.push({
        type: 'dust',
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.16,
        size: 1 + Math.random() * 1.4,
        alpha: 0.12 + Math.random() * 0.2,
        decay: 0.0005,
        rot: 0,
        vRot: 0,
      })
    }

    if (phase === 3) {
      const cx = w * 0.49
      const cy = h * 0.44
      const count = w < 640 ? 28 : 54
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 2.0 + Math.random() * 7.5
        particles.push({
          type: 'glass',
          x: cx + (Math.random() - 0.5) * (w * 0.2),
          y: cy + (Math.random() - 0.5) * (h * 0.25),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 2 + Math.random() * 4.5,
          alpha: 0.55 + Math.random() * 0.35,
          decay: 0.012 + Math.random() * 0.012,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.18,
        })
      }
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const render = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.type === 'glass') {
          p.vy += 0.24 // realistic gravity acceleration on glass splinters
          p.rot += p.vRot
        }
        p.alpha -= p.decay

        if (p.alpha <= 0 || p.y > h + 30) {
          particles.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)

        if (p.type === 'dust') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 248, 235, ${p.alpha})`
          ctx.fill()
        } else {
          // Real sunlit specular glass sliver (warm white / pale silver)
          ctx.beginPath()
          ctx.moveTo(0, -p.size)
          ctx.lineTo(p.size * 0.75, p.size * 0.85)
          ctx.lineTo(-p.size * 0.85, p.size * 0.4)
          ctx.closePath()
          ctx.fillStyle = `rgba(241, 245, 249, ${p.alpha * 0.75})`
          ctx.fill()
          ctx.strokeStyle = `rgba(255, 255, 255, ${p.alpha})`
          ctx.lineWidth = 0.6
          ctx.stroke()
        }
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
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className={`fixed inset-0 z-[100] overflow-hidden select-none ${
        exiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Cinematic Opening"
    >
      {/* Top Minimal Cinema Controls: Sound Mute Toggle & Skip Intro */}
      <div className="absolute top-5 right-5 z-50 flex items-center gap-2 sm:top-7 sm:right-7">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Audio On' : 'Muted'}</span>
        </button>

        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition-colors hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Skip Intro
          <FastForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* SCENES 1–4: PHOTOREALISTIC HOUSE INTERIOR + REALISTIC GLASS IMPACT & SHATTER */}
      {phase <= 4 && !reducedMotion && (
        <motion.div
          animate={
            phase === 1
              ? { scale: 1.03, x: 0, y: 0, rotate: 0, opacity: 1 }
              : phase === 2
                ? {
                    // Subtle camera push + brief fast anticipation before impact
                    scale: 1.05,
                    x: [0, -2, 1, 0],
                    y: [0, 1, -1, 0],
                    opacity: 1,
                  }
                : phase === 3
                  ? {
                      // Natural cinema handheld impact jolt
                      scale: 1.07,
                      x: [0, -9, 7, -4, 2, 0],
                      y: [0, 6, -5, 3, -1, 0],
                      rotate: [0, -0.45, 0.35, -0.15, 0],
                      opacity: 1,
                    }
                  : {
                      // Scene 4: Smooth camera dolly forward through broken window into actual portfolio
                      scale: 2.55,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      opacity: 0,
                    }
          }
          transition={
            phase === 1
              ? { duration: 1.25, ease: 'easeOut' }
              : phase === 2
                ? { duration: 0.3, ease: 'easeOut' }
                : phase === 3
                  ? { duration: 0.45, ease: 'easeOut' }
                  : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ transformOrigin: '50% 44%' }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          {/* Aspect-locked 16:9 cinema container so window cutout & glass shards align on all devices */}
          <div className="relative h-[max(100vh,56.25vw)] w-[max(100vw,177.78vh)] shrink-0">
            {/* Architectural room frame with transparent center window opening (reveals live portfolio underneath!) */}
            <img
              src="/intro-room-frame.png"
              alt=""
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
            />

            {/* Intact exterior daylight view inside window pane (fades away on glass break to expose live portfolio) */}
            <motion.img
              src="/intro-room.jpg"
              alt="Modern house interior with transparent glass window in daylight"
              animate={{ opacity: phase >= 3 ? 0 : 1 }}
              transition={{ duration: phase === 3 ? 0.25 : 0.2, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full object-cover"
            />

            {/* Window Pane Region: Daylight Glass Sheen, Exterior Impact Shadow, Realistic Cracks & Falling Shards */}
            <div
              style={{
                left: WINDOW_BOUNDS.left,
                top: WINDOW_BOUNDS.top,
                width: WINDOW_BOUNDS.width,
                height: WINDOW_BOUNDS.height,
              }}
              className="absolute z-[25] overflow-visible"
            >
              {/* Subtle real daylight diagonal window reflection before breaking */}
              {phase <= 2 && (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(122deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 38%, rgba(255,255,255,0.14) 52%, transparent 72%)',
                  }}
                />
              )}

              {/* Scene 2: Unseen sudden exterior motion shadow passing glass right before impact */}
              {phase === 2 && (
                <motion.div
                  initial={{ x: '-40%', y: '10%', opacity: 0, scale: 0.8 }}
                  animate={{ x: '47%', y: '45%', opacity: [0, 0.45, 0.7], scale: [0.8, 1.05, 1.25] }}
                  transition={{ duration: 0.28, ease: 'easeIn' }}
                  className="absolute top-0 left-0 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900/35 blur-md"
                />
              )}

              {/* Scene 3: Natural Hairline Spiderweb Glass Fractures & Falling Shards */}
              {phase >= 3 && (
                <>
                  {/* Brief realistic daylight glare burst at impact center */}
                  <motion.div
                    initial={{ opacity: 0.65, scale: 0.5 }}
                    animate={{ opacity: 0, scale: 1.4 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="absolute top-[45%] left-[47%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-xl"
                  />

                  {/* Fine Realistic Glass Fracture Lines */}
                  <motion.svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    initial={{ opacity: 0.95 }}
                    animate={{ opacity: phase >= 4 ? 0 : 0.7 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 h-full w-full"
                  >
                    {NATURAL_CRACKS.map((d, idx) => (
                      <motion.path
                        key={idx}
                        d={d}
                        fill="none"
                        stroke={idx % 2 === 0 ? 'rgba(255, 255, 255, 0.9)' : 'rgba(203, 213, 225, 0.75)'}
                        strokeWidth={idx < 12 ? 2.1 : 1.3}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.14, delay: idx * 0.006, ease: 'easeOut' }}
                      />
                    ))}
                  </motion.svg>

                  {/* Realistic Falling Glass Shards Under Gravity */}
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
                      animate={{
                        x: shard.dx,
                        y: shard.dy,
                        scale: 1.12,
                        rotateZ: shard.rotateZ,
                        rotateX: shard.rotateX,
                        rotateY: shard.rotateY,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 1.05,
                        delay: shard.delay,
                        ease: [0.32, 0, 0.67, 0.95], // natural gravity acceleration curve
                      }}
                      style={{
                        clipPath: shard.clipPath,
                        background: `linear-gradient(145deg, rgba(255,255,255,${shard.reflectionAlpha + 0.16}), rgba(226,232,240,${shard.reflectionAlpha}), rgba(148,163,184,0.08))`,
                        backdropFilter: 'blur(3px)',
                        WebkitBackdropFilter: 'blur(3px)',
                        border: '1px solid rgba(255,255,255,0.45)',
                        transformStyle: 'preserve-3d',
                      }}
                      className="absolute inset-0 shadow-sm"
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Natural Glass Splinters & Sunlit Dust Motes Canvas */}
      <canvas
        ref={dustCanvasRef}
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        aria-hidden="true"
      />

      {/* SCENE 5: NATURAL CINEMA PERSONAL INTRODUCTION OVER REAL PORTFOLIO */}
      <AnimatePresence>
        {phase >= 5 && (
          <motion.div
            key="scene-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative z-40 flex h-full w-full items-center justify-center bg-slate-950/75 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full max-w-2xl flex-col items-center gap-7 rounded-3xl border border-white/15 bg-slate-950/85 p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:flex-row sm:p-8 sm:text-left"
            >
              {/* Original Professional Portrait (Untouched Natural Identity) */}
              <div className="relative h-56 w-44 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl sm:h-64 sm:w-48">
                <img
                  src={profile.portraitUrl}
                  alt="Gokul S"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Clean Typography */}
              <div className="flex flex-col items-center sm:items-start">
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  GOKUL S
                </h1>
                <p className="mt-2 text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase sm:text-sm">
                  AI &amp; DATA SCIENCE STUDENT
                </p>
                <p className="mt-1 text-xs tracking-[0.12em] text-slate-400 uppercase">
                  DEVELOPER | TECHNOLOGY ENTHUSIAST
                </p>

                <button
                  type="button"
                  onClick={finishIntro}
                  className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  ENTER PORTFOLIO
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
