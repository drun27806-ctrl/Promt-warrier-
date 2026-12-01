/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050914',
          900: '#070d1c',
          850: '#0a1224',
          800: '#0e172b',
          750: '#121d35',
          700: '#182440',
        },
        signal: {
          cyan: '#22d3ee',
          teal: '#2dd4bf',
          orange: '#fb923c',
          amber: '#fbbf24',
          red: '#f87171',
          green: '#4ade80',
          blue: '#60a5fa',
          violet: '#a78bfa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.10)',
        'glow-orange': '0 0 40px rgba(251, 146, 60, 0.12)',
        panel: '0 18px 55px -28px rgba(0, 0, 0, 0.9)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(rgba(148,163,184,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.045) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 15% 0%, rgba(34,211,238,0.10), transparent 35%), radial-gradient(circle at 85% 10%, rgba(251,146,60,0.06), transparent 30%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 4s linear infinite',
        'float': 'float 7s ease-in-out infinite',
        'dash': 'dash 1.5s linear infinite',
        'fade-up': 'fadeUp 0.45s ease-out both',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-10%)', opacity: '0' },
          '12%': { opacity: '0.85' },
          '88%': { opacity: '0.85' },
          '100%': { transform: 'translateY(110%)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        dash: {
          to: { strokeDashoffset: '-24' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
