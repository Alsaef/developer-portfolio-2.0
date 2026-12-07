/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#C770F0',
          solid: '#8b2fc9',
          dark: '#7c25b8',
        },
      },
    },
  },
  plugins: [],
};

export default config;
