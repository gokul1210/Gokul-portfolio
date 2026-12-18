import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#030303]/88 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="dual-edge-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-glow-dual dark:bg-[#0C0C10] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#1677FF] uppercase">
                    Project {project.number} &bull; {project.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      project.status === 'Completed'
                        ? 'border-[#1677FF]/30 bg-[#1677FF]/12 text-[#1677FF]'
                        : project.status === 'Ongoing'
                          ? 'border-[#FF304F]/35 bg-[#FF304F]/12 text-[#FF304F]'
                          : 'border-zinc-700 bg-zinc-900 text-[#A1A1AA]'
                    }`}
                  >
                    {project.statusLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-zinc-900 dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-[#A1A1AA]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-300 text-zinc-500 transition-colors hover:border-[#FF304F]/60 hover:bg-[#FF304F]/10 hover:text-[#FF304F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF] dark:border-zinc-800 dark:text-[#A1A1AA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Overview */}
            <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-[#A1A1AA]">
              {project.overview}
            </p>

            {/* System Architecture Flow */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-[#030303]">
              <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-[#1677FF] uppercase">
                System Architecture Pipeline
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {project.architectureFlow.map((node, index) => (
                  <React.Fragment key={node}>
                    <span className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-[#101014] dark:text-white">
                      {node}
                    </span>
                    {index < project.architectureFlow.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#FF304F]" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Key Implementation Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-[#A1A1AA]">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-[#A1A1AA]">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-[#030303] dark:text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.isPlaceholderLinks && (
              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#1677FF]/30 bg-[#1677FF]/10 p-3.5 text-xs text-zinc-700 dark:text-blue-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1677FF]" />
                <span>
                  Architecture preview shown because live deployment URL is not yet linked. Configure{' '}
                  <code className="font-mono font-semibold text-[#FF304F]">demoUrl</code> in{' '}
                  <code className="font-mono">src/data/portfolioData.js</code> when deployed.
                </span>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-4 py-2.5 text-xs font-bold text-zinc-800 transition-colors hover:border-[#1677FF] hover:text-[#1677FF] dark:border-zinc-800 dark:text-white dark:hover:border-[#1677FF]"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
              )}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-4 py-2.5 text-xs font-bold text-white shadow-glow-dual"
                >
                  Open Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-4 py-2.5 text-xs font-bold text-white hover:brightness-110"
                >
                  Close Preview
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
