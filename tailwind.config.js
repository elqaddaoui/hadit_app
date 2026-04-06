/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf6',
          100: '#dcfce9',
          200: '#bbf7d4',
          300: '#86efb0',
          400: '#4ade83',
          500: '#22c55e',
          600: '#16a34a',
          700: '#0d6b3a',
          800: '#0a5c30',
          900: '#064e26',
          950: '#022c16',
        },
        gold: {
          50: '#fdfaef',
          100: '#faf0cc',
          200: '#f5e194',
          300: '#eed05c',
          400: '#e8c036',
          500: '#dba61e',
          600: '#c28216',
          700: '#a15e15',
          800: '#854a18',
          900: '#6e3d17',
          950: '#3f1f09',
        },
        surface: {
          50: '#faf9f7',
          100: '#f5f3ef',
          200: '#e8e4dc',
          300: '#d7d0c4',
          400: '#c2b8a7',
          500: '#afa290',
          600: '#9e8f7c',
          700: '#847668',
          800: '#6c6158',
          900: '#59514a',
          950: '#2f2a25',
        },
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        naskh: ['Noto Naskh Arabic', 'Amiri', 'serif'],
        sans: ['IBM Plex Sans Arabic', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hadith: ['1.25rem', { lineHeight: '2.2', fontWeight: '400' }],
        'hadith-lg': ['1.4rem', { lineHeight: '2.4', fontWeight: '400' }],
        'hadith-xl': ['1.6rem', { lineHeight: '2.5', fontWeight: '400' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-right': 'slideRight 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
