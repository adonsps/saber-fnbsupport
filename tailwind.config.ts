import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-jakarta)',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"Inter"',
          'system-ui',
          'sans-serif',
        ],
        serif: [
          'var(--font-fraunces)',
          '"New York"',
          'ui-serif',
          'Georgia',
          'serif',
        ],
        mono: [
          'var(--font-jetbrains)',
          '"SF Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'monospace',
        ],
      },
      colors: {
        sky: {
          50: '#F4F8FC',
          100: '#E6F1FA',
          200: '#D5E3F0',
          300: '#A8CBE6',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
          950: '#082F49',
        },
        cloud: {
          DEFAULT: '#FFFFFF',
          surface: '#FFFFFF',
          well: '#F8FAFC',
        },
        scarlet: {
          50: '#FFF1F3',
          100: '#FFE4E8',
          200: '#FECDD6',
          500: '#EF2D56',
          600: '#D91B42',
          700: '#B41436',
          800: '#94112E',
          900: '#7B1129',
        },
        ink: {
          primary: '#0B1B32',
          secondary: '#425B76',
          tertiary: '#5A7189',
          muted: '#8DA0B5',
        },
        signal: {
          green: '#16794B',
          amber: '#B45309',
          red: '#D91B42',
        },
        apple: {
          blue: '#0284C7',
          blueHover: '#0369A1',
          green: '#16794B',
          amber: '#B45309',
          red: '#D91B42',
          surface: '#F4F8FC',
          card: '#FFFFFF',
          groupedTertiary: '#E6F1FA',
          ink: '#0B1B32',
          sub: '#425B76',
          tertiary: '#5A7189',
        },
      },
      boxShadow: {
        'apple-sm':
          '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03), 0 0 0 1px rgba(60, 60, 67, 0.08)',
        'apple-md':
          '0 8px 24px -6px rgba(0, 0, 0, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.03), 0 0 0 1px rgba(60, 60, 67, 0.09)',
        'apple-lg':
          '0 20px 44px -12px rgba(0, 0, 0, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(60, 60, 67, 0.1)',
        'apple-float':
          '0 20px 44px -10px rgba(0, 0, 0, 0.28), 0 4px 12px 0 rgba(0, 0, 0, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.22)',
      },
      borderRadius: {
        apple: '20px',
        'apple-sm': '14px',
      },
    },
  },
  plugins: [],
};

export default config;
