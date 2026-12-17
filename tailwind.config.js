/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf3e8",
          100: "#fbe6d0",
          200: "#f6cda2",
          300: "#f2b573",
          400: "#ee9c44",
          500: "#e98316",
          600: "#bb6911",
          700: "#8c4f0d",
          800: "#5d3409",
          900: "#2f1a04",
          950: "#211203",
        },
      },
    },
  },
  plugins: [],
};
