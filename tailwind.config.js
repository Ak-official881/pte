/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      colors: {
        metallic: {
          900: '#0F151F',
          800: '#17202E',
          700: '#233042',
          600: '#34455C',
          500: '#4D627D',
          400: '#6A81A0',
          300: '#8DA2BE',
          200: '#B6C6D8',
          100: '#DFE8F1',
        },
        primary: {
          DEFAULT: '#3B82F6',
          dark: '#1E3A8A',
        },
      },
      backgroundImage: {
        'gradient-metallic': 'linear-gradient(135deg, #0F151F 0%, #17202E 100%)',
        'gradient-steel': 'linear-gradient(to right, #1e293b, #0f172a, #020617)',
      }
    },
  },
  plugins: [],
}
