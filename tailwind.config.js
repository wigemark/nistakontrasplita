/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          warm: '#F5F0EB',
          light: '#EDE8E1',
          mid: '#D4CCC3',
        },
        adriatic: {
          50: '#EEF7FB',
          100: '#D5EDF6',
          200: '#A8DAED',
          300: '#6BBFDF',
          400: '#3BA3CC',
          500: '#1E87B5',
          600: '#176C94',
          700: '#155778',
          800: '#154864',
          900: '#163D55',
        },
        terra: {
          50: '#FDF8F3',
          100: '#F9EDE0',
          200: '#F2D8BC',
          300: '#E8BC8E',
          400: '#DD9A5E',
          500: '#D4813E',
          600: '#C66B33',
          700: '#A5532C',
          800: '#854429',
          900: '#6C3924',
        },
        ink: {
          900: '#1A1A2E',
          800: '#2D2D44',
          700: '#3F3F5A',
          600: '#5A5A75',
          500: '#7A7A95',
          400: '#9A9AB0',
          300: '#B5B5C8',
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
