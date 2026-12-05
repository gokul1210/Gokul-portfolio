import React from 'react'
import { motion } from 'framer-motion'
import { PenLine } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { achievementPlaceholders } from '../data/portfolioData'

export default function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="06 / Achievements & Certifications"
        title="Hackathons, certifications &"
        highlight="technical milestones."
        subtitle="Structured editable placeholders ready for your verified hackathon entries, certifications, and technical events."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {achievementPlaceholders.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card flex flex-col justify-between rounded-3xl border-dashed border-slate-300 p-6 dark:border-slate-700/80"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    <PenLine className="h-3 w-3" />
                    {item.status}
                  </span>
                </div>

                <span className="font-mono text-[11px] font-semibold tracking-wider text-violet-600 uppercase dark:text-cyan-400">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {item.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200/70 pt-3 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Editable in <span className="text-violet-600 dark:text-cyan-400">src/data/portfolioData.js</span>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
