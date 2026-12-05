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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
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
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-violet-500/30 bg-white p-6 shadow-2xl dark:bg-[#0b1120] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-violet-600 uppercase dark:text-cyan-400">
                    Project {project.number} &bull; {project.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      project.status === 'Completed'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                        : project.status === 'Ongoing'
                          ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                          : 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                    }`}
                  >
                    {project.statusLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Overview */}
            <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.overview}
            </p>

            {/* System Architecture Flow */}
            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                System Architecture Pipeline
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {project.architectureFlow.map((node, index) => (
                  <React.Fragment key={node}>
                    <span className="rounded-lg border border-violet-500/25 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-cyan-400/25 dark:bg-slate-950 dark:text-slate-200">
                      {node}
                    </span>
                    {index < project.architectureFlow.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Key Implementation Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Placeholder Note if links aren't customized yet */}
            {project.isPlaceholderLinks && (
              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Repository &amp; live deployment URLs are currently configured as editable placeholders in{' '}
                  <code className="font-mono font-semibold">src/data/portfolioData.js</code>. Update{' '}
                  <code className="font-mono">githubUrl</code> and <code className="font-mono">demoUrl</code>{' '}
                  with your published links before deploying.
                </span>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
              {project.githubUrl && !project.isPlaceholderLinks && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:border-violet-500 hover:text-violet-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Github className="h-4 w-4" />
                  Repository Link
                </a>
              )}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white"
                >
                  Open Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white"
                >
                  Done Inspecting
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
