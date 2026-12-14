/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pendo: {
          50: '#fff5f5',
          100: '#ffe3e3',
          500: '#e11d48',
          600: '#be123c',
          900: '#881337',
        },
      },
    },
  },
  plugins: [],
};
