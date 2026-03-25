/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#5883EF',
        'dark-blue': '#221F8C',
        'primary-yellow': '#F7CC47',
        'text-dark': '#161F39',
        'bg-cream': '#FFFCDF',
        'bg-section': '#EFF3FF',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
