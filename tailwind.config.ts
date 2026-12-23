import type { Config } from 'tailwindcss';

/** Values live in `src/styles/tokens.css`; this file only gives them names. */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pearl: 'var(--nx-pearl)',
        lavender: 'var(--nx-lavender)',
        powder: 'var(--nx-powder)',
        blush: 'var(--nx-blush)',
        mint: 'var(--nx-mint)',
        violet: { DEFAULT: 'var(--nx-violet)', deep: 'var(--nx-violet-deep)' },
        indigo: 'var(--nx-indigo)',
        ink: {
          DEFAULT: 'var(--nx-text)',
          muted: 'var(--nx-text-muted)',
          faint: 'var(--nx-text-faint)',
        },
        hairline: 'var(--nx-border)',
      },
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Jakarta Fallback', 'system-ui', 'sans-serif'],
        num: ['Manrope', 'Inter Fallback', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.125rem, 1.1rem + 4.3vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        title: ['clamp(1.75rem, 0.95rem + 3.9vw, 4rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        section: ['clamp(1.5rem, 0.75rem + 3.1vw, 3.125rem)', { lineHeight: '1.12', letterSpacing: '-0.026em' }],
        sub: ['clamp(1.125rem, 0.95rem + 0.85vw, 1.625rem)', { lineHeight: '1.28', letterSpacing: '-0.018em' }],
        lead: ['clamp(1rem, 0.92rem + 0.36vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      maxWidth: { content: '80rem', prose: '66ch' },
      transitionTimingFunction: { smooth: 'var(--nx-ease)' },
    },
  },
  plugins: [],
};

export default config;
