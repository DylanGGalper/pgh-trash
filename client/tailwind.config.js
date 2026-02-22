/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pgh: {
          black: '#1a1a1a',
          gold: '#FFB81C',
          'gold-dark': '#e0a318',
          'gold-light': '#fff0c2',
        },
      },
    },
  },
  plugins: [],
};
