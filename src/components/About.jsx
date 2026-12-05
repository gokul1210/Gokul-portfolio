import React from 'react'
import { motion } from 'framer-motion'
import { Compass, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { careerInterests } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="01 / About Me"
        title="Curious engineer building at the intersection of"
        highlight="AI & software."
        subtitle="Grounded in computer science fundamentals, hands-on Python development, and continuous exploration of generative AI."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Turning data and curiosity into dependable applications.
          </h3>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            <p>
              I&apos;m <strong className="font-semibold text-slate-900 dark:text-white">Gokul S</strong>, a III Year
              B.Tech Artificial Intelligence and Data Science student at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Saveetha Engineering College
              </strong>{' '}
              (expected graduation 2028). My academic and personal projects focus on understanding how machine
              learning, retrieval-augmented generation (RAG), and clean software architecture come together to
              solve practical problems.
            </p>
            <p>
              Through my web development internship at{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Retech Solutions Pvt. Ltd.
              </strong>
              , I built an online sports web platform using Django and experienced real-world development
              workflows. On campus, I serve as an{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                SEC IDEA Lab Ambassador
              </strong>
              , supporting event coordination, management, and student engagement.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Python Developer', 'RAG & GenAI Explorer', 'Django & React Builder', 'Campus Ambassador'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200/80 bg-white/60 px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Career Interests Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-cyan-600 uppercase dark:text-cyan-400">
              <Compass className="h-4 w-4" />
              Career Interests
            </div>

            <div className="space-y-3.5">
              {careerInterests.map((interest) => {
                const Icon = interest.icon
                return (
                  <div
                    key={interest.title}
                    className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/70 bg-white/50 p-3.5 transition-colors hover:border-violet-500/40 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-cyan-400/40"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 text-violet-600 dark:text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {interest.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {interest.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
