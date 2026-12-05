import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-200/80 bg-white/40 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060913]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 font-display text-sm font-bold text-slate-900 dark:text-white">
            G<span className="text-cyan-500 dark:text-cyan-400">.</span>
          </span>
          <div>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {profile.name}
            </p>
            <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              B.Tech AI &amp; Data Science &bull; Saveetha Engineering College
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-500 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-slate-500 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
