/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#f8f7ff',
          100: '#f0eeff',
          200: '#e6e1ff',
          300: '#d4ccff',
          400: '#b8a9ff',
          500: '#9b7cff',
          600: '#8b5cf6',
          700: '#7c3aed',
          800: '#6d28d9',
          900: '#5b21b6',
        },
        moonstone: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        roseQuartz: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        peach: {
          50: '#fef7f0',
          100: '#fdecd8',
          200: '#fbd5b0',
          300: '#f8b87d',
          400: '#f5934a',
          500: '#f26b1d',
          600: '#e35412',
          700: '#bc4210',
          800: '#953514',
          900: '#782e14',
        },
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7d0c7',
          300: '#a3b1a3',
          400: '#7a8f7a',
          500: '#5f735f',
          600: '#4a5b4a',
          700: '#3d493d',
          800: '#333c33',
          900: '#2c322c',
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'cormorant': ['Cormorant Garamond', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'satoshi': ['Satoshi', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
        'handwriting': ['Dancing Script', 'cursive'],
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'ripple': 'ripple 1s ease-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'morph': 'morph 8s ease-in-out infinite',
        'aurora': 'aurora 10s ease-in-out infinite',
        'petals': 'petals 6s ease-in-out infinite',
        'fireflies': 'fireflies 4s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
        aurora: {
          '0%, 100%': { 
            background: 'linear-gradient(45deg, #f8f7ff, #e0f2fe, #fdf2f8, #f0f9ff)',
            backgroundSize: '400% 400%',
            backgroundPosition: '0% 50%'
          },
          '50%': { 
            backgroundPosition: '100% 50%'
          },
        },
        petals: {
          '0%, 100%': { transform: 'rotate(0deg) translateX(0) rotate(0deg)' },
          '50%': { transform: 'rotate(180deg) translateX(20px) rotate(-180deg)' },
        },
        fireflies: {
          '0%, 100%': { opacity: '0.3', transform: 'translateY(0) scale(1)' },
          '50%': { opacity: '1', transform: 'translateY(-10px) scale(1.1)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(139, 92, 246, 0.1)',
        'gentle': '0 8px 32px rgba(139, 92, 246, 0.15)',
        'premium': '0 20px 60px rgba(139, 92, 246, 0.2)',
        'aurora': '0 0 40px rgba(139, 92, 246, 0.3)',
        'glass': '0 8px 32px rgba(255, 255, 255, 0.1)',
        'inner-glow': 'inset 0 0 20px rgba(139, 92, 246, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'aurora-gradient': 'linear-gradient(45deg, #f8f7ff, #e0f2fe, #fdf2f8, #f0f9ff)',
        'healing-gradient': 'linear-gradient(135deg, #f8f7ff 0%, #e0f2fe 25%, #fdf2f8 50%, #f0f9ff 75%, #f8f7ff 100%)',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
} 