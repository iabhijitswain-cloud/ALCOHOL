/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          dark: '#1a1a1a', // Dark charcoal/almost black
          wood: '#2c221e', // Very dark warm brown
          burgundy: '#5c1e2b', // Wine red
          gold: '#c29b61', // Warm gold
          cream: '#f9f6f0', // Cream
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
