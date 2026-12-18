/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f8f2ed",
          100: "#f1e6da",
          200: "#e3ccb5",
          300: "#d5b390",
          400: "#c7996b",
          500: "#b98046",
          600: "#946638",
          700: "#6f4d2a",
          800: "#4a331c",
          900: "#251a0e",
          950: "#1a120a",
        },
      },
    },
  },
  plugins: [],
};
