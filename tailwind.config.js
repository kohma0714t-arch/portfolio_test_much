/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: '#0B0B1A',
        panel: '#16162B',
        panel2: '#222247',
        cream: '#F4F1DE',
        coin: '#FFD93B',
        cyan: '#3DE8FF',
        pink: '#FF4D8D',
        lime: '#5CFF7A',
        muted: '#9A9AC4',
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'system-ui', 'sans-serif'],
        px: ['"Press Start 2P"', 'DotGothic16', 'monospace'],
        dot: ['DotGothic16', 'Noto Sans JP', 'monospace'],
      },
    },
  },
  plugins: [],
}
