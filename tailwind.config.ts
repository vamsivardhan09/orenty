import type { Config } from 'tailwindcss';

// Colours are stored as RGB channels in globals.css so opacity modifiers work
// (e.g. `border-border/60`, `bg-warm/10`). With a plain `var(--x)` Tailwind silently
// drops those classes.
const channel = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: channel('bg-rgb'),
        'surface-1': 'var(--surface-1)',
        'surface-2': channel('surface-2-rgb'),
        'surface-3': channel('surface-3-rgb'),
        'bg-elevated': channel('surface-2-rgb'),
        primary: {
          DEFAULT: channel('primary-rgb'),
          glow: 'var(--primary-glow)',
        },
        secondary: channel('secondary-rgb'),
        warm: channel('warm-rgb'),
        live: channel('live-rgb'),
        border: 'rgb(255 255 255 / calc(0.08 * <alpha-value>))',
        'border-top': 'rgb(255 255 255 / calc(0.18 * <alpha-value>))',
        surface: {
          1: 'var(--surface-1)',
          2: channel('surface-2-rgb'),
          3: channel('surface-3-rgb'),
          glass: 'var(--glass)',
          'glass-strong': 'var(--glass-strong)',
          border: 'rgb(255 255 255 / calc(0.08 * <alpha-value>))',
          'border-top': 'rgb(255 255 255 / calc(0.18 * <alpha-value>))',
        },
        text: {
          DEFAULT: channel('text-rgb'),
          2: channel('text-2-rgb'),
          3: channel('text-3-rgb'),
        },
      },
      borderRadius: {
        card: 'var(--r-card)',
        md: 'var(--r-md)',
        pill: 'var(--r-pill)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      padding: {
        section: 'var(--section-pad)',
      },
    },
  },
  plugins: [],
};

export default config;
