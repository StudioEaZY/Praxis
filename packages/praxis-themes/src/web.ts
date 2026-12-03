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
    '--color-background-body': ['#f4f4f6', '#0b0b0d'],
    '--color-background-surface': ['#fafafa', '#121215'],
    '--color-background-card': ['#ffffff', '#17171b'],
    '--color-background-popover': ['#ffffff', '#1e1e24'],
    '--color-background-muted': ['#ececef', '#131317'],
    '--color-accent': ['#5b46f6', '#c1ff00'],
    '--color-accent-muted': ['rgba(91, 70, 246, 0.12)', 'rgba(193, 255, 0, 0.16)'],
    '--color-on-accent': ['#ffffff', '#0b0b0d'],
    '--color-text-primary': ['#111114', '#f4f4f6'],
    '--color-text-secondary': ['#5c5c66', '#9a9aa6'],
    '--color-text-accent': ['#4f3ce0', '#c1ff00'],
    '--color-border': ['rgba(17, 17, 20, 0.10)', 'rgba(255, 255, 255, 0.09)'],
    '--color-border-emphasized': ['#d4d4dc', '#2d2d35'],
    '--size-element-sm': '28px',
    '--size-element-md': '34px',
    '--size-element-lg': '42px',
    '--radius-inner': '6px',
    '--radius-element': '8px',
    '--radius-container': '12px',
    '--radius-page': '18px',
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
