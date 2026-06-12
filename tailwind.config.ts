import type { Config } from 'tailwindcss';

// Tailwind v4 — most theme tokens live in `globals.css` under `@theme inline`.
// This config keeps legacy class compatibility (older components using
// `bg-navy-900`, `text-amber-600`, etc.).
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        gold: {
          50: '#fbf7ef',
          100: '#f5ead0',
          300: '#e3c785',
          500: '#c9a14a',
          600: '#b08735',
          700: '#8c6826',
          DEFAULT: '#c9a14a',
        },
        accent: {
          50: '#eff5fa',
          100: '#d6e4f1',
          300: '#82a8cf',
          500: '#2c669c',
          600: '#1f4d7e',
          700: '#163964',
          DEFAULT: '#2c669c',
        },
        burgundy: '#7a1f25',
        cloud: '#f7f7f5',
        mist: '#efeeea',
        line: '#e4e2dc',
        // Legacy aliases
        navy: { 900: '#0f172a' },
        charcoal: '#1e293b',
        amber: {
          500: '#c9a14a',
          600: '#b08735',
          700: '#8c6826',
        },
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'sans-serif'],
        serif: ['var(--font-instrument-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
