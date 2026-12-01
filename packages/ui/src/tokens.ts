/**
 * AEO Nexus Official Global Brand & Design System Tokens
 * Executive, Trustworthy & Friendly Business Productivity Platform
 */

export const colors = {
  // Approved Brand Core Palette
  primary: '#087F75',
  primaryHover: '#066A63',
  primaryPressed: '#055B55',
  primaryForeground: '#FFFFFF',

  background: '#FAFBFA',
  card: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceHover: '#F4F6F5',

  secondaryMint: '#DCEFE9',
  secondaryHover: '#CBE5DE',
  secondaryForeground: '#065A52',
  lightTeal: '#EFF7F5',

  primaryText: '#17212B',
  secondaryText: '#667085',
  mutedText: '#64748B',

  border: '#E6EBE9',
  borderStrong: '#D0D7D4',
  borderFocus: '#087F75',

  accentBlue: '#3B82F6',
  accentForeground: '#FFFFFF',
  accentMuted: '#EFF6FF',

  success: '#16865D',
  successForeground: '#FFFFFF',
  successMuted: '#ECFDF5',

  warning: '#D99A32',
  warningText: '#92400E',
  warningForeground: '#17212B',
  warningMuted: '#FFFBEB',

  danger: '#D9534F',
  dangerHover: '#C9302C',
  dangerText: '#B91C1C',
  dangerForeground: '#FFFFFF',
  dangerMuted: '#FEF2F2',

  // Disabled states
  disabledBackground: '#F1F5F9',
  disabledText: '#64748B',
  disabledBorder: '#E2E8F0',

  // Backward-compatible legacy aliases mapped to approved palette
  textMain: '#17212B',
  textMuted: '#667085',
  softBlue: '#EFF7F5',
  softViolet: '#DCEFE9',
  violetAccent: '#087F75',
  violetAccentHover: '#066A63',
} as const;

export const darkColors = {
  // Dark Theme Palette preserving WCAG AA contrast and brand recognition
  primary: '#0EA497',
  primaryHover: '#087F75',
  primaryPressed: '#066A63',
  primaryForeground: '#0E141B',

  background: '#0E141B',
  card: '#161F28',
  surface: '#161F28',
  surfaceHover: '#1E2934',

  secondaryMint: '#173330',
  secondaryHover: '#1E4440',
  secondaryForeground: '#34D399',
  lightTeal: '#1A2932',

  primaryText: '#F1F5F9',
  secondaryText: '#94A3B8',
  mutedText: '#94A3B8',

  border: '#22303E',
  borderStrong: '#2E3E50',
  borderFocus: '#0EA497',

  accentBlue: '#60A5FA',
  accentForeground: '#0E141B',
  accentMuted: '#1E293B',

  success: '#34D399',
  successForeground: '#0E141B',
  successMuted: '#064E3B',

  warning: '#FBBF24',
  warningText: '#FCD34D',
  warningForeground: '#0E141B',
  warningMuted: '#451A03',

  danger: '#F87171',
  dangerHover: '#EF4444',
  dangerText: '#FCA5A5',
  dangerForeground: '#0E141B',
  dangerMuted: '#450A0A',

  disabledBackground: '#1E293B',
  disabledText: '#94A3B8',
  disabledBorder: '#334155',

  textMain: '#F1F5F9',
  textMuted: '#94A3B8',
  softBlue: '#1A2932',
  softViolet: '#173330',
  violetAccent: '#0EA497',
  violetAccentHover: '#087F75',
} as const;

export const fonts = {
  sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  mono: 'JetBrains Mono, Fira Code, Menlo, Consolas, monospace',
} as const;

/**
 * Single source of truth for semantic typography classes.
 * Uses semantic CSS variable classes so headings and text seamlessly
 * adapt between light and dark themes without hardcoded hex colors.
 */
export const typography = {
  display: 'text-3xl sm:text-4xl font-bold tracking-tight text-nexus-text',
  pageTitle: 'text-2xl sm:text-3xl font-semibold tracking-tight text-nexus-text',
  sectionHeading: 'text-lg sm:text-xl font-semibold tracking-tight text-nexus-text',
  cardHeading: 'text-base font-semibold text-nexus-text',
  body: 'text-sm text-nexus-text leading-relaxed',
  bodyMedium: 'text-sm font-medium text-nexus-text',
  supporting: 'text-xs sm:text-sm text-nexus-muted',
  caption: 'text-xs text-nexus-muted',
  code: 'font-mono text-xs text-nexus-primary bg-nexus-light-teal px-1.5 py-0.5 rounded',
} as const;

export const spacing = {
  0: '0px',
  1: '0.25rem', // 4px
  2: '0.5rem', // 8px
  3: '0.75rem', // 12px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  8: '2rem', // 32px
  10: '2.5rem', // 40px
  12: '3rem', // 48px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
} as const;

export const radii = {
  none: '0px',
  sm: '0.25rem', // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem', // 8px
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  full: '9999px',
} as const;

export const shadows = {
  xs: '0 1px 2px 0 rgba(16, 24, 40, 0.04)',
  sm: '0 1px 2px 0 rgba(16, 24, 40, 0.05)',
  card: '0 1px 3px 0 rgba(16, 24, 40, 0.04), 0 1px 2px -1px rgba(16, 24, 40, 0.04)',
  cardHover: '0 4px 6px -1px rgba(16, 24, 40, 0.06), 0 2px 4px -2px rgba(16, 24, 40, 0.04)',
  dropdown: '0 10px 15px -3px rgba(16, 24, 40, 0.08), 0 4px 6px -4px rgba(16, 24, 40, 0.04)',
  modal: '0 20px 25px -5px rgba(16, 24, 40, 0.1), 0 8px 10px -6px rgba(16, 24, 40, 0.05)',
} as const;

export const breakpoints = {
  xs: '480px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const focusRing = {
  standard:
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-surface',
  danger:
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-danger focus-visible:ring-offset-2 focus-visible:ring-offset-nexus-surface',
} as const;

export const transitions = {
  default: 'transition-all duration-150 ease-in-out',
  fast: 'transition-all duration-100 ease-in-out',
  slow: 'transition-all duration-300 ease-in-out',
} as const;

export const tokens = {
  colors,
  darkColors,
  fonts,
  typography,
  spacing,
  radii,
  shadows,
  breakpoints,
  focusRing,
  transitions,
} as const;

export type DesignTokens = typeof tokens;
export type ColorTokens = typeof colors;
export type DarkColorTokens = typeof darkColors;
