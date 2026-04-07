/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink:    "#0A0A0F",
        ink2:   "#12121A",
        ink3:   "#1A1A24",
        line:   "#2A2A38",
        text:   "#E8E8F0",
        muted:  "#8A8A98",
        accent: "#00E5A0",
        accent2:"#5B8DEF",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        sans:    ["'Inter'", "system-ui", "sans-serif"],
        jp:      ["'Noto Sans JP'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
