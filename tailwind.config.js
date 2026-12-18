/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#030303',
        charcoal: '#0C0C10',
        electric: {
          blue: '#1677FF',
          red: '#FF304F',
        },
      },
      boxShadow: {
        'glow-blue': '0 10px 28px -12px rgba(22, 119, 255, 0.35)',
        'glow-red': '0 10px 28px -12px rgba(255, 48, 79, 0.32)',
        'glow-dual':
          '0 12px 30px -14px rgba(22, 119, 255, 0.3), 0 12px 32px -16px rgba(255, 48, 79, 0.22)',
        'edge-btn':
          '0 8px 22px -8px rgba(22, 119, 255, 0.42), 0 8px 24px -10px rgba(255, 48, 79, 0.28)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
