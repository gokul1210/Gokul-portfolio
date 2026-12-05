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
import Contact from './components/Contact'
import Footer from './components/Footer'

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
      metaTheme.setAttribute('content', theme === 'dark' ? '#060913' : '#f6f8fc')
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

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden">
        {/* Skip to content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
        <NeuralBackground theme={theme} />
        <CustomCursor />
        <ScrollProgress />

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
