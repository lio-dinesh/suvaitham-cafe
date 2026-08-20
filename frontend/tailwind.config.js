/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        espresso: {
          950: '#0B0908',
          900: '#12100E',
          850: '#171310',
          800: '#1A1512',
          700: '#241B16',
          600: '#34261F',
        },
        copper: {
          300: '#F0B18A',
          400: '#E28743',
          500: '#C86D3B',
          600: '#A04A1B',
        },
        saffron: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        cream: {
          50: '#FAF7F2',
          100: '#F4EBDD',
          200: '#EADBC6',
          300: '#D8C3A5',
        },
        cafe: {
          50: '#FAF7F2',
          100: '#F4EBDD',
          200: '#EADBC6',
          300: '#D8C3A5',
          400: '#CAA07E',
          500: '#B7815B',
          600: '#A36949',
          700: '#85513B',
          800: '#6D4233',
          900: '#43281C',
          950: '#0B0908',
        },
        surface: {
          dark: '#0B0908',
          card: '#14100E',
          elevated: '#1D1714',
          border: 'rgba(255, 255, 255, 0.08)',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'glow-copper': '0 0 30px -5px rgba(226, 135, 67, 0.3)',
        'glow-amber': '0 0 35px -5px rgba(245, 158, 11, 0.25)',
        'glass-card': '0 16px 36px -8px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'glass-elevated': '0 24px 48px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(226, 135, 67, 0.2)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to bottom, rgba(11, 9, 8, 0.65) 0%, rgba(11, 9, 8, 0.95) 100%)',
        'copper-gradient': 'linear-gradient(135deg, #F4EBDD 0%, #E28743 50%, #C86D3B 100%)',
      }
    },
  },
  plugins: [],
}
