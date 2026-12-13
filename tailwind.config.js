/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './index.tsx', './industries.ts', './components/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        background: '#F0FDFA',
        surface: '#FFFFFF',
        brand: '#10B981',
        accent: '#1E1B4B',
        primary: '#064E3B',
        slateText: '#334155',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
