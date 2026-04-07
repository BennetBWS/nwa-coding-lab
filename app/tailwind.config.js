/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg:     "#FBFBFD",
        bg2:    "#F5F5F7",
        text:   "#1D1D1F",
        muted:  "#86868B",
        line:   "#D2D2D7",
        accent: "#0071E3",
        "accent-hover": "#0077ED",
      },
      fontFamily: {
        display: ["'Inter Tight'", "-apple-system", "'SF Pro Display'", "system-ui", "sans-serif"],
        sans:    ["'Inter Tight'", "-apple-system", "'SF Pro Display'", "system-ui", "sans-serif"],
        jp:      ["'Hiragino Kaku Gothic ProN'", "'Noto Sans JP'", "sans-serif"],
      },
      letterSpacing: {
        "tight-apple": "-0.02em",
        "tighter-apple": "-0.04em",
      },
    },
  },
  plugins: [],
};
