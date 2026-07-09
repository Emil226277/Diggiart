import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Naviqasiya mavisi — əsas marka rəngi (loqo, CTA, aksentlər)
        brand: {
          50: "#eef0fa",
          100: "#dde1f5",
          200: "#b9c2e8",
          300: "#94a0d6",
          400: "#6672b8",
          500: "#414d96",
          600: "#28317d",
          700: "#1f2766",
          800: "#181f52",
          900: "#141a42",
        },
        // Çəhrayı-lavanda aksent — ikinci dərəcəli vurğu, gradientlər, badge-lər
        blush: {
          50: "#fdf4f2",
          100: "#fbe6e2",
          200: "#f6cbc7",
          300: "#eea8a8",
          400: "#e2828a",
          500: "#cf5f70",
          600: "#b1445c",
        },
        cream: "#f7eee6",
        ink: "#211f33",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        script: ["'Great Vibes'", "cursive"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(160deg, #b9c2e8 0%, #f6cbc7 55%, #f7eee6 100%)",
        "brand-gradient-dark": "linear-gradient(160deg, #1f2766 0%, #28317d 55%, #b1445c 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
