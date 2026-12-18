import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import { profile } from '../data/portfolioData'

const PORTRAIT_PARTICLES = [
  { id: 'p1', left: '14%', top: '26%', size: 2.5, color: '#1677FF', dur: 5.8, delay: 0 },
  { id: 'p2', left: '86%', top: '22%', size: 2.5, color: '#FF304F', dur: 6.4, delay: 0.7 },
  { id: 'p3', left: '9%', top: '52%', size: 2, color: '#60A5FA', dur: 7.2, delay: 1.4 },
  { id: 'p4', left: '90%', top: '48%', size: 2, color: '#FF304F', dur: 6.0, delay: 0.4 },
  { id: 'p5', left: '22%', top: '12%', size: 2, color: '#1677FF', dur: 6.8, delay: 2.0 },
  { id: 'p6', left: '78%', top: '11%', size: 2, color: '#60A5FA', dur: 6.1, delay: 1.1 },
  { id: 'p7', left: '12%', top: '74%', size: 2.5, color: '#1677FF', dur: 6.5, delay: 1.8 },
  { id: 'p8', left: '88%', top: '70%', size: 2.5, color: '#FF304F', dur: 6.9, delay: 0.6 },
]

export default function Hero() {
  const [downloaded, setDownloaded] = useState(false)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [canHoverTilt, setCanHoverTilt] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateCapability = () => {
      setCanHoverTilt(finePointer.matches && !reducedMotion.matches && window.innerWidth >= 1024)
    }

    updateCapability()
    finePointer.addEventListener('change', updateCapability)
    window.addEventListener('resize', updateCapability)

    return () => {
      finePointer.removeEventListener('change', updateCapability)
      window.removeEventListener('resize', updateCapability)
    }
  }, [])

  const handleMouseMove = (e) => {
    if (!canHoverTilt) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: -y * 5.5,
      rotateY: x * 6.5,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const handleDownloadClick = () => {
    setDownloaded(true)
    window.setTimeout(() => setDownloaded(false), 2600)
  }

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl flex-col justify-center px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        {/* LEFT SIDE: Typography & CTAs */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-zinc-700 backdrop-blur-md dark:border-zinc-800 dark:bg-[#0C0C10]/85 dark:text-[#A1A1AA]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1677FF] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF304F]" />
            </span>
            <span className="text-[#1677FF]">AVAILABLE</span>
            <span className="text-zinc-500">&bull;</span>
            <span className="hidden sm:inline">{profile.availabilityBadge}</span>
            <span className="sm:hidden">AI/ML &amp; Software Internships</span>
          </motion.div>

          {/* HELLO, I'M */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-mono text-xs font-semibold tracking-[0.24em] text-[#1677FF] uppercase"
          >
            HELLO, I&apos;M
          </motion.p>

          {/* GOKUL S. */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0, letterSpacing: '0.06em' }}
              animate={{ y: '0%', opacity: 1, letterSpacing: '-0.025em' }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-6xl lg:text-7xl"
            >
              GOKUL S<span className="text-[#FF304F]">.</span>
            </motion.h1>
          </div>

          {/* Crisp Blue-to-Red Accent Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3.5 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-[#1677FF] to-[#FF304F] lg:mx-0 lg:origin-left"
          />

          {/* Role Titles */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 space-y-1 font-mono text-xs font-semibold tracking-[0.16em] uppercase sm:text-sm"
          >
            <p className="text-[#1677FF]">AI &amp; DATA SCIENCE STUDENT</p>
            <p className="text-zinc-800 dark:text-white/90">SOFTWARE DEVELOPER</p>
          </motion.div>

          {/* BUILDING IDEAS. CREATING IMPACT. */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-sm font-bold tracking-[0.14em] uppercase sm:text-base"
          >
            <span className="text-zinc-900 dark:text-white">BUILDING IDEAS.</span>{' '}
            <span className="gradient-text">CREATING IMPACT.</span>
          </motion.p>

          {/* Professional Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] sm:text-base lg:mx-0"
          >
            III Year B.Tech Computer Science &amp; AI/Data Science undergraduate at Saveetha Engineering
            College. {profile.shortTagline}
          </motion.p>

          {/* Primary CTAs: Explore Projects & Download Resume */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-[#1677FF]/45 bg-gradient-to-r from-[#1677FF] via-[#2563EB] to-[#FF304F] px-6 py-3.5 text-sm font-bold text-white shadow-edge-btn transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="dual-edge-card inline-flex items-stretch overflow-hidden rounded-xl transition-all duration-200 hover:-translate-y-0.5">
              <a
                href={profile.resumeUrl}
                download="Gokul_S_Updated_Resume.pdf"
                onClick={handleDownloadClick}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 text-sm font-bold text-zinc-900 transition-colors hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-white dark:hover:text-[#1677FF]"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-[#1677FF]" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 text-[#FF304F]" />
                    Download Resume
                  </>
                )}
              </a>

              <span className="my-2.5 w-px bg-zinc-300 dark:bg-zinc-800" aria-hidden="true" />

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Resume PDF in a new tab"
                title="View Resume"
                className="inline-flex items-center gap-1.5 px-3.5 py-3.5 font-mono text-xs font-semibold text-zinc-600 transition-colors hover:bg-[#1677FF]/10 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>View</span>
              </a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Gokul S LinkedIn Profile"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-[#1677FF]/65 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Gokul S GitHub Profile"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-[#FF304F]/65 hover:text-[#FF304F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF304F] dark:text-[#A1A1AA] dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email to Gokul S"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-[#1677FF]/65 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>

            <span className="mx-1 hidden h-px w-8 bg-zinc-800 sm:inline-block" />
            <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase dark:text-[#A1A1AA]">
              B.Tech AI &amp; DS &bull; Class of 2028
            </span>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Frameless 3D Half-Body Portrait Cutout Integrated Directly into #030303 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 1100 }}
          className="relative order-1 mx-auto flex w-full max-w-[300px] items-center justify-center sm:max-w-[370px] lg:order-2 lg:max-w-[490px]"
        >
          {/* Soft Studio Depth Separation & Dual-Tone Backlight Behind Subject */}
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(ellipse 52% 64% at 36% 48%, rgba(22, 119, 255, 0.24) 0%, transparent 72%)',
            }}
            className="pointer-events-none absolute inset-0 -z-20 blur-3xl"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(ellipse 52% 64% at 66% 50%, rgba(255, 48, 79, 0.19) 0%, transparent 72%)',
            }}
            className="pointer-events-none absolute inset-0 -z-20 blur-3xl"
          />

          {/* Subtle Outer-Edge Silhouette Energy Wisps */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(22, 119, 255, 0.26) 0%, transparent 74%)',
              }}
              className="animate-flame-left absolute top-[20%] left-[10%] h-64 w-32 rounded-full blur-2xl"
            />
            <div
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 48, 79, 0.22) 0%, transparent 74%)',
              }}
              className="animate-flame-right absolute top-[24%] right-[10%] h-64 w-32 rounded-full blur-2xl"
            />
          </div>

          {/* Subtle Ambient Particles Around Silhouette */}
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            {PORTRAIT_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 8px ${p.color}`,
                }}
                animate={{
                  y: [0, -12, 0],
                  opacity: [0.16, 0.58, 0.16],
                }}
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>

          {/* Gentle 3D Tilt + Smooth Floating Half-Body Portrait */}
          <motion.div
            animate={{
              y: [-4, 4, -4],
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }}
            transition={{
              y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
              rotateX: { type: 'spring', stiffness: 160, damping: 22 },
              rotateY: { type: 'spring', stiffness: 160, damping: 22 },
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full"
          >
            {/* Soft Studio Shadow Behind Subject for 3D Depth */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translateZ(-24px) scale(0.95)',
                background:
                  'radial-gradient(ellipse 65% 75% at 50% 56%, rgba(0, 0, 0, 0.85) 0%, transparent 75%)',
              }}
              className="pointer-events-none absolute inset-2 -z-10 blur-xl"
            />

            <img
              src={profile.portraitUrl}
              alt="Gokul S — Half-body studio portrait"
              loading="eager"
              style={{
                filter:
                  'drop-shadow(-10px 2px 22px rgba(22, 119, 255, 0.22)) drop-shadow(10px 4px 22px rgba(255, 48, 79, 0.18)) drop-shadow(0 18px 28px rgba(0, 0, 0, 0.8))',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0, 0, 0, 0.72) 90%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0, 0, 0, 0.72) 90%, transparent 100%)',
              }}
              className="mx-auto block h-auto w-full max-w-[460px] object-contain object-top select-none"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="mt-6 flex justify-center lg:justify-start">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase transition-colors hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#1677FF]"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#FF304F]" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
