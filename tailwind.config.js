/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        tactical: {
          900: '#0a0d12',
          800: '#0f1419',
          700: '#151b24',
          600: '#1a222e',
          500: '#232d3b',
          400: '#2d3a4d',
          300: '#3d4d63',
          200: '#5a6d85',
          100: '#8899ab',
        },
        navy: {
          950: '#070b10',
          900: '#0b1117',
          800: '#0e1620',
          700: '#121c28',
          600: '#172331',
          500: '#1c2a3a',
        },
        status: {
          safe: '#22c55e',
          'safe-glow': '#4ade80',
          warning: '#eab308',
          'warning-glow': '#facc15',
          critical: '#ef4444',
          'critical-glow': '#f87171',
          info: '#3b82f6',
          'info-glow': '#60a5fa',
        },
        accent: {
          cyan: '#06b6d4',
          'cyan-glow': '#22d3ee',
          emerald: '#10b981',
          'emerald-glow': '#34d399',
          amber: '#f59e0b',
          violet: '#8b5cf6',
        },
        panel: {
          dark: 'rgba(15, 20, 25, 0.95)',
          medium: 'rgba(21, 27, 36, 0.9)',
          light: 'rgba(35, 45, 59, 0.8)',
          border: 'rgba(61, 77, 99, 0.5)',
          'border-glow': 'rgba(6, 182, 212, 0.3)',
        }
      },
      fontFamily: {
        tactical: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(34, 197, 94, 0.3)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.3)',
        'glow-red': '0 0 20px rgba(239, 68, 68, 0.3)',
        'glow-amber': '0 0 20px rgba(245, 158, 11, 0.3)',
        'panel': '0 4px 30px rgba(0, 0, 0, 0.5)',
        'panel-hover': '0 8px 40px rgba(0, 0, 0, 0.6)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'tactical-gradient': 'linear-gradient(135deg, #0a0d12 0%, #0f1419 50%, #151b24 100%)',
        'panel-gradient': 'linear-gradient(180deg, rgba(21, 27, 36, 0.95) 0%, rgba(15, 20, 25, 0.98) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(35, 45, 59, 0.6) 0%, rgba(26, 34, 46, 0.8) 100%)',
        'hero-gradient': 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
        'radar-sweep': 'conic-gradient(from 0deg, transparent 0deg, rgba(34, 197, 94, 0.3) 30deg, transparent 60deg)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radar-sweep 4s linear infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'scan-line': 'scan-line 3s linear infinite',
        'marker-pulse': 'marker-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'radar-sweep': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px rgba(6, 182, 212, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'marker-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
