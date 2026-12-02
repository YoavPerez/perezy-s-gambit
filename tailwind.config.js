import colors from 'tailwindcss/colors';

/** A theme colour from a CSS variable holding "R G B", keeping Tailwind's opacity modifiers working. */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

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
        // Surfaces, text greys, "white" overlays and light accent text come from CSS variables (src/index.css),
        // so the light theme can swap them. Dark-theme values are the original colours.
        ink: { 900: v('ink-900'), 800: v('ink-800'), 700: v('ink-700'), 600: v('ink-600'), 500: v('ink-500') },
        slate: { ...colors.slate, 100: v('slate-100'), 200: v('slate-200'), 300: v('slate-300'), 400: v('slate-400'), 500: v('slate-500'), 600: v('slate-600') },
        white: v('white'),
        lotus: { 300: v('lotus-300'), 400: v('lotus-400'), 500: '#ec4899', 600: '#db2777' },
        emerald: { ...colors.emerald, 300: v('emerald-300'), 400: v('emerald-400') },
        amber: { ...colors.amber, 300: v('amber-300'), 400: v('amber-400') },
        rose: { ...colors.rose, 300: v('rose-300'), 400: v('rose-400') },
        sky: { ...colors.sky, 300: v('sky-300'), 400: v('sky-400') },
        orange: { ...colors.orange, 300: v('orange-300'), 400: v('orange-400') },
        // Chess colours (eval bar, player badges) stay the same in both themes.
        chess: { white: '#f1f5f9', black: '#0f1117' },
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
