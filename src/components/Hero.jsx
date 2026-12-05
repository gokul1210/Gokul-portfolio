import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function Hero() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl flex-col justify-center px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-12 lg:pb-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left Column: Intro, Professional LinkedIn Button & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability Pill */}
          <div className="glass-card inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-600 dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availabilityBadge}
          </div>

          {/* Kicker */}
          <p className="mt-7 font-mono text-xs font-semibold tracking-[0.22em] text-violet-600 uppercase dark:text-cyan-400">
            Hello, I&apos;m
          </p>

          {/* Animated Name */}
          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
            <span className="gradient-text">{profile.name}</span>
          </h1>

          {/* Professional Identity Tagline */}
          <p className="mt-4 max-w-xl font-display text-base font-medium leading-relaxed text-slate-700 dark:text-slate-200 sm:text-lg">
            {profile.headline}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            III Year B.Tech Artificial Intelligence and Data Science student at Saveetha Engineering College,
            focused on machine learning, generative AI, RAG, and full-stack software development.
          </p>

          {/* Primary CTAs + Professional LinkedIn Button */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Connect with Gokul S on LinkedIn"
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-5 py-3.5 text-sm font-bold text-violet-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-cyan-300 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-100 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
            >
              Contact Me
            </a>
          </div>

          {/* Editable Social / Quick Links */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Gokul S LinkedIn Profile"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="Gokul S GitHub Profile"
              title="GitHub Profile (editable in src/data/portfolioData.js)"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email to Gokul S"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>

            <span className="mx-1 hidden h-px w-8 bg-slate-300 dark:bg-slate-700 sm:inline-block" />
            <span className="font-mono text-[11px] tracking-widest text-slate-500 uppercase dark:text-slate-400">
              B.Tech AI &amp; DS &bull; Class of 2028
            </span>
          </div>
        </motion.div>

        {/* Right Column: Personal 3D Realistic Portrait Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[380px] items-center justify-center py-4 lg:max-w-[420px]"
        >
          {/* Soft Purple & Cyan Ambient Backlight Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/30 via-purple-500/15 to-cyan-400/30 opacity-80 blur-3xl dark:opacity-90"
          />

          {/* Subtle Orbital Accent Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 rounded-[2rem] border border-violet-500/20 dark:border-cyan-400/20"
          />

          {/* Floating + 3D Depth Interactive Portrait Container */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              perspective: 1000,
            }}
            className="relative w-full"
          >
            <motion.div
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="glass-card relative overflow-hidden rounded-[1.85rem] border border-violet-500/35 p-2 shadow-[0_28px_70px_-15px_rgba(10,14,32,0.55)] dark:border-cyan-400/30"
            >
              {/* Portrait Image (Responsive, unstretched, theme-adaptive black/white bg) */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.4rem] bg-white transition-colors duration-300 dark:bg-black">
                <img
                  src={profile.portraitUrl}
                  alt="Gokul S — AI and Data Science Developer portrait"
                  className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500"
                  loading="eager"
                />

                {/* Subtle bottom gradient for clean caption legibility without covering face */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />

                {/* Minimal Identity Overlay */}
                <div className="absolute right-3.5 bottom-3.5 left-3.5 z-30 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#080d1d]/80 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-bold text-white">{profile.name}</p>
                    <p className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                      AI &amp; Data Science
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-200">
                    <Sparkles className="h-3 w-3 text-cyan-300" />
                    2028
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="mt-8 flex justify-center lg:justify-start">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
