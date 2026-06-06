/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#C56B1A',
          light: '#FAEEDA',
          dark: '#993C1D',
        },
        sage: {
          DEFAULT: '#3B6D11',
          light: '#EAF3DE',
        },
        cream: {
          DEFAULT: '#FFFCF7',
          dark: '#FAF8F5',
        },
        gold: '#BA7517',
        text: {
          dark: '#1C1411',
          muted: '#78716C',
        },
        border: {
          default: '#E7E5E4',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
        ui: ['DM Sans', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '1400px',
      },
    },
  },
  plugins: [],
};
