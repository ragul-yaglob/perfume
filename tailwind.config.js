/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#080808',
        'brand-charcoal': '#151515',
        'brand-dark': '#0c0c0c',
        'brand-gold': '#D6B477',
        'brand-gold-light': '#E8CF9E',
        'brand-gold-dark': '#B59458',
        'brand-amber': '#A66A27',
        'brand-warm-white': '#F5F0E8',
        'brand-muted': '#99938A',
        'brand-surface': '#181818',
        'brand-border': 'rgba(214, 180, 119, 0.15)',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        playfair: ['"Playfair Display"', 'serif'],
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
