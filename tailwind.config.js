/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/app.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hind Siliguri"', 'sans-serif'],
        serif: ['"Noto Serif Bengali"', 'serif'],
      },
      colors: {
        ink: '#14212B',
        teal: {
          DEFAULT: '#0E5A63',
          dark: '#0A454C',
        },
        soft: '#F2F6F6',
        border: '#DDE5E6',
        amber: '#D99A2B',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(20,33,43,.06)',
      },
      borderRadius: {
        card: '14px',
        btn: '10px',
      },
    },
  },
  plugins: [],
};
