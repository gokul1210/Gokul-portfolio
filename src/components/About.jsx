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
          className="dual-edge-card relative overflow-hidden rounded-3xl p-6 transition-all sm:p-8 lg:col-span-7"
        >

          <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]">
            <Sparkles className="h-5 w-5" />
          </div>

          <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
            Turning data and curiosity into dependable applications.
          </h3>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] sm:text-base">
            <p>
              I&apos;m <strong className="font-semibold text-zinc-900 dark:text-white">Gokul S</strong>, a III Year
              B.Tech Artificial Intelligence and Data Science student at{' '}
              <strong className="font-semibold text-zinc-900 dark:text-white">
                Saveetha Engineering College
              </strong>{' '}
              (expected graduation 2028). My academic and personal projects focus on understanding how machine
              learning, retrieval-augmented generation (RAG), and clean software architecture come together to
              solve practical problems.
            </p>
            <p>
              Through my web development internship at{' '}
              <strong className="font-semibold text-zinc-900 dark:text-white">
                Retech Solutions Pvt. Ltd.
              </strong>
              , I built an online sports web platform using Django and experienced real-world development
              workflows. On campus, I serve as an{' '}
              <strong className="font-semibold text-zinc-900 dark:text-white">
                SEC IDEA Lab Ambassador
              </strong>
              , supporting event coordination, management, and student engagement.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Python Developer', 'RAG & GenAI Explorer', 'Django & React Builder', 'Campus Ambassador'].map(
              (tag, i) => (
                <span
                  key={tag}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                    i % 2 === 0
                      ? 'border-[#1677FF]/30 bg-[#1677FF]/10 text-[#1677FF] dark:text-blue-300'
                      : 'border-[#FF304F]/30 bg-[#FF304F]/10 text-[#FF304F] dark:text-rose-300'
                  }`}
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
          className="dual-edge-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#1677FF] uppercase">
              <Compass className="h-4 w-4 text-[#FF304F]" />
              Focus &amp; Journey
            </div>

            <div className="space-y-3.5">
              {careerInterests.map((interest, idx) => {
                const Icon = interest.icon
                const isRed = idx % 2 === 1
                return (
                  <div
                    key={interest.title}
                    className={`group flex items-start gap-3.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 transition-colors dark:border-zinc-800/90 dark:bg-[#030303]/85 ${
                      isRed ? 'hover:border-[#FF304F]/45' : 'hover:border-[#1677FF]/55'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isRed
                          ? 'border-[#FF304F]/30 bg-[#FF304F]/10 text-[#FF304F]'
                          : 'border-[#1677FF]/30 bg-[#1677FF]/10 text-[#1677FF]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                        {interest.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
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
