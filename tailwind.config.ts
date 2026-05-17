import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08080A',
          900: '#0E0E11',
          800: '#16161B',
          700: '#1F1F26',
          600: '#2A2A33',
          500: '#3A3A45',
          400: '#5C5C68',
          300: '#8A8A95',
          200: '#B8B8C0',
          100: '#E5E5E8',
          50: '#F5F5F7',
        },
        ember: {
          50: '#FFF4ED',
          100: '#FFE5D1',
          200: '#FFC5A0',
          300: '#FF9D63',
          400: '#FF7733',
          500: '#FF4D2E',
          600: '#E63415',
          700: '#BF2410',
          800: '#8C1B0C',
          900: '#5E1308',
        },
        spark: {
          400: '#FFB347',
          500: '#FF9100',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'forge-gradient':
          'linear-gradient(135deg, #FF4D2E 0%, #FF9100 50%, #FFB347 100%)',
        'forge-radial':
          'radial-gradient(circle at 30% 20%, rgba(255,77,46,0.25) 0%, transparent 55%)',
        'grid-pattern':
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'spark-float': 'spark-float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'spark-float': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-30px) translateX(10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
