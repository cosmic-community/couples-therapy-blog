/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c6cfc6',
          300: '#a2afa2',
          400: '#7d8d7d',
          500: '#627162',
          600: '#4d5a4d',
          700: '#404940',
          800: '#363c36',
          900: '#2f332f',
        },
        cream: {
          50: '#fdfcfa',
          100: '#f9f6f0',
          200: '#f3ede0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#363c36',
            h1: {
              color: '#2f332f',
            },
            h2: {
              color: '#2f332f',
            },
            h3: {
              color: '#2f332f',
            },
            strong: {
              color: '#2f332f',
            },
            a: {
              color: '#627162',
              '&:hover': {
                color: '#4d5a4d',
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
}