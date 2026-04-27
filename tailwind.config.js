/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      animation: {
        'drift1': 'drift1 22s ease-in-out infinite alternate',
        'drift2': 'drift2 18s ease-in-out infinite alternate',
        'drift3': 'drift3 26s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
