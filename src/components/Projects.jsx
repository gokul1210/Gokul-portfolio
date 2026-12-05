import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Eye, Github } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectModal from './ProjectModal'
import { projects } from '../data/portfolioData'

function ProjectVisual({ project }) {
  const Icon = project.icon

  const palette =
    project.accent === 'purple'
      ? {
          glow: 'bg-violet-500/25',
          ring: 'border-violet-400/40 text-violet-500 dark:text-violet-300',
          line: 'stroke-violet-400/40',
        }
      : project.accent === 'cyan'
        ? {
            glow: 'bg-cyan-500/25',
            ring: 'border-cyan-400/40 text-cyan-600 dark:text-cyan-300',
            line: 'stroke-cyan-400/40',
          }
        : {
            glow: 'bg-emerald-500/25',
            ring: 'border-emerald-400/40 text-emerald-600 dark:text-emerald-300',
            line: 'stroke-emerald-400/40',
          }

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900/[0.03] dark:border-slate-800/80 dark:bg-slate-950/60">
      {/* Subtle geometric circuit grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-slate-400/30 dark:text-slate-600/40"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        <line x1="15%" y1="50%" x2="85%" y2="50%" className={palette.line} strokeDasharray="4 4" />
        <circle cx="20%" cy="50%" r="3" className="fill-violet-400/60" />
        <circle cx="80%" cy="50%" r="3" className="fill-cyan-400/60" />
      </svg>

      {/* Ambient radial light */}
      <div className={`absolute h-32 w-32 rounded-full blur-2xl ${palette.glow}`} />

      {/* Center Emblem */}
      <div
        className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border bg-white/80 shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110 dark:bg-slate-900/90 ${palette.ring}`}
      >
        <Icon className="h-8 w-8" strokeWidth={1.5} />
      </div>

      {/* Bottom Mini Architecture Chips */}
      <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
        <span>{project.architectureFlow[0]}</span>
        <span>&rarr;</span>
        <span>{project.architectureFlow[project.architectureFlow.length - 1]}</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = projects.filter((p) => {
    if (filter === 'All') return true
    if (filter === 'Completed') return p.status === 'Completed'
    return p.status === 'Ongoing' || p.status === 'Concept'
  })

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="03 / Projects"
          title="Selected builds &"
          highlight="AI concepts."
          subtitle="Completed internship software alongside ongoing Retrieval-Augmented Generation and Machine Learning system designs."
        />

        {/* Status Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by completion status"
          className="mb-10 flex flex-wrap gap-2 sm:mb-12"
        >
          {['All', 'Completed', 'Ongoing & Concepts'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                filter === tab
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm'
                  : 'glass-card text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => {
          const isCompleted = project.status === 'Completed'
          const isOngoing = project.status === 'Ongoing'

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card group flex flex-col rounded-3xl p-5 transition-all hover:border-violet-500/40 dark:hover:border-cyan-400/40"
            >
              {/* Top Meta & Clear Status Badge */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  PRJ / {project.number}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${
                    isCompleted
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : isOngoing
                        ? 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCompleted
                        ? 'bg-emerald-500'
                        : isOngoing
                          ? 'bg-violet-500'
                          : 'bg-cyan-500'
                    }`}
                  />
                  {project.statusLabel}
                </span>
              </div>

              {/* Custom Vector Visual */}
              <ProjectVisual project={project} />

              {/* Content */}
              <div className="mt-5 flex flex-1 flex-col">
                <span className="font-mono text-[11px] font-medium tracking-wider text-violet-600 uppercase dark:text-cyan-400">
                  {project.category}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.overview}
                </p>

                {/* Tech Stack */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200/80 bg-white/60 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Action Bar */}
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-300"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {project.demoUrl ? 'Live Demo' : 'Architecture Preview'}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View GitHub placeholder & details for ${project.title}`}
                    title="GitHub Repository Placeholder"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-500/40 hover:text-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </button>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:text-slate-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Interactive Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
