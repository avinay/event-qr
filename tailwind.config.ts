import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366f1", // Indigo 500
          foreground: "#ffffff",
        },
        background: "#0f172a", // Slate 900
        surface: "#1e293b", // Slate 800
        text: "#f8fafc", // Slate 50
        muted: "#94a3b8", // Slate 400
        accent: "#8b5cf6", // Violet 500
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(to bottom right, #0f172a, #1e1b4b)",
      },
    },
  },
  plugins: [],
};
export default config;

