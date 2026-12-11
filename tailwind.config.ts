import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#090b10",
        panel: "#11151e",
        line: "#252b38",
        muted: "#9aa4b5",
        accent: "#8b9cff",
      },
    },
  },
  plugins: [],
};

export default config;
