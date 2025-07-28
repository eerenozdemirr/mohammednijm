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
        cream: "#f5f5dc",
        "black-custom": "#000000",
        "gray-custom": "#333333",
        soft: "#e8e8d0",
        softer: "#f0f0e0",
        "border-soft": "#d0d0c0",
      },
      fontFamily: {
        cardo: ["Cardo", "serif"],
        sans: ["Cardo", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
