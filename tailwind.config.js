/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        amber: {
          400: '#FBBF24',
          500: '#F59E0B', // Teinte Or RAF'YAM Signature
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'], // Utilisé pour les titres majeurs
        sans: ['Inter', 'Helvetica', 'sans-serif'],    // Lisibilité optimale pour le e-commerce de précision
      },
    },
  },
  plugins: [],
}
