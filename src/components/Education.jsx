import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="05 / Education"
        title="Academic"
        highlight="foundation."
        subtitle="Building core computer science, mathematics, and applied machine learning knowledge."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        {/* Subtle decorative gradient corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 blur-3xl"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2 text-violet-600 dark:text-violet-300">
              <GraduationCap className="h-5 w-5" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                Undergraduate Degree
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {education.degree}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
                <MapPin className="h-4 w-4 text-cyan-500" />
                {education.institution}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                <Calendar className="h-4 w-4 text-violet-500" />
                {education.currentYear} &bull; Expected Graduation: {education.expectedGraduation}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Key Academic Focus
            </span>
            <ul className="mt-3 space-y-2.5">
              {education.focusAreas.map((area, idx) => (
                <li
                  key={area}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  <span className="font-mono text-xs font-bold text-violet-600 dark:text-cyan-400">
                    0{idx + 1}
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
