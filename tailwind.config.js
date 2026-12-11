/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          void: '#07070A',
          board: '#0D0E14',
        },
        midnight: {
          DEFAULT: '#111827',
          elevated: '#162038',
        },
        crimson: {
          deep: '#991B1B',
          active: '#DC2626',
          shadow: '#450A0A',
        },
        silver: {
          muted: '#94A3B8',
          soft: '#CBD5E1',
          crisp: '#F8FAFC',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card-rest': '0 14px 34px -10px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(248, 250, 252, 0.12)',
        'card-lift': '0 28px 56px -12px rgba(0, 0, 0, 0.94), 0 0 28px rgba(153, 27, 27, 0.35), 0 0 0 1px rgba(220, 38, 38, 0.55)',
        'crimson-glow': '0 0 20px rgba(220, 38, 38, 0.45)',
      },
    },
  },
  plugins: [],
};
