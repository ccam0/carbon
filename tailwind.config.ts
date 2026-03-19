import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/renderer/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          950: '#0f0c26',
          900: '#151530',
          800: '#1c1c38',
          700: '#252547',
          600: '#2e2e52',
          500: '#6b6b8a',
          400: '#97a5ca',
          300: '#b8b7cc',
          200: '#d6d5e3',
          100: '#e9e8ef',
          50: '#f4f4f7',
        },
        primary: {
          600: '#2a3280',
          500: '#353fa1',
          400: '#414db8',
          300: '#6670d0',
        },
        success: {
          500: '#22c55e',
          400: '#4ade80',
        },
        warning: {
          500: '#f59e0b',
          400: '#fbbf24',
        },
        error: {
          500: '#ef4444',
          400: '#f87171',
        },
        info: {
          500: '#3b82f6',
          400: '#60a5fa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs-label': ['11px', { lineHeight: '16px' }],
        'sm-body': ['13px', { lineHeight: '20px' }],
        'md-section': ['15px', { lineHeight: '22px' }],
        'lg-page': ['18px', { lineHeight: '26px' }],
        'xl-hero': ['24px', { lineHeight: '32px' }],
      },
      borderRadius: {
        card: '8px',
        input: '6px',
      },
      spacing: {
        '4.5': '18px',
      },
      animation: {
        'slide-in-right': 'slideInRight 200ms ease-out',
        'slide-out-right': 'slideOutRight 150ms ease-in',
        'fade-in': 'fadeIn 200ms ease-out',
        'fade-out': 'fadeOut 150ms ease-in',
        'spin-hex': 'spinHex 1.2s linear infinite',
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        slideOutRight: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(100%)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeOut: {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        spinHex: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      transitionDuration: {
        panel: '200ms',
        hover: '150ms',
        toggle: '100ms',
      },
    },
  },
  plugins: [],
} satisfies Config;
