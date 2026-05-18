/** @type {import('tailwindcss').Config} */

export default {
  //darkMode: 'class',

  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
      },

      borderRadius: {
        card: 'var(--radius-card)',
      },

      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
    },
  },

  plugins: [],
};
