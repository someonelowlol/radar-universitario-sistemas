/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f2fcf5',
          100: '#e1f7e9',
          200: '#c5eed4',
          300: '#98e0b6',
          400: '#64cc91',
          500: '#3eb271',
          600: '#2e905a',
          700: '#27734a',
          800: '#225b3d',
          900: '#1d4b34',
          950: '#102a1e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
