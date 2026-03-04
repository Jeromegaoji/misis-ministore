/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#f9e4ec",
        rose: "#e8a0b8",
        "deep-rose": "#c4607f",
        silver: "#d8d8e0",
        pearl: "#f5f0f4",
        text: "#3a2535",
        "text-light": "#8a6070",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Jost", "sans-serif"],
      },
    },
  },
  plugins: [],
};
