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
    '--color-background-body': ['#ecece9', '#111216'],
    '--color-background-surface': ['#f5f5f3', '#191b20'],
    '--color-background-card': ['#fcfcfa', '#21232a'],
    '--color-background-popover': ['#ffffff', '#282b34'],
    '--color-background-muted': ['#e6e6e2', '#17191e'],
    '--color-accent': ['#d9468f', '#f472b6'],
    '--color-accent-muted': ['rgba(217, 70, 143, 0.14)', 'rgba(244, 114, 182, 0.22)'],
    '--color-on-accent': ['#ffffff', '#181016'],
    '--color-text-primary': ['#1b1b1e', '#f5f4f8'],
    '--color-text-secondary': ['#64646c', '#a1a1ad'],
    '--color-text-accent': ['#b82c72', '#f9a8d4'],
    '--color-border': ['rgba(24, 24, 28, 0.10)', 'rgba(255, 255, 255, 0.10)'],
    '--color-border-emphasized': ['#d4d3ce', '#383b47'],
    '--size-element-sm': '36px',
    '--size-element-md': '44px',
    '--size-element-lg': '52px',
    '--radius-inner': '10px',
    '--radius-element': '14px',
    '--radius-container': '22px',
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
