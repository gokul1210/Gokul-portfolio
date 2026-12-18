import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail, Send, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/portfolioData'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subjectLine = form.subject.trim() || 'Portfolio Inquiry'
    const subject = encodeURIComponent(`[Portfolio] ${subjectLine} — ${form.name}`)
    const body = encodeURIComponent(
      `Hi Gokul,\n\n${form.message}\n\n---\nSender: ${form.name}\nEmail: ${form.email}\nSubject: ${subjectLine}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const inputClassName =
    'w-full rounded-xl border border-zinc-300 bg-white/90 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 dark:border-zinc-800 dark:bg-[#030303] dark:text-white dark:placeholder:text-zinc-600 dark:focus:border-[#1677FF]'

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="06 / Contact"
        title="Let’s build something"
        highlight="impactful."
        subtitle="Open to AI/ML, Data Science, Python, and Software Development internships or collaborative technical projects."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="dual-edge-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-12"
      >
        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Column */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1677FF]/35 bg-[#1677FF]/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#1677FF]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF304F]" />
                Seeking 2026–2027 Internship Opportunities
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                Connect for internships, AI projects, or collaborations.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                I&apos;m actively looking for hands-on opportunities in Artificial Intelligence, Machine Learning,
                Data Analytics, Generative AI, and Python/Full-Stack Software Development. Feel free to reach out
                directly or send a message using the form.
              </p>

              {/* Email Action Card */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-[#030303]">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex flex-1 items-center gap-2.5 text-sm font-semibold text-zinc-800 hover:text-[#1677FF] dark:text-white dark:hover:text-[#1677FF]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FF304F]" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-zinc-700 transition-colors hover:border-[#1677FF] hover:text-[#1677FF] dark:border-zinc-800 dark:bg-[#101014] dark:text-[#A1A1AA] dark:hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1677FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Cards */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-[#1677FF]/60 hover:text-[#1677FF] dark:border-zinc-800 dark:bg-[#030303] dark:text-white"
              >
                <Linkedin className="h-4 w-4 text-[#1677FF]" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-[#FF304F]/60 hover:text-[#FF304F] dark:border-zinc-800 dark:bg-[#030303] dark:text-white"
              >
                <Github className="h-4 w-4 text-[#FF304F]" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form (Name, Email, Subject, Message) */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-semibold text-zinc-700 dark:text-[#A1A1AA]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-semibold text-zinc-700 dark:text-[#A1A1AA]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className={inputClassName}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs font-semibold text-zinc-700 dark:text-[#A1A1AA]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship opportunity, AI project, or inquiry"
                className={inputClassName}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs font-semibold text-zinc-700 dark:text-[#A1A1AA]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or collaboration..."
                className={`${inputClassName} resize-y`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#FF304F] px-6 py-3.5 text-sm font-bold text-white shadow-edge-btn transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677FF]"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#1677FF]">
                  <Check className="h-4 w-4" />
                  Email draft opened in your mail client.
                </span>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  )
}
