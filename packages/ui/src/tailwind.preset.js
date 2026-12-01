/**
 * AEO Nexus Shared Tailwind CSS v3 Preset
 * Pure CommonJS so it loads cleanly in both Tailwind/PostCSS and plain Node/Vitest.
 * Uses RGB channel CSS variables (`rgb(var(--nexus-*-rgb) / <alpha-value>)`) so
 * Tailwind opacity modifiers (e.g. `bg-nexus-primary/10`, `border-nexus-border/60`)
 * work reliably in both Light and Dark themes.
 */

function withOpacity(varName) {
  return `rgb(var(${varName}) / <alpha-value>)`;
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        nexus: {
          // Adaptive Semantic Tokens (Light + Dark via CSS RGB variables)
          primary: withOpacity('--nexus-primary-rgb'),
          'primary-hover': withOpacity('--nexus-primary-hover-rgb'),
          'primary-pressed': withOpacity('--nexus-primary-pressed-rgb'),
          'primary-fg': withOpacity('--nexus-primary-fg-rgb'),
          'primary-foreground': withOpacity('--nexus-primary-fg-rgb'),

          bg: withOpacity('--nexus-bg-rgb'),
          background: withOpacity('--nexus-bg-rgb'),
          card: withOpacity('--nexus-surface-rgb'),
          surface: withOpacity('--nexus-surface-rgb'),
          'surface-hover': withOpacity('--nexus-surface-hover-rgb'),

          mint: withOpacity('--nexus-secondary-rgb'),
          secondary: withOpacity('--nexus-secondary-rgb'),
          'mint-fg': withOpacity('--nexus-secondary-fg-rgb'),
          'secondary-fg': withOpacity('--nexus-secondary-fg-rgb'),
          'secondary-hover': withOpacity('--nexus-secondary-hover-rgb'),
          'light-teal': withOpacity('--nexus-light-teal-rgb'),

          text: withOpacity('--nexus-text-rgb'),
          'text-primary': withOpacity('--nexus-text-rgb'),
          muted: withOpacity('--nexus-text-muted-rgb'),
          'text-muted': withOpacity('--nexus-text-muted-rgb'),
          'text-secondary': withOpacity('--nexus-text-muted-rgb'),
          'text-tertiary': withOpacity('--nexus-text-tertiary-rgb'),

          border: withOpacity('--nexus-border-rgb'),
          'border-strong': withOpacity('--nexus-border-strong-rgb'),
          'border-focus': withOpacity('--nexus-border-focus-rgb'),

          accent: withOpacity('--nexus-accent-rgb'),
          'accent-fg': withOpacity('--nexus-accent-fg-rgb'),
          'accent-muted': withOpacity('--nexus-accent-muted-rgb'),

          success: withOpacity('--nexus-success-rgb'),
          'success-fg': withOpacity('--nexus-success-fg-rgb'),
          'success-muted': withOpacity('--nexus-success-muted-rgb'),

          warning: withOpacity('--nexus-warning-rgb'),
          'warning-text': withOpacity('--nexus-warning-text-rgb'),
          'warning-fg': withOpacity('--nexus-warning-fg-rgb'),
          'warning-muted': withOpacity('--nexus-warning-muted-rgb'),

          danger: withOpacity('--nexus-danger-rgb'),
          'danger-hover': withOpacity('--nexus-danger-hover-rgb'),
          'danger-text': withOpacity('--nexus-danger-text-rgb'),
          'danger-fg': withOpacity('--nexus-danger-fg-rgb'),
          'danger-muted': withOpacity('--nexus-danger-muted-rgb'),

          disabled: withOpacity('--nexus-disabled-bg-rgb'),
          'disabled-text': withOpacity('--nexus-disabled-text-rgb'),
          'disabled-border': withOpacity('--nexus-disabled-border-rgb'),

          // Backward-compatible explicit dark tokens
          'dark-bg': '#0E141B',
          'dark-card': '#161F28',
          'dark-surface': '#161F28',
          'dark-surface-hover': '#1E2934',
          'dark-primary': '#0EA497',
          'dark-primary-hover': '#087F75',
          'dark-text': '#F1F5F9',
          'dark-muted': '#94A3B8',
          'dark-border': '#22303E',

          // Raw static brand colors
          raw: {
            primary: '#087F75',
            primaryHover: '#066A63',
            primaryPressed: '#055B55',
            primaryForeground: '#FFFFFF',
            background: '#FAFBFA',
            card: '#FFFFFF',
            surface: '#FFFFFF',
            surfaceHover: '#F4F6F5',
            secondaryMint: '#DCEFE9',
            secondaryForeground: '#065A52',
            lightTeal: '#EFF7F5',
            primaryText: '#17212B',
            secondaryText: '#667085',
            mutedText: '#64748B',
            border: '#E6EBE9',
            borderStrong: '#D0D7D4',
            accentBlue: '#3B82F6',
            success: '#16865D',
            warning: '#D99A32',
            danger: '#D9534F',
          },
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'var(--font-jetbrains-mono)',
          'JetBrains Mono',
          'Fira Code',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      borderRadius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(16, 24, 40, 0.04)',
        sm: '0 1px 2px 0 rgba(16, 24, 40, 0.05)',
        card: '0 1px 3px 0 rgba(16, 24, 40, 0.04), 0 1px 2px -1px rgba(16, 24, 40, 0.04)',
        'card-hover': '0 4px 6px -1px rgba(16, 24, 40, 0.06), 0 2px 4px -2px rgba(16, 24, 40, 0.04)',
        dropdown: '0 10px 15px -3px rgba(16, 24, 40, 0.08), 0 4px 6px -4px rgba(16, 24, 40, 0.04)',
        modal: '0 20px 25px -5px rgba(16, 24, 40, 0.1), 0 8px 10px -6px rgba(16, 24, 40, 0.05)',
      },
    },
  },
  plugins: [],
};
