import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#05040B',
          card: '#0D0C1D',
          cardHover: '#131229',
          purple: '#8B5CF6',
          purpleDark: '#6D28D9',
          purpleLight: '#C4B5FD',
          glow: 'rgba(139, 92, 246, 0.25)',
          border: 'rgba(255, 255, 255, 0.08)',
          borderPurple: 'rgba(139, 92, 246, 0.3)',
          textMuted: '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'purple-gradient': 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)',
        'purple-glow': 'radial-gradient(circle at center, rgba(124, 58, 237, 0.35) 0%, transparent 70%)',
        'glass-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(139, 92, 246, 0.3)',
        'glow-lg': '0 0 35px rgba(124, 58, 237, 0.4)',
        'card-hover': '0 10px 30px -10px rgba(139, 92, 246, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config
