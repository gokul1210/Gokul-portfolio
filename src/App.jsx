import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import IntroAnimation from './components/IntroAnimation'
import NeuralBackground from './components/NeuralBackground'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { introAudio } from './utils/introAudio'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('gokul-portfolio-theme') || 'dark'
    }
    return 'dark'
  })

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      const forceReplay = new URLSearchParams(window.location.search).has('intro')
      if (forceReplay) return true
      return sessionStorage.getItem('gokul-intro-played') !== '1'
    } catch {
      return false
    }
  })
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [introRunId, setIntroRunId] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('gokul-portfolio-theme', theme)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#030303' : '#F5F7FB')
    }
  }, [theme])

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem('gokul-intro-played', '1')
    } catch {
      // Ignore storage access errors in private contexts
    }
    setShowIntro(false)
  }

  const handleToggleSound = () => {
    const next = !soundEnabled
    introAudio.setEnabled(next)
    setSoundEnabled(next)
  }

  const handleReplayIntro = () => {
    introAudio.stopActive()
    if (soundEnabled) {
      introAudio.ensureContext()
    }
    setIntroRunId((id) => id + 1)
    setShowIntro(true)
  }

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#F5F7FB] text-zinc-900 dark:bg-[#030303] dark:text-white">
        {/* Skip to content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-[#1677FF] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        {showIntro && (
          <IntroAnimation
            key={introRunId}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onComplete={handleIntroComplete}
          />
        )}
        <NeuralBackground theme={theme} />
        <CustomCursor />
        <ScrollProgress />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onReplayIntro={handleReplayIntro}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
