/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1A1D", // Deep Charcoal instead of pure black
        secondary: "#4A4A4D", // Soft Gray for text
        accent: "#C5A059", // A more muted, elegant Champagne/Gold
        accentHover: "#A88544",
        background: "#FAFAFA", // Off-white for a cleaner look
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 12s ease-out forwards",
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
};