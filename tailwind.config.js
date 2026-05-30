/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#151312",
        panel: "#201f1e",
        muted: "#a5a0a0",
        dim: "#2d2b2b",
        orange: "#ee7445",
        lime: "#c9ff4a",
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 80px rgba(0,0,0,0.32)",
      },
    },
  },
  plugins: [],
};
