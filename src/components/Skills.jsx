import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Search,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skillCategories } from '../data/portfolioData'

const SKILL_ICON_MAP = {
  Python: Terminal,
  Java: Cpu,
  JavaScript: Braces,
  React: Globe,
  HTML: FileCode2,
  CSS: Palette,
  'Tailwind CSS': Layers,
  Django: Server,
  'Machine Learning': BrainCircuit,
  'Generative AI': Sparkles,
  RAG: Search,
  SQL: Database,
  'Vector Search': Search,
  'Data Analysis': Database,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Code2,
  'Jupyter Notebook': Wrench,
}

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
          highlight="modern engineering."
          subtitle="Organized across programming languages, frontend, backend, databases, and essential developer tools."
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
            className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#1677FF] to-[#FF304F] text-white'
                : 'glass-card text-zinc-600 hover:border-[#1677FF]/60 hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#1677FF] to-[#FF304F] text-white'
                  : 'glass-card text-zinc-600 hover:border-[#1677FF]/60 hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white'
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
            ? 'max-w-xl grid-cols-1'
            : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {visibleCategories.map((category, idx) => {
          const Icon = category.icon
          const isRed = category.accent === 'red'

          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="dual-edge-card group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all"
            >
              <div className="mb-5 flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                    isRed
                      ? 'border-[#FF304F]/35 bg-[#FF304F]/10 text-[#FF304F]'
                      : 'border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-zinc-400 transition-colors group-hover:text-zinc-200 dark:text-zinc-500">
                  {category.index}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA]">
                {category.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const SkillIcon = SKILL_ICON_MAP[skill] || Code2
                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors group-hover:border-[#1677FF]/40 dark:border-zinc-800 dark:bg-[#030303]/90 dark:text-white"
                    >
                      <SkillIcon
                        className={`h-3.5 w-3.5 ${isRed ? 'text-[#FF304F]' : 'text-[#1677FF]'}`}
                      />
                      {skill}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
