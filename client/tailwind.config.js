export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0f172a", 600: "#1e293b" },
        accent: { DEFAULT: "#7c3aed", 700: "#6d28d9" },
        accent2: { DEFAULT: "#06b6d4", 700: "#0891b2" },
        accent3: { DEFAULT: "#f59e0b", 700: "#d97706" },
      },
      gradientColorStops: {
        brandFrom: "#7c3aed",
        brandVia: "#06b6d4",
        brandTo: "#f59e0b",
      },
    },
  },
  plugins: [],
};
