/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: '#07080B',
        light: '#F4F5F7',
        accent: '#F5B800',
        accentDark: '#F5B800',
        gray: '#96A0B5',
        studio: {
          bg: '#07080B',
          panel: '#0E1016',
          elevated: '#151822',
          line: 'rgba(255,255,255,0.09)',
          muted: '#96A0B5',
          amber: '#F5B800',
          live: '#E53935',
          cyan: '#2EE6FF',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        in: ['var(--font-in)', 'sans-serif'],
        mr: ['var(--font-in)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        roll: 'roll 24s linear infinite',
        'ken-burns': 'kenBurns 20s ease-in-out infinite alternate',
        'pulse-live': 'pulseLive 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        roll: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.07)' },
        },
        pulseLive: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.85)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      screens: {
        sxl: '1180px',
        xs: '480px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
