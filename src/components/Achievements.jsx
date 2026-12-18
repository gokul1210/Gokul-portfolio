import React from 'react'
import { motion } from 'framer-motion'
import { Award, PenLine, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { achievementPlaceholders } from '../data/portfolioData'

function CertificateFrameGraphic({ item, isRed }) {
  return (
    <div className="relative mb-5 h-36 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-3.5 dark:border-zinc-800/90 dark:bg-[#030303]">
      {/* Inner Certificate Frame Lines */}
      <div className="relative flex h-full flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#101014]/90 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-widest text-[#A1A1AA] uppercase">
            CERTIFICATE // {item.credentialId}
          </span>
          <ShieldCheck className={`h-4 w-4 ${isRed ? 'text-[#FF304F]' : 'text-[#1677FF]'}`} />
        </div>

        <div className="my-auto">
          <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-[#1677FF] to-[#FF304F]" />
          <p className="mt-2 truncate font-display text-xs font-bold text-white">
            {item.category} Credential Slot
          </p>
          <p className="truncate font-mono text-[10px] text-[#A1A1AA]">{item.issuer}</p>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800/80 pt-1.5">
          <span className="font-mono text-[9px] text-zinc-500">VERIFIED SLOT</span>
          <Award className={`h-3.5 w-3.5 ${isRed ? 'text-[#FF304F]' : 'text-[#1677FF]'}`} />
        </div>
      </div>
    </div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="05 / Certifications & Achievements"
        title="Certificates, hackathons &"
        highlight="milestones."
        subtitle="Responsive certificate gallery and achievement slots ready for your verified hackathon wins, course certificates, and symposium honors."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {achievementPlaceholders.map((item, idx) => {
          const Icon = item.icon
          const isRed = idx % 2 === 1

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="dual-edge-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all"
            >
              <div>
                <CertificateFrameGraphic item={item} isRed={isRed} />

                <div className="mb-4 flex items-center justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isRed
                        ? 'border-[#FF304F]/35 bg-[#FF304F]/10 text-[#FF304F]'
                        : 'border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-[#030303] dark:text-[#A1A1AA]">
                    <PenLine className="h-3 w-3 text-[#1677FF]" />
                    {item.status}
                  </span>
                </div>

                <span
                  className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                    isRed ? 'text-[#FF304F]' : 'text-[#1677FF]'
                  }`}
                >
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-zinc-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                  {item.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-200 pt-3 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-[#A1A1AA]">
                Update certificate image &amp; link in{' '}
                <span className="text-[#1677FF]">src/data/portfolioData.js</span>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
