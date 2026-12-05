import React, { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/portfolioData'

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="02 / Technical Skills"
          title="A focused toolkit for"
          highlight="intelligent systems."
          subtitle="Technologies and tools applied across AI/ML exploration, data analysis, and full-stack web engineering."
        />

        {/* Interactive Category Filter */}
        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2 sm:mb-12"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                : 'glass-card text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                  : 'glass-card text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid gap-5 ${
          visibleCategories.length === 1
            ? 'grid-cols-1 max-w-xl'
            : 'sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {visibleCategories.map((category, idx) => {
          const Icon = category.icon
          const isCyan = category.accent === 'cyan'

          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card group relative flex flex-col rounded-3xl p-6 transition-all hover:border-violet-500/40 dark:hover:border-cyan-400/40"
            >
              <div className="mb-5 flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                    isCyan
                      ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300'
                      : 'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                  {category.index}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {category.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors group-hover:border-violet-500/30 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:group-hover:border-cyan-400/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
