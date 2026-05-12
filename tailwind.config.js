/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: '#f8e8ec',
        petal: '#f2d0da',
        mauve: '#c8375a',
        dusty: '#d4818f',
        cream: '#fdf6f0',
        gold: '#c9a84c',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
    },
  },
  plugins: [],
}
