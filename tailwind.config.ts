import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './data/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#0D1110',
        elevated: '#111715',
        text: '#FFFFFF',
        secondary: '#A7AEAB',
        muted: '#6F7975',
        border: 'rgba(255,255,255,0.10)',
        emerald: {
          50: '#E8FFF7',
          100: '#D7FFF1',
          300: '#7AE8C4',
          500: '#00C58E',
          600: '#00B17F',
          700: '#006F51',
          800: '#073C2E',
          900: '#031B15',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,197,142,0.4), 0 12px 35px rgba(0,197,142,0.15)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-geist)', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.08em',
      },
      maxWidth: {
        '8xl': '1360px',
      },
    },
  },
  plugins: [],
};

export default config;
