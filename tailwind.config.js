/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#008F68',
          dark: '#006B4F',
          teal: '#00A889',
          navy: '#12345B',
          ink: '#17212B',
          muted: '#667085',
          mist: '#F3FAF8',
          50: '#eefaf6',
          100: '#d8f3eb',
          200: '#b3e6d8',
          300: '#83d4bf',
          400: '#4dbba0',
          500: '#00a889',
          600: '#008f68',
          700: '#006b4f',
          800: '#0a5a44',
          900: '#0b3f32',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 33, 43, 0.04), 0 8px 24px -12px rgba(23, 33, 43, 0.12)',
        lift: '0 2px 4px rgba(23, 33, 43, 0.05), 0 16px 40px -16px rgba(0, 143, 104, 0.28)',
        glow: '0 0 0 4px rgba(0, 143, 104, 0.18)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(2%, -3%) scale(1.04)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        drift: 'drift 18s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};