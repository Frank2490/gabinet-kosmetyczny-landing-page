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
        gold: {
          light: '#F5E6C8',
          DEFAULT: '#C9A84C',
          dark: '#8B6914',
        },
        bordo: {
          light: '#8B2E4A',
          DEFAULT: '#6B1D35',
          dark: '#4A0E22',
        },
        cream: {
          DEFAULT: '#FAF7F2',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
