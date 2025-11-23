/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#f5f5f5',
          dark: '#1f1f23',
        },
        accent: {
          DEFAULT: '#2563eb',
          subtle: '#dbeafe',
        },
        note: {
          yellow: '#fef08a',
          orange: '#fdba74',
          pink: '#fbcfe8',
          green: '#bbf7d0',
          blue: '#bfdbfe',
          purple: '#ddd6fe',
          gray: '#e5e7eb',
        },
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 10px 40px rgba(15, 23, 42, 0.1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease forwards',
      },
    },
  },
  plugins: [],
}

