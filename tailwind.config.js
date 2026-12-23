/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          brand: '#133227',
          deep: '#0B241B',
          rich: '#1B4436',
          mid: '#265846',
          soft: '#E7EFEA',
        },
        gold: {
          brand: '#C0A573',
          light: '#D9C398',
          deep: '#9C7E4B',
          soft: '#F3EBD9',
        },
        ivory: {
          DEFAULT: '#F7F3ED',
          light: '#FBF9F5',
          dark: '#ECE5DA',
        },
        ink: '#17231F',
        stone: {
          muted: '#53625B',
          soft: '#7A8780',
          line: '#E3DBCD',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -28px rgba(19, 50, 39, 0.22)',
        floating: '0 18px 42px -12px rgba(11, 36, 27, 0.34)',
        soft: '0 10px 30px -15px rgba(19, 50, 39, 0.14)',
      },
      letterSpacing: {
        luxury: '0.2em',
      },
    },
  },
  plugins: [],
};
