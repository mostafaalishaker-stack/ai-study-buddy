/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        primary: { DEFAULT: '#6366f1', hover: '#4f46e5' },
        accent: '#06b6d4',
        surface: '#131c31',
        card: '#1a2332',
        border: '#1e293b',
      },
    },
  },
  plugins: [],
};
