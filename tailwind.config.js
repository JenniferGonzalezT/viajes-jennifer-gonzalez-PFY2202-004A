/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'color-primario': '#0ea5e9',
        'color-secundario': '#fb7185',
        'color-claro': '#f0f9ff',
        'color-oscuro': '#0f172a',
      },
    },
  },
  plugins: [],
}
