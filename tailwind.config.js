/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1E1E2F',
          soft: '#2F3246',
          muted: '#525866',
        },
        'teal-accent': {
          DEFAULT: '#4A9DAE',
          hover: '#3B8494',
          dark: '#2D6C7A',
          light: '#EEF6F8',
          border: '#CFE4E9',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F6F8FA',
          subtle: '#EDF1F5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(30, 30, 47, 0.04), 0 4px 16px rgba(30, 30, 47, 0.04)',
        'card-hover': '0 4px 12px rgba(30, 30, 47, 0.06), 0 12px 28px rgba(30, 30, 47, 0.07)',
      },
    },
  },
  plugins: [],
};
