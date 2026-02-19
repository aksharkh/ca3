/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Cormorant Garamond', 'Georgia', 'serif'],
        'sans': ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        'obsidian': '#0a0908',
        'charcoal': '#1a1916',
        'espresso': '#2d2520',
        'mahogany': '#4a3728',
        'amber': '#c8973c',
        'gold': '#d4af6e',
        'cream': '#f0ebe1',
        'ivory': '#faf8f3',
        'rust': '#c0522a',
        'sage': '#6b7c5e',
        'rose': '#c9716b',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'slide-up': 'slideUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-2%,-3%)' },
          '20%': { transform: 'translate(3%,1%)' },
          '30%': { transform: 'translate(-1%,4%)' },
          '40%': { transform: 'translate(2%,-2%)' },
          '50%': { transform: 'translate(-3%,2%)' },
          '60%': { transform: 'translate(1%,-4%)' },
          '70%': { transform: 'translate(-2%,3%)' },
          '80%': { transform: 'translate(3%,-1%)' },
          '90%': { transform: 'translate(-1%,2%)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(60px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
