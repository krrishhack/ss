const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          // A dark, modern color palette inspired by the reference image
          bg: '#111827', // slate-900
          'bg-secondary': '#1f2937', // slate-800
          card: '#374151', // slate-700
          'card-hover': '#4b5563', // slate-600
          border: '#4b5563', // slate-600
          text: '#e5e7eb', // gray-200
          'text-secondary': '#9ca3af', // gray-400
          primary: '#3b82f6', // blue-500
          'primary-hover': '#2563eb', // blue-600
        }
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        mono: ['Fira Code', ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
