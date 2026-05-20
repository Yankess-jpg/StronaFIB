/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        slateDeep: '#0f172a',
        graphite: '#111827',
        steel: '#58A4B0',
        neon: '#67e8f9',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(103,232,249,0.18), 0 0 22px rgba(103,232,249,0.2)',
      },
    },
  },
  plugins: [],
}
