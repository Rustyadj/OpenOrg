import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        avai: {
          bg: '#090A0B',
          surface: '#0D0E10',
          card: '#111214',
          accent: '#3a9e74',
          border: 'rgba(255,255,255,0.055)',
          text: '#E8E9EB',
          muted: '#5e6369',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
