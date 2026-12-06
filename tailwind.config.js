/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2D73D5',
          dark: '#1D56A8',
          teal: '#63A5EC',
          navy: '#121D30',
          ink: '#1C2738',
          muted: '#68778C',
          mist: '#F4F7FC',
          50: '#EEF5FF',
          100: '#DDEBFC',
          200: '#C4DBF7',
          300: '#9CC3F0',
          400: '#70A5E7',
          500: '#4A8BDE',
          600: '#2D73D5',
          700: '#1D56A8',
          800: '#194985',
          900: '#173D6D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 33, 53, 0.04), 0 10px 28px -14px rgba(20, 33, 53, 0.16)',
        lift: '0 4px 8px rgba(20, 33, 53, 0.06), 0 22px 50px -20px rgba(45, 115, 213, 0.28)',
        glow: '0 0 0 4px rgba(45, 115, 213, 0.18)',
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