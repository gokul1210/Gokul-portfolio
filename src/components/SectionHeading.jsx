import React from 'react'
import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mb-10 max-w-2xl sm:mb-12"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1677FF]/30 bg-[#1677FF]/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#1677FF] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF304F]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
