/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f3f6fb',
          100: '#e3ebf6',
          200: '#c4d3e8',
          300: '#9bb4d4',
          400: '#6f8fbd',
          500: '#4d6fa3',
          600: '#3a5686',
          700: '#2d4570',
          800: '#17375e', // primary deep navy
          900: '#102a47',
          950: '#0a1c31',
        },
        sky: {
          50: '#f0f7fb',
          100: '#dbeaf3',
          200: '#b8d5e8',
          300: '#8fbcda',
          400: '#5e9bc9',
          500: '#3d80b8',
        },
        gold: {
          50: '#fbf7ed',
          100: '#f5ecd0',
          200: '#ead7a1',
          300: '#dcbd6e',
          400: '#cda44b',
          500: '#b88a35',
          600: '#99702a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px -4px rgba(23, 55, 94, 0.12)',
        card: '0 1px 3px rgba(23, 55, 94, 0.06), 0 8px 24px -12px rgba(23, 55, 94, 0.12)',
        lift: '0 12px 32px -16px rgba(23, 55, 94, 0.28)',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'slide-up': { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'ripple': { '0%': { transform: 'scale(0)', opacity: '0.5' }, '100%': { transform: 'scale(4)', opacity: '0' } },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out both',
        'slide-up': 'slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        ripple: 'ripple 0.6s ease-out',
      },
    },
  },
  plugins: [],
};
