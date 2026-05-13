/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      colors: {
        void: "#050711",
        ink: "#080b18",
        cyanx: "#00e5ff",
        bluex: "#2577ff",
        violetx: "#8f4bff",
        pinkx: "#ff2fb3",
        mintx: "#52ffca",
        amberx: "#ffd166",
      },
      boxShadow: {
        neon: "0 0 30px rgba(0, 229, 255, 0.28), 0 0 80px rgba(143, 75, 255, 0.18)",
        pink: "0 0 34px rgba(255, 47, 179, 0.24)",
        card: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "neon-line": "linear-gradient(90deg, #00e5ff, #8f4bff, #ff2fb3)",
      },
    },
  },
  plugins: [],
};
