const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: "media",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Noto Sans Tamil", "sans-serif"],
        display: ["Inter", "Noto Sans Tamil", "sans-serif"],
      },
      colors: {
        paper: v("paper"),
        card: v("card"),
        ink: v("ink"),
        muted: v("muted"),
        line: v("line"),
        accent: v("accent"),
        leaf: { 950: "#0b2616", 900: "#0f3320", 800: "#174a2c", 600: "#2e7d46", 400: "#58b04a", 100: "#dcefd6" },
        manjal: { DEFAULT: "#f4b41a", dark: "#c98a00" },
        kumkum: "#b3261e",
      },
    },
  },
  plugins: [],
};
