import React, { useEffect, useRef } from 'react'

export default function NeuralBackground({ theme }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const isMobile = width < 768
    const particleCount = isMobile ? 26 : 52
    const connectionDistance = isMobile ? 110 : 145

    const mouse = { x: null, y: null, radius: 140 }

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.6 + 0.9,
      isCyan: Math.random() > 0.5,
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const isDark = theme === 'dark'
      const dotPurple = isDark ? 'rgba(167, 139, 250, 0.55)' : 'rgba(124, 58, 237, 0.35)'
      const dotCyan = isDark ? 'rgba(34, 211, 238, 0.55)' : 'rgba(8, 145, 178, 0.35)'

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        // Subtle pointer repulsion
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius
            p.x += (dx / dist) * force * 0.8
            p.y += (dy / dist) * force * 0.8
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.isCyan ? dotCyan : dotPurple
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.hypot(dx, dy)

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * (isDark ? 0.16 : 0.1)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.isCyan
              ? `rgba(34, 211, 238, ${alpha})`
              : `rgba(139, 92, 246, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [theme])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle futuristic grid */}
      <div className="cyber-grid-bg absolute inset-0 opacity-70" />

      {/* Soft ambient radial glows */}
      <div className="absolute -top-32 right-[-10%] h-[460px] w-[460px] rounded-full bg-violet-600/15 blur-[130px] dark:bg-violet-600/20" />
      <div className="absolute top-[42%] -left-40 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px] dark:bg-cyan-500/15" />
      <div className="absolute bottom-[-120px] right-[18%] h-[360px] w-[360px] rounded-full bg-purple-500/10 blur-[130px]" />

      {/* Interactive neural network particle layer */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
