import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cpu } from 'lucide-react'

export default function Preloader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060913] text-slate-100"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-500/30 bg-slate-900/80 shadow-[0_0_50px_-10px_rgba(139,92,246,0.5)]"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-1.5 rounded-xl border border-dashed border-cyan-400/40"
              />
              <Cpu className="h-8 w-8 text-cyan-400" />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-xs tracking-[0.28em] text-violet-300 uppercase">
                Initializing GOKUL.AI
              </span>
              <div className="h-1 w-44 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-400"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
