import type { Config } from 'tailwindcss'
import containerQueries from '@tailwindcss/container-queries'

/** Tokens aligned with Framer “Home — V2 Draft” (Portfolio V2 project). */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/constants/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#030303',
        ink: '#141414',
        hero: '#030303',
        surface: '#0e0e0e',
        'surface-card': '#141414',
        paper: '#F4F0E8',
        experience: '#EDE8DE',
        education: 'rgb(235 228 212 / 0.85)',
        chrome: '#F5F5F0',
        lime: '#D4F58A',
        'nav-hover': '#3D5A00',
        butter: '#FBE68A',
        lilac: '#D8DBFF',
        peach: '#FFCB9A',
        card: '#141414',
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Geist', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'Geist Mono', 'ui-monospace', 'monospace'],
        display: ['var(--font-tanker)', 'Tanker', 'var(--font-geist-sans)', 'sans-serif'],
        heading: ['var(--font-tanker)', 'Tanker', 'var(--font-geist-sans)', 'sans-serif'],
      },
      maxWidth: {
        content: '80rem', // 1280px — Portfolio Shell nav cap in Framer
      },
      boxShadow: {
        soft: '0 24px 48px rgb(20 20 20 / 0.06)',
        card: '0 1px 0 rgb(20 20 20 / 0.06)',
        brutal: '5px 5px 0 0 #141414',
        'brutal-sm': '3px 3px 0 0 #141414',
        'brutal-lg': '8px 8px 0 0 #141414',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'chrome-drift': 'chrome-drift 18s ease-in-out infinite alternate',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'chrome-drift': {
          '0%': { filter: 'hue-rotate(0deg) brightness(1)' },
          '100%': { filter: 'hue-rotate(18deg) brightness(1.08)' },
        },
      },
    },
  },
  plugins: [containerQueries],
}

export default config