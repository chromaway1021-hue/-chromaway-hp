/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'green-main': '#2E7D5B',
        'green-light': '#4CAF7A',
        'green-pale': '#E8F5EE',
        'bg-base': '#F7F8F8',
        'ink': '#222222',
        'sub': '#777777',
        'cta': '#FFB400',
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'sans-serif'],
        num: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

