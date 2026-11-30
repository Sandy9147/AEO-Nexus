/* eslint-disable @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires */
const { colors, darkColors, radii, shadows, breakpoints } = require('./tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    screens: {
      xs: breakpoints.xs,
      sm: breakpoints.sm,
      md: breakpoints.md,
      lg: breakpoints.lg,
      xl: breakpoints.xl,
      '2xl': breakpoints['2xl'],
    },
    extend: {
      colors: {
        nexus: {
          // Dynamic Semantic Tokens (Adaptive across Light and Dark themes via CSS variables)
          primary: 'var(--nexus-primary)',
          'primary-hover': 'var(--nexus-primary-hover)',
          'primary-pressed': 'var(--nexus-primary-pressed)',
          'primary-fg': 'var(--nexus-primary-fg)',
          'primary-foreground': 'var(--nexus-primary-foreground)',

          bg: 'var(--nexus-bg)',
          background: 'var(--nexus-background)',
          card: 'var(--nexus-card)',
          surface: 'var(--nexus-surface)',
          'surface-hover': 'var(--nexus-surface-hover)',

          mint: 'var(--nexus-mint)',
          secondary: 'var(--nexus-secondary)',
          'mint-fg': 'var(--nexus-mint-fg)',
          'secondary-fg': 'var(--nexus-secondary-fg)',
          'secondary-hover': 'var(--nexus-secondary-hover)',
          'light-teal': 'var(--nexus-light-teal)',

          text: 'var(--nexus-text)',
          'text-primary': 'var(--nexus-text-primary)',
          muted: 'var(--nexus-text-muted)',
          'text-muted': 'var(--nexus-text-muted)',
          'text-secondary': 'var(--nexus-text-secondary)',
          'text-tertiary': 'var(--nexus-text-tertiary)',

          border: 'var(--nexus-border)',
          'border-strong': 'var(--nexus-border-strong)',
          'border-focus': 'var(--nexus-border-focus)',

          accent: 'var(--nexus-accent)',
          'accent-fg': 'var(--nexus-accent-fg)',
          'accent-muted': 'var(--nexus-accent-muted)',

          success: 'var(--nexus-success)',
          'success-fg': 'var(--nexus-success-fg)',
          'success-muted': 'var(--nexus-success-muted)',

          warning: 'var(--nexus-warning)',
          'warning-fg': 'var(--nexus-warning-fg)',
          'warning-muted': 'var(--nexus-warning-muted)',

          danger: 'var(--nexus-danger)',
          'danger-hover': 'var(--nexus-danger-hover)',
          'danger-fg': 'var(--nexus-danger-fg)',
          'danger-muted': 'var(--nexus-danger-muted)',

          disabled: 'var(--nexus-disabled-bg)',
          'disabled-text': 'var(--nexus-disabled-text)',
          'disabled-border': 'var(--nexus-disabled-border)',

          // Backward-compatible explicit dark tokens (preserve existing explicit consumers)
          'dark-bg': darkColors.background,
          'dark-card': darkColors.card,
          'dark-surface': darkColors.surface,
          'dark-surface-hover': darkColors.surfaceHover,
          'dark-primary': darkColors.primary,
          'dark-primary-hover': darkColors.primaryHover,
          'dark-text': darkColors.primaryText,
          'dark-muted': darkColors.secondaryText,
          'dark-border': darkColors.border,

          // Raw static brand colors
          raw: {
            ...colors,
          },
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'Fira Code',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      borderRadius: {
        sm: radii.sm,
        md: radii.md,
        lg: radii.lg,
        xl: radii.xl,
        '2xl': radii['2xl'],
      },
      boxShadow: {
        sm: shadows.sm,
        card: shadows.card,
        'card-hover': shadows.cardHover,
        dropdown: shadows.dropdown,
        modal: shadows.modal,
      },
    },
  },
  plugins: [],
};
