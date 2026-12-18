import React from 'react'
import { motion } from 'framer-motion'
import { Award, BriefcaseBusiness, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { experienceItems, leadershipItems } from '../data/portfolioData'

export default function Experience() {
  const timelineEntries = [
    ...experienceItems.map((item) => ({
      ...item,
      kind: 'experience',
      accent: 'blue',
    })),
    ...leadershipItems.map((item) => ({
      ...item,
      kind: 'leadership',
      accent: 'red',
    })),
  ]

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="04 / Experience & Timeline"
        title="Industry exposure &"
        highlight="campus leadership."
        subtitle="A chronological timeline of software engineering internship work and campus leadership initiatives."
      />

      {/* Clean Vertical Timeline */}
      <div className="relative pl-8 sm:pl-12">
        {/* Vertical Gradient Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-[#1677FF] via-blue-500/60 to-[#FF304F] sm:left-4"
        />

        <div className="space-y-8">
          {timelineEntries.map((entry, idx) => {
            const isBlue = entry.accent === 'blue'
            const Icon = isBlue ? BriefcaseBusiness : Award

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Glowing Timeline Node Indicator */}
                <div
                  aria-hidden="true"
                  className={`absolute top-6 -left-8 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-[#030303] sm:-left-12 sm:h-8 sm:w-8 ${
                    isBlue ? 'border-[#1677FF]' : 'border-[#FF304F]'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isBlue ? 'bg-[#1677FF]' : 'bg-[#FF304F]'
                    }`}
                  />
                </div>

                {/* Timeline Card */}
                <div className="dual-edge-card rounded-3xl p-6 transition-all sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isBlue
                            ? 'border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]'
                            : 'border-[#FF304F]/35 bg-[#FF304F]/10 text-[#FF304F]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span
                          className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                            isBlue ? 'text-[#1677FF]' : 'text-[#FF304F]'
                          }`}
                        >
                          {entry.type}
                        </span>
                        <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                          {entry.role}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold ${
                        isBlue
                          ? 'border-[#1677FF]/30 bg-[#1677FF]/10 text-[#1677FF]'
                          : 'border-[#FF304F]/30 bg-[#FF304F]/10 text-[#FF304F]'
                      }`}
                    >
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-xs font-semibold text-zinc-600 dark:text-[#A1A1AA]">
                    {entry.organization}
                  </p>

                  {entry.project && (
                    <div className="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-[#030303]">
                      <span className="font-mono text-[10px] tracking-wider text-[#1677FF] uppercase">
                        Key Project Built
                      </span>
                      <p className="mt-1 font-display text-sm font-bold text-zinc-900 dark:text-white">
                        {entry.project}
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                    {entry.summary}
                  </p>

                  {entry.responsibilities && (
                    <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                      {entry.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-[#030303] dark:text-white/90"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF304F]" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.tags && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#030303] dark:text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
