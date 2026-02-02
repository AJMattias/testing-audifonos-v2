import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      montserrat: ['var(--font-montserrat)', 'sans-serif'],
    },
    extend: {
      colors: {
        // Colores principales
        'primary': '#89C445',
        'secondary': '#49AAA4',
        'hover-fonts': '#43A7AD',
        'primary-dark': '#115e59',
        'primary-hover': '#65a30d',

        // Fondos
        'brand-dark': '#0C3D4B',
        'light-bg': '#F8FAFA',
        'first-section-bg': '#0E404D',

      },
    },
  },
  plugins: [],
};
export default config;