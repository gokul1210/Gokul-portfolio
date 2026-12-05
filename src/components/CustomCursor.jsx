import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)
  const [clicking, setClicking] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 }
  const ringX = useSpring(cursorX, springConfig)
  const ringY = useSpring(cursorY, springConfig)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const checkCapability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches && window.innerWidth >= 1024)
    }

    checkCapability()
    finePointer.addEventListener('change', checkCapability)
    window.addEventListener('resize', checkCapability)

    return () => {
      finePointer.removeEventListener('change', checkCapability)
      window.removeEventListener('resize', checkCapability)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handleMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"]')
      setHoveringInteractive(Boolean(interactive))
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)
    const handleDown = () => setClicking(true)
    const handleUp = () => setClicking(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [enabled, visible, cursorX, cursorY])

  if (!enabled || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Outer spring ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicking ? 0.8 : hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive ? 'rgba(34, 211, 238, 0.7)' : 'rgba(167, 139, 250, 0.45)',
          backgroundColor: hoveringInteractive ? 'rgba(34, 211, 238, 0.08)' : 'rgba(139, 92, 246, 0)',
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border-[1.5px] backdrop-blur-[1px]"
      />

      {/* Precision center dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: clicking ? 0.65 : hoveringInteractive ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]"
      />
    </div>
  )
}
