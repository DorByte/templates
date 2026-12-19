/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html", "./**/*.js"],
  theme: {
    extend: {
      fontFamily: { sans: ["Poppins", "sans-serif"] },
      colors: {
        brand: { 50: "#eef2ff", 500: "#4f46e5", 600: "#4338ca", 900: "#1e1b4b" }
      }
    }
  },
  plugins: []
}
