import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Praxis Mobile Theme — Tactile synthesis of Material You tonal warmth and iOS physical craft.
 * Features ceramic surfaces, subtle noise & dot textures, 44px+ touch targets, and spring motion.
 */
export const praxisMobileTheme = defineTheme({
  name: 'praxis-mobile',
  extends: neutralTheme,
  typography: {
    scale: { base: 15, ratio: 1.2 },
    body: {
      family: 'Plus Jakarta Sans',
      fallbacks: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    },
    heading: {
      family: 'Plus Jakarta Sans',
      fallbacks: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
      weights: { 1: 'bold', 2: 'bold', 3: 'semibold', 4: 'semibold' },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", ui-monospace, monospace',
    },
  },
  radius: { base: 8, multiplier: 1.6 },
  motion: { fast: 160, medium: 360, slow: 760, ratio: 0.72 },
  tokens: {
    '--color-background-body': ['#fef7ff', '#141218'],
    '--color-background-surface': ['#f3edf7', '#1d1b20'],
    '--color-background-card': ['#ffffff', '#26232c'],
    '--color-background-popover': ['#ffffff', '#2b2831'],
    '--color-background-muted': ['#ece6f0', '#18161b'],
    '--color-accent': ['#6750a4', '#d0bcff'],
    '--color-accent-muted': ['rgba(103, 80, 164, 0.14)', 'rgba(208, 188, 255, 0.18)'],
    '--color-on-accent': ['#ffffff', '#381e72'],
    '--color-text-primary': ['#1d1b20', '#e6e0e9'],
    '--color-text-secondary': ['#49454f', '#cac4d0'],
    '--color-text-accent': ['#6750a4', '#d0bcff'],
    '--color-border': ['rgba(73, 69, 79, 0.14)', 'rgba(230, 224, 233, 0.12)'],
    '--color-border-emphasized': ['#cac4d0', '#49454f'],
    '--size-element-sm': '36px',
    '--size-element-md': '44px',
    '--size-element-lg': '52px',
    '--radius-inner': '12px',
    '--radius-element': '16px',
    '--radius-container': '24px',
    '--radius-page': '28px',
  },
  components: {
    button: {
      base: {
        borderRadius: 'var(--radius-full)',
        fontWeight: 'var(--font-weight-semibold)',
        ':active': { transform: 'scale(0.97)' },
      },
    },
    card: {
      base: {
        borderRadius: 'var(--radius-container)',
        padding: 'var(--spacing-4)',
        boxShadow: 'var(--shadow-low)',
      },
    },
  },
});
