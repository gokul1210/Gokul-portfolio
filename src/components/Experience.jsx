import React from 'react'
import { motion } from 'framer-motion'
import { Award, BriefcaseBusiness, CheckCircle2, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { experienceItems, leadershipItems } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="04 / Experience & Leadership"
        title="Practical industry exposure &"
        highlight="campus leadership."
        subtitle="Applying software engineering fundamentals in internship work while fostering technical collaboration on campus."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Experience Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card flex flex-col rounded-3xl p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-violet-600 uppercase dark:text-violet-300">
                  Industry Internship
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Work Experience
                </h3>
              </div>
            </div>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
              Completed
            </span>
          </div>

          {experienceItems.map((item) => (
            <div key={item.id} className="flex flex-1 flex-col justify-between">
              <div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {item.role}
                </h4>
                <p className="mt-1 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {item.organization}
                </p>

                <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/60 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Key Project
                  </span>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.project}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200/80 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Leadership & Activities Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card flex flex-col rounded-3xl p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-600 uppercase dark:text-cyan-300">
                  Leadership &amp; Activities
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Campus Involvement
                </h3>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
              <Users className="h-3 w-3" />
              Active
            </span>
          </div>

          {leadershipItems.map((item) => (
            <div key={item.id} className="flex flex-1 flex-col justify-between">
              <div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {item.role}
                </h4>
                <p className="mt-1 font-mono text-xs font-semibold text-violet-600 dark:text-violet-300">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
