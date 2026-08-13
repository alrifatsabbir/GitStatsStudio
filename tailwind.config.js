/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: 'rgba(18, 24, 43, 0.7)',
          deep: 'rgba(4, 7, 15, 0.9)',
        },
        accent: {
          cyan: '#38bdf8',
          purple: '#818cf8',
          pink: '#f472b6',
          emerald: '#34d399',
        },
      },
      borderRadius: {
        lg: '18px',
        md: '12px',
      },
      maxWidth: {
        studio: '1240px',
      },
    },
  },
  plugins: [],
};
