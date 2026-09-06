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
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        stone: {
          50: '#faf9f7',
          100: '#f5f4f2',
          200: '#e8e6e1',
          300: '#d7d4cc',
          400: '#a8a49a',
          500: '#7a766c',
          600: '#5c584f',
          700: '#423f38',
          800: '#2a2824',
          900: '#171614',
        },
        obsidian: {
          DEFAULT: '#0a0a0a',
          card: '#151515',
          hover: '#1e1e1e',
          light: '#262626',
        },
        brand: {
          orange: '#ff6b00',
          orangeHover: '#e05e00',
          orangeLight: 'rgba(255, 107, 0, 0.08)',
          orangeBorder: 'rgba(255, 107, 0, 0.3)',
        },
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
        '4xl': '32px',
        pill: '9999px',
      },
      boxShadow: {
        'subtle-card': '0 6px 18px -6px rgba(15, 15, 15, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'elevated-card': '0 14px 30px -8px rgba(15, 15, 15, 0.12), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'obsidian-btn': '0 14px 32px -8px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
        'obsidian-glow': '0 24px 44px -10px rgba(255, 107, 0, 0.25), 0 18px 40px -10px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'frosted-nav': '0 6px 18px -6px rgba(15, 15, 15, 0.12), 0 1px 2px rgba(0, 0, 0, 0.04)',
      },
      maxWidth: {
        studio: '1380px',
      },
    },
  },
  plugins: [],
};
