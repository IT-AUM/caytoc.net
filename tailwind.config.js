/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        coffee: {
          700: "#3f2417",
          600: "#5a3422",
          500: "#74432b",
        },
        sand: {
          50: "#faf6f1",
          100: "#f2e8de",
          200: "#e6d5c3",
          700: "#3a2a20",
        },
        caramel: {
          300: "#efc996",
          500: "#d9a066",
          600: "#c4874f",
        },
        sage: {
          100: "#e8f0ed",
          500: "#3d6f60",
          600: "#2f5d50",
        },
        success: { 600: "#2e7d32" },
        warning: { 600: "#b26a00" },
        danger: { 600: "#b3261e" },
      },
      backgroundImage: {
        "grad-coffee": "linear-gradient(135deg, #3f2417, #74432b)",
        "grad-caramel": "linear-gradient(135deg, #d9a066, #c4874f)",
        "grad-cta": "linear-gradient(135deg, #3f2417, #d9a066)",
      },
    },
  },
  plugins: [],
};
