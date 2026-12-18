import React from 'react'

const FLOATING_FILES = [
  {
    id: 'file-1',
    name: 'rag_index.bin',
    pos: 'top-[14%] left-[3.5%]',
    delay: '0s',
  },
  {
    id: 'file-2',
    name: 'pipeline.py',
    pos: 'top-[24%] right-[3.5%]',
    delay: '-4s',
  },
  {
    id: 'file-3',
    name: 'vectors.db',
    pos: 'bottom-[20%] left-[4%]',
    delay: '-8s',
  },
  {
    id: 'file-4',
    name: 'schema.json',
    pos: 'bottom-[15%] right-[4%]',
    delay: '-11s',
  },
]

function DigitalFilePanel({ file, isDark }) {
  return (
    <div
      style={{ animationDelay: file.delay }}
      className={`animate-file-slow pointer-events-none absolute hidden w-36 xl:block ${file.pos}`}
    >
      <div
        className={`relative overflow-hidden rounded-xl border p-2.5 ${
          isDark
            ? 'border-[#1677FF]/25 bg-[#0A0C12]/45 opacity-[0.26]'
            : 'border-[#1677FF]/20 bg-white/40 opacity-35'
        }`}
        style={{
          clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 h-3 w-3 border-b border-l border-[#1677FF]/30 bg-[#1677FF]/10"
        />
        <div className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-[#1677FF]" />
          <span className="h-1 w-1 rounded-full bg-[#FF304F]/80" />
          <span className="ml-1 truncate font-mono text-[8px] tracking-wider text-[#60A5FA]/80">
            {file.name}
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-[1.5px] w-4/5 rounded-full bg-gradient-to-r from-[#1677FF]/55 to-[#FF304F]/35" />
          <div className="h-[1.5px] w-3/5 rounded-full bg-[#1677FF]/30" />
        </div>
      </div>
    </div>
  )
}

export default function NeuralBackground({ theme }) {
  const isDark = theme === 'dark'

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle Masked Architectural Grid */}
      <div
        className="cyber-grid-bg absolute inset-0 opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 42%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 50% 42%, black 25%, transparent 100%)',
        }}
      />

      {/* Quiet Blended Blue-to-Crimson Atmospheric Gradient Washes */}
      <div
        className="animate-orb-breathe absolute -top-40 left-[12%] h-[380px] w-[380px] rounded-full blur-[140px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(22,119,255,0.11) 0%, rgba(255,48,79,0.05) 60%, transparent 80%)'
            : 'radial-gradient(circle, rgba(22,119,255,0.07) 0%, rgba(255,48,79,0.03) 60%, transparent 80%)',
        }}
      />
      <div
        style={{
          animationDelay: '-6s',
          background: isDark
            ? 'radial-gradient(circle, rgba(22,119,255,0.09) 0%, rgba(255,48,79,0.06) 62%, transparent 82%)'
            : 'radial-gradient(circle, rgba(22,119,255,0.06) 0%, rgba(255,48,79,0.03) 62%, transparent 82%)',
        }}
        className="animate-orb-breathe absolute right-[6%] bottom-[-140px] h-[380px] w-[380px] rounded-full blur-[145px]"
      />

      {/* Minimal Smooth Blue Light Trails */}
      <div
        style={{ animationDelay: '-3s', animationDuration: '18s' }}
        className="animate-trail-x absolute top-[26%] left-0 h-[1px] w-44 rounded-full bg-gradient-to-r from-transparent via-[#FF304F]/35 to-[#1677FF]/80"
      />
      <div
        style={{ animationDelay: '-11s', animationDuration: '22s' }}
        className="animate-trail-x absolute top-[68%] left-0 h-[1px] w-52 rounded-full bg-gradient-to-r from-transparent via-[#FF304F]/30 to-[#1677FF]/75"
      />

      {/* Subtle Edge-Tucked Floating Digital File Shapes on Wide Desktop */}
      {FLOATING_FILES.map((file) => (
        <DigitalFilePanel key={file.id} file={file} isDark={isDark} />
      ))}
    </div>
  )
}
