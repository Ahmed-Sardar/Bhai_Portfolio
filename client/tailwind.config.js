/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14263D',
          deep: '#0E1C2E',
          soft: '#1D3554',
        },
        ivory: '#F7F6F2',
        charcoal: '#252A30',
        gold: {
          DEFAULT: '#B49A69',
          dark: '#8A7349',
          soft: '#D6C5A3',
        },
        mist: '#E9E8E3',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1320px',
      },
      letterSpacing: {
        label: '0.22em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
