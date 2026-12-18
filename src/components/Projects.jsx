import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Eye, Github } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectModal from './ProjectModal'
import { projects } from '../data/portfolioData'

function ProjectPreviewImage({ project }) {
  const Icon = project.icon
  const isRed = project.accent === 'red'

  return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800/90 dark:bg-[#030303]">
      {/* Mock Browser / App Preview Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-800/80 bg-[#0C0C10]/90 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF304F]" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-[#1677FF]" />
        </div>
        <span className="font-mono text-[10px] text-[#A1A1AA]">
          {project.id}.preview
        </span>
      </div>

      {/* Tailored Architectural UI Preview Graphic */}
      <div className="relative z-10 flex h-[calc(100%-33px)] flex-col justify-between p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                isRed
                  ? 'border-[#FF304F]/40 bg-[#FF304F]/15 text-[#FF304F]'
                  : 'border-[#1677FF]/40 bg-[#1677FF]/15 text-[#1677FF]'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.7} />
            </div>
            <div>
              <div className="h-2 w-24 rounded-full bg-gradient-to-r from-[#1677FF]/80 to-[#FF304F]/80" />
              <div className="mt-1.5 h-1.5 w-16 rounded-full bg-zinc-700" />
            </div>
          </div>

          <span className="rounded-md border border-zinc-800 bg-[#101014] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#1677FF]">
            {project.architectureFlow.length} STAGES
          </span>
        </div>

        {/* Mini System UI Skeleton Bars */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-zinc-800/80 bg-[#101014]/90 p-2">
            <div className="h-1.5 w-8 rounded-full bg-[#1677FF]/70" />
            <div className="mt-2 h-5 rounded bg-zinc-900" />
          </div>
          <div className="rounded-lg border border-zinc-800/80 bg-[#101014]/90 p-2">
            <div className="h-1.5 w-10 rounded-full bg-[#FF304F]/70" />
            <div className="mt-2 h-5 rounded bg-zinc-900" />
          </div>
          <div className="rounded-lg border border-zinc-800/80 bg-[#101014]/90 p-2">
            <div className="h-1.5 w-9 rounded-full bg-zinc-500" />
            <div className="mt-2 h-5 rounded bg-zinc-900" />
          </div>
        </div>

        {/* Pipeline Strip */}
        <div className="flex items-center justify-between border-t border-zinc-800/70 pt-2 font-mono text-[10px] text-[#A1A1AA]">
          <span className="truncate">{project.architectureFlow[0]}</span>
          <span className="mx-1 text-[#FF304F]">&rarr;</span>
          <span className="truncate text-white">{project.architectureFlow[project.architectureFlow.length - 1]}</span>
        </div>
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
          highlight="AI systems."
          subtitle="Full-stack engineering alongside Retrieval-Augmented Generation and Machine Learning system designs."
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
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] ${
                filter === tab
                  ? 'bg-gradient-to-r from-[#1677FF] to-[#FF304F] text-white'
                  : 'glass-card text-zinc-600 hover:border-[#1677FF]/60 hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-white'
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
              className="dual-edge-card group relative flex flex-col overflow-hidden rounded-3xl p-5 transition-all"
            >
              {/* Top Meta & Status Badge */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-zinc-500 transition-colors group-hover:text-[#1677FF] dark:text-[#A1A1AA]">
                  PRJ / {project.number}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold ${
                    isCompleted
                      ? 'border-[#1677FF]/35 bg-[#1677FF]/12 text-[#1677FF]'
                      : isOngoing
                        ? 'border-[#FF304F]/35 bg-[#FF304F]/12 text-[#FF304F]'
                        : 'border-zinc-700 bg-zinc-900/70 text-[#A1A1AA]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCompleted
                        ? 'bg-[#1677FF]'
                        : isOngoing
                          ? 'bg-[#FF304F]'
                          : 'bg-zinc-400'
                    }`}
                  />
                  {project.statusLabel}
                </span>
              </div>

              {/* Project Preview Image */}
              <ProjectPreviewImage project={project} />

              {/* Content */}
              <div className="mt-5 flex flex-1 flex-col">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#1677FF] uppercase">
                  {project.category}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-zinc-900 transition-colors group-hover:text-[#1677FF] dark:text-white dark:group-hover:text-[#1677FF]">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {project.overview}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition-colors group-hover:border-[#1677FF]/35 dark:border-zinc-800 dark:bg-[#030303] dark:text-[#A1A1AA] dark:group-hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub & Live Demo Actions */}
              <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 transition-all hover:border-[#1677FF] hover:text-[#1677FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:border-zinc-800 dark:bg-[#030303] dark:text-white dark:hover:border-[#1677FF] dark:hover:text-[#1677FF]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live demo for ${project.title}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-3 py-2 text-xs font-bold text-white transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-3 py-2 text-xs font-bold text-white transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Live Demo
                  </button>
                )}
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
