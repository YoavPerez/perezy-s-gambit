/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        brand: ['Poppins', 'Inter Variable', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: { 900: '#0f1117', 800: '#161a23', 700: '#1e2330', 600: '#2a3142', 500: '#3a4358' },
        lotus: { 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899', 600: '#db2777' },
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(.8)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        shake: { '0%,100%': { transform: 'translateX(0)' }, '25%': { transform: 'translateX(-6px)' }, '75%': { transform: 'translateX(6px)' } },
        rise: { '0%': { transform: 'translateY(8px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: { pop: 'pop .25s ease-out', shake: 'shake .3s ease-in-out', rise: 'rise .35s ease-out' },
    },
  },
  plugins: [],
};
