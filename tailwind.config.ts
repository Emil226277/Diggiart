import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf3f4",
          100: "#fbe6e8",
          200: "#f5c8ce",
          300: "#eda0aa",
          400: "#e0707f",
          500: "#c94a5c",
          600: "#a8354a",
          700: "#87293c",
          800: "#712537",
          900: "#602233",
        },
        cream: "#faf6f0",
        ink: "#2b2320",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
