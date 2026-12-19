/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: '#FBF7EF',
        surface: '#FFFFFF',
        ink: '#17161B',
        muted: '#5E5A64',
        cobalt: '#2455FF',
        tangerine: '#FF6B2C',
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        craft: '3px 3px 0 0 #17161B',
        'craft-lg': '5px 5px 0 0 #17161B',
      },
    },
  },
  plugins: [],
}
