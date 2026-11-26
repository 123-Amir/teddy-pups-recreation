/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cocoa: { DEFAULT: '#2a170e', soft: '#5a3a28' },
        toffee: { DEFAULT: '#c2622b', ink: '#8e3f15', deep: '#a24a1a' },
        honey: { DEFAULT: '#f2be6b', soft: '#fbe3b4' },
        blush: '#f9cdbf',
        sky: { DEFAULT: '#bfddf5', deep: '#2f6e9e' },
        milk: '#fffdf8',
        cream: '#fff1d8',
        night: { top: '#2f1a10', bottom: '#24130b' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        plush: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        scrawl: ['"Shantell Moon"', '"Shantell"', '"Comic Sans MS"', 'cursive'],
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      maxWidth: {
        gutter: 'clamp(1rem, 4vw, 3.5rem)',
      },
    },
  },
  plugins: [],
};
