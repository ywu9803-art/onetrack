import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f1e8",
        ink: "#1f1d1a",
        muted: "#756f66",
        line: "#e2d7c8",
        card: "#fffaf2",
        moss: "#5f6f52",
        clay: "#b66c4f",
        gold: "#c6953d",
        sky: "#557f95"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(48, 37, 24, 0.08)",
      }
    },
  },
  plugins: [],
};

export default config;
