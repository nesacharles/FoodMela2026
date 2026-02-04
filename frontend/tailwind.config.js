/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'facebook-blue': '#1877F2',
        'facebook-blue-dark': '#0A66C2',
        'facebook-blue-light': '#E7F3FF',
        'facebook-green': '#31A24C',
        'facebook-green-dark': '#1F8C3B',
        'facebook-light': '#F0F2F5',
      },
      fontFamily: {
        'sans': ['Segoe UI', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
