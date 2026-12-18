import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, Moon, RotateCcw, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'

export default function Navbar({
  theme,
  onToggleTheme,
  onReplayIntro,
  soundEnabled = false,
  onToggleSound,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''))
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`)
          }
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-200/80 bg-[#F5F7FB]/88 backdrop-blur-xl dark:border-zinc-900 dark:bg-[#030303]/90'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Name */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
          aria-label="Gokul S Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#1677FF]/35 bg-[#0C0C10] font-display text-lg font-bold text-white transition-colors duration-200 group-hover:border-[#FF304F]/60">
            G<span className="text-[#FF304F]">.</span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-wider text-zinc-900 dark:text-white">
              {profile.name.toUpperCase()}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#1677FF]">
              AI &amp; DATA SCIENCE
            </span>
          </div>
        </a>

        {/* Right: Navigation Links & Actions */}
        <div className="flex items-center gap-2 lg:gap-4">
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`group relative rounded-lg px-3 py-2 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                    isActive
                      ? 'text-[#1677FF]'
                      : 'text-zinc-600 hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#1677FF]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {link.label}
                    <span
                      className={`h-1 w-1 rounded-full bg-[#FF304F] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-[#1677FF] to-[#FF304F]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                aria-label="Replay intro"
                title="Replay Intro Animation"
                className="glass-card hidden items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold text-zinc-700 transition-all hover:border-[#1677FF]/60 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white sm:inline-flex"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#FF304F]" />
                <span>Replay Intro</span>
              </button>
            )}

            {onToggleSound && (
              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute intro audio' : 'Enable intro audio'}
                title={soundEnabled ? 'Intro Audio On' : 'Intro Audio Muted'}
                className="glass-card hidden h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition-all hover:border-[#1677FF]/60 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white sm:flex"
              >
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#1677FF]" />
                ) : (
                  <VolumeX className="h-4 w-4 opacity-70" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="glass-card flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition-all hover:border-[#1677FF]/60 hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#FF304F]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-3.5 py-2 text-xs font-bold text-white transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="glass-card flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:border-[#1677FF]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:text-white lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4 text-[#FF304F]" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile Navigation"
            className="overflow-hidden border-t border-zinc-200 bg-[#F5F7FB]/95 backdrop-blur-xl dark:border-zinc-800 dark:bg-[#030303]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#1677FF]/15 text-[#1677FF]'
                        : 'text-zinc-700 hover:bg-zinc-200/60 hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:bg-[#101014] dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-[#FF304F]' : 'bg-[#1677FF]/50'}`} />
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </a>
                )
              })}

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    closeMenu()
                    onReplayIntro()
                  }}
                  className="mt-1 flex items-center justify-between rounded-xl border border-zinc-300 bg-white/70 px-3.5 py-2.5 font-mono text-xs font-semibold text-zinc-800 transition-colors hover:border-[#1677FF] dark:border-zinc-800 dark:bg-[#101014] dark:text-[#A1A1AA] dark:hover:text-white"
                >
                  <span>Replay Intro</span>
                  <RotateCcw className="h-4 w-4 text-[#FF304F]" />
                </button>
              )}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-4 py-2.5 text-sm font-bold text-white"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
