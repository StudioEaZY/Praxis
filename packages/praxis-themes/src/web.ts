import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Praxis Web Theme — Matte creative studio & responsive adaptive baseline.
 * Dark mode draws from matte obsidian inspector cards with electric lime/violet/cyan accents;
 * behaviorally inherits Desktop density on wide fine-pointer viewports and Mobile affordances on compact touch screens.
 */
export const praxisWebTheme = defineTheme({
  name: 'praxis-web',
  extends: neutralTheme,
  typography: {
    scale: { base: 14, ratio: 1.2 },
    body: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    },
    heading: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      weights: { 1: 'bold', 2: 'bold', 3: 'semibold', 4: 'semibold' },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", ui-monospace, monospace',
    },
  },
  radius: { base: 5, multiplier: 1.05 },
  motion: { fast: 120, medium: 280, slow: 640, ratio: 0.75 },
  tokens: {
    '--color-background-body': ['#f8f8fa', '#000000'],
    '--color-background-surface': ['#ffffff', '#141417'],
    '--color-background-card': ['#ffffff', '#141417'],
    '--color-background-popover': ['#ffffff', '#1d1d22'],
    '--color-background-muted': ['#f1f1f4', '#0c0c0f'],
    '--color-accent': ['#09090b', '#fafafa'],
    '--color-accent-muted': ['rgba(12, 140, 233, 0.12)', 'rgba(12, 140, 233, 0.16)'],
    '--color-on-accent': ['#fafafa', '#09090b'],
    '--color-text-primary': ['#09090b', '#fafafa'],
    '--color-text-secondary': ['#52525b', '#a1a1aa'],
    '--color-text-accent': ['#0c8ce9', '#3898ff'],
    '--color-border': ['rgba(9, 9, 11, 0.10)', 'rgba(255, 255, 255, 0.10)'],
    '--color-border-emphasized': ['#d4d4dc', '#2d2d35'],
    '--size-element-sm': '26px',
    '--size-element-md': '32px',
    '--size-element-lg': '40px',
    '--radius-inner': '4px',
    '--radius-element': '6px',
    '--radius-container': '10px',
    '--radius-page': '16px',
  },
  components: {
    button: {
      base: {
        borderRadius: 'var(--radius-element)',
        fontWeight: 'var(--font-weight-medium)',
      },
    },
    card: {
      base: {
        borderRadius: 'var(--radius-container)',
        padding: 'var(--spacing-4)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--color-border)',
      },
    },
  },
});
