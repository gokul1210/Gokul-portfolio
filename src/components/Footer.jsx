import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-zinc-200 bg-white/60 backdrop-blur-md dark:border-zinc-800/90 dark:bg-[#030303]/92">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1677FF]/40 bg-[#101014] font-display text-sm font-bold text-white">
            G<span className="text-[#FF304F]">.</span>
          </span>
          <div>
            <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              {profile.name}
            </p>
            <p className="font-mono text-[10px] text-zinc-500 dark:text-[#A1A1AA]">
              B.Tech AI &amp; Data Science &bull; Saveetha Engineering College
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-zinc-600 transition-colors hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#1677FF]"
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
            className="text-zinc-500 transition-colors hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#1677FF]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 transition-colors hover:text-[#FF304F] dark:text-[#A1A1AA] dark:hover:text-[#FF304F]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-zinc-500 transition-colors hover:text-[#1677FF] dark:text-[#A1A1AA] dark:hover:text-[#1677FF]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <span className="ml-2 font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
