/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        lumina: {
          50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd',
          400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7',
          700: '#0369a1', 800: '#075985', 900: '#0c4a6e',
          navy: '#0f172a',  // السايد بار
          navyHover: '#1e293b'
        },
        surface: {
          light: '#f8fafc',
          dark: '#0f172a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Tajawal', 'Cairo', 'sans-serif'],
      }
    },
  },
  plugins: [],
}