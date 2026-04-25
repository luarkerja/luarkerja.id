/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#1C1C1C',
        'brand-text': '#F5E8D8',
        'brand-text-muted': '#C2B5A5',
        'brand-panel': '#2A2A2A',
        'brand-panel-text': '#F5E8D8',
        'brand-panel-muted': '#888888',
      },
      fontFamily: {
        sans: ['General Sans', 'sans-serif'],
        serif: ['EB Garamond', 'serif'],
      }
    },
  },
  plugins: [],
}
