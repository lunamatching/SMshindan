import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        luna: {
          bg: '#f7f4f9',
          card: '#e8e0f0',
          gold: '#7040b8',
          rose: '#e8a5b4',
          text: '#201535',
          muted: '#5a4570',
          border: '#c8b8d8',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      backgroundImage: {
        'luna-gradient': 'linear-gradient(135deg, #f7f4f9 0%, #ede4f5 100%)',
        'gold-gradient': 'linear-gradient(135deg, #c9a84c 0%, #f5d98b 50%, #c9a84c 100%)',
        'type-l': 'linear-gradient(135deg, #ede4f5 0%, #ddd0e8 100%)',
        'type-f': 'linear-gradient(135deg, #e8e0f0 0%, #d8c8e8 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}

export default config
