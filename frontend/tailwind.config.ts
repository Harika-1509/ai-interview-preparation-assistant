import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
        base: {
          50: '#F5F6FA',
          100: '#E7E9F3',
          900: '#0B0D14',
          950: '#07080D',
        },
        surface: {
          DEFAULT: '#12141C',
          raised: '#171A24',
          border: '#242836',
        },
        brand: {
          50: '#EEF0FF',
          100: '#E0E4FF',
          300: '#B4BCFF',
          500: '#6C63FF',
          600: '#5B4FF5',
          700: '#4B3FE0',
          900: '#2B237A',
        },
        accent: {
          teal: '#2DD4BF',
          amber: '#F5B942',
          rose: '#FB7185',
          violet: '#A78BFA',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6C63FF 0%, #A78BFA 50%, #2DD4BF 150%)',
        'radial-fade': 'radial-gradient(circle at top, rgba(108,99,255,0.18), transparent 60%)',
        'glass-sheen': 'linear-gradient(120deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(108,99,255,0.45)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.5)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'shimmer': { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'pulse-ring': { '0%': { boxShadow: '0 0 0 0 rgba(108,99,255,0.4)' }, '100%': { boxShadow: '0 0 0 16px rgba(108,99,255,0)' } },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
};

export default config;
