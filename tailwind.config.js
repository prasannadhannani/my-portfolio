/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#A855F7",
        textDark: "#1E1E1E",
        background: "#0A0A0A",
        cardBackground: "#1C1C1C",
      },
    },
  },
  plugins: [],
}
