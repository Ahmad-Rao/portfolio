import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#171513',
        charcoal: '#211C18',
        sand: '#403022',
        crimson: '#762A2B',
        'desert-red': '#A84439',
        'desert-gold': '#C18C48',
        'sage-gold': '#D7A84C',
        ivory: '#D8CDB7',
        energy: '#F0B85A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
        'drift-y': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 55s linear infinite',
        'spin-slower': 'spin-slow 80s linear infinite reverse',
        'pulse-soft': 'pulse-soft 7s ease-in-out infinite',
        'drift-y': 'drift-y 6s ease-in-out infinite',
        'fade-in': 'fade-in 1.2s ease-out both',
      },
    },
  },
  plugins: [],
}

export default config
