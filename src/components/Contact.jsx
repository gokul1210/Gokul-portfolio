import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail, Send, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/portfolioData'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Internship Opportunity',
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
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Portfolio - ${form.topic}] Message from ${form.name}`)
    const body = encodeURIComponent(
      `Hi Gokul,\n\n${form.message}\n\n---\nSender: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="06 / Contact"
        title="Let’s build something"
        highlight="meaningful."
        subtitle="Open to AI/ML, Data Science, Python, and Software Development internships or collaborative technical projects."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="glass-card relative overflow-hidden rounded-3xl border border-violet-500/25 p-6 shadow-glow sm:p-8 lg:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Column: Direct Details & Internship Message */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Seeking 2026–2027 Internship Opportunities
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Connect for internships, AI projects, or collaborations.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                I&apos;m actively looking for hands-on opportunities in Artificial Intelligence, Machine Learning,
                Data Analytics, Generative AI, and Python/Full-Stack Software Development. Feel free to reach out
                directly or send a message using the form.
              </p>

              {/* Email Action Card */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex flex-1 items-center gap-2.5 text-sm font-semibold text-slate-800 hover:text-violet-600 dark:text-slate-100 dark:hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-violet-500 dark:text-cyan-400" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-violet-500/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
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
                className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4 text-violet-500 dark:text-cyan-400" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-cyan-300"
              >
                <Github className="h-4 w-4 text-violet-500 dark:text-cyan-400" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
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
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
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
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Inquiry Type
              </label>
              <select
                id="contact-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
              >
                <option value="Internship Opportunity">Internship Opportunity</option>
                <option value="AI / ML Collaboration">AI / ML Collaboration</option>
                <option value="Software / Web Project">Software / Web Project</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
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
                className="w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-white dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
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
