/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/app.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hind Siliguri"', '"Noto Sans Bengali"', 'sans-serif'],
        display: ['"Noto Sans Bengali"', '"Hind Siliguri"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef7f2',
          100: '#d7ece0',
          200: '#b0d9c3',
          600: '#14824b',
          700: '#0F6B3D',
          800: '#0B5330',
          900: '#073B22',
        },
        navy: {
          50: '#eff4fb',
          100: '#dbe6f6',
          600: '#1d4ea3',
          700: '#133B7C',
          800: '#0E2D60',
          900: '#091E42',
        },
      },
    },
  },
  plugins: [],
};
