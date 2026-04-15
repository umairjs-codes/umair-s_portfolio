/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6D28D9",
        secondary: "#4C1D95",
        background: "#0F172A",
        neon: "#A855F7",
      },
    },
  },
  plugins: [],
}