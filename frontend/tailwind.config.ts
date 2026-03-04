import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf4f0',
          100: '#fbe6dd',
          200: '#f7c9b8',
          300: '#f1a48a',
          400: '#e8755a',
          500: '#df5234',
          600: '#cf3a22',
          700: '#ac2d1c',
          800: '#8a271d',
          900: '#71241c',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e2e3e5',
          200: '#c4c6cb',
          300: '#9fa2a9',
          400: '#7b7e87',
          500: '#60636c',
          600: '#4c4e56',
          700: '#3e4046',
          800: '#1e1f23',
          900: '#131416',
          950: '#0a0b0d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(223, 82, 52, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(223, 82, 52, 0.4)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
