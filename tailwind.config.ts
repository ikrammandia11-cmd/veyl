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
        ink: {
          DEFAULT: "#111116",
          elevated: "#181820",
          surface: "#1E1E28",
          border: "#2B2B38",
        },
        parchment: {
          DEFAULT: "#E9E0D4",
          muted: "#B6AC9E",
          dim: "#82786B",
        },
        bronze: {
          DEFAULT: "#776452",
          light: "#9E8770",
          dark: "#4E4135",
        },
        plum: {
          DEFAULT: "#393044",
          light: "#514561",
          dark: "#241E2B",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "editorial-radial":
          "radial-gradient(circle at 50% 0%, rgba(57, 48, 68, 0.34), rgba(17, 17, 22, 0) 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
