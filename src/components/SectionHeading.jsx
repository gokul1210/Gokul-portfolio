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
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-violet-600 uppercase dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-500 dark:bg-cyan-400" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
