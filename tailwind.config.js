/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brasa: '#D9481C',
        'brasa-escura': '#B43812',
        creme: '#FAF6EE',
        'creme-card': '#FFFDF9',
        carvao: '#1E1B18',
        ambar: '#F59E0B',
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
