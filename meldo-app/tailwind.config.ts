import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: "#00E5A0",
        "electric-dim": "rgba(0,229,160,0.12)",
        meldo: {
          black: "#0A0A0A",
          surface: "#111111",
          mid: "#1A1A1A",
          border: "rgba(255,255,255,0.07)",
          muted: "#555555",
          text: "#CCCCCC",
          white: "#F5F2EC",
          red: "#FF3D57",
        },
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        instrument: ["Instrument Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
