import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Continuing Vertical Timeline for Academic Journey */}
      <div className="relative pl-8 sm:pl-12">
        {/* Continuation Vertical Timeline Line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-2 left-3 w-[2px] bg-gradient-to-b from-[#FF304F] via-[#1677FF]/70 to-transparent sm:left-4"
        />

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Timeline Node Indicator */}
          <div
            aria-hidden="true"
            className="absolute top-7 -left-8 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1677FF] bg-[#030303] sm:-left-12 sm:h-8 sm:w-8"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#1677FF] to-[#FF304F]" />
          </div>

          <div className="dual-edge-card relative overflow-hidden rounded-3xl p-6 transition-all sm:p-8 lg:p-10">
            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#1677FF]/35 bg-[#1677FF]/10 px-3.5 py-2 text-[#1677FF]">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                    Education &bull; Undergraduate Degree
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                  {education.degree}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-white">
                    <MapPin className="h-4 w-4 text-[#FF304F]" />
                    {education.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    <Calendar className="h-4 w-4 text-[#1677FF]" />
                    {education.currentYear} &bull; Expected Graduation: {education.expectedGraduation}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-[#030303]">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#FF304F] uppercase">
                  Academic Focus Areas
                </span>
                <ul className="mt-3 space-y-2.5">
                  {education.focusAreas.map((area, idx) => (
                    <li
                      key={area}
                      className="flex items-center gap-3 text-sm font-medium text-zinc-700 dark:text-white/90"
                    >
                      <span
                        className={`font-mono text-xs font-bold ${
                          idx % 2 === 0 ? 'text-[#1677FF]' : 'text-[#FF304F]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
