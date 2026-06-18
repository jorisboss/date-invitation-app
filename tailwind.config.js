/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rose-soft': '#fdf1f5',
        'rose-light': '#fce7f3',
        'rose-accent': '#ec4899',
      },
      backgroundImage: {
        'gradient-romantic': 'linear-gradient(135deg, #fdf1f5 0%, #fce7f3 100%)',
        'gradient-hero': 'linear-gradient(135deg, #fdf1f5 0%, #fef3c7 50%, #fce7f3 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
