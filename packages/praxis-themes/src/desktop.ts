import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Praxis Desktop Theme — Precision studio chrome inspired by Cinema 4D, Blender, and macOS Pro apps.
 * Compact density, crisp 1px hairline borders, monospace numeric telemetry, and keyboard-first affordances.
 */
export const praxisDesktopTheme = defineTheme({
  name: 'praxis-desktop',
  extends: neutralTheme,
  typography: {
    scale: { base: 13, ratio: 1.15 },
    body: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    },
    heading: {
      family: 'Inter',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      weights: { 1: 'semibold', 2: 'semibold', 3: 'semibold', 4: 'semibold' },
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: '"SF Mono", ui-monospace, Menlo, Consolas, monospace',
    },
  },
  radius: { base: 3, multiplier: 0.75 },
  motion: { fast: 90, medium: 190, slow: 420, ratio: 0.75 },
  tokens: {
    '--color-background-body': ['#e2e5ea', '#18191c'],
    '--color-background-surface': ['#eceef2', '#222429'],
    '--color-background-card': ['#f5f6f8', '#27292f'],
    '--color-background-popover': ['#ffffff', '#2d3037'],
    '--color-background-muted': ['#dfe3e9', '#1c1e22'],
    '--color-accent': ['#0076ff', '#3b82f6'],
    '--color-accent-muted': ['rgba(0, 118, 255, 0.14)', 'rgba(59, 130, 246, 0.22)'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-text-primary': ['#181b20', '#eceff4'],
    '--color-text-secondary': ['#525866', '#9aa2b1'],
    '--color-text-accent': ['#0064e0', '#60a5fa'],
    '--color-border': ['rgba(20, 24, 34, 0.14)', 'rgba(255, 255, 255, 0.10)'],
    '--color-border-emphasized': ['#bcc2ce', '#404552'],
    '--size-element-sm': '24px',
    '--size-element-md': '28px',
    '--size-element-lg': '34px',
    '--radius-inner': '4px',
    '--radius-element': '6px',
    '--radius-container': '10px',
    '--radius-page': '14px',
  },
  components: {
    button: {
      base: {
        borderRadius: 'var(--radius-element)',
        fontWeight: 'var(--font-weight-medium)',
        letterSpacing: '-0.005em',
      },
    },
    card: {
      base: {
        borderRadius: 'var(--radius-container)',
        padding: 'var(--spacing-3)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--color-border)',
      },
    },
    switch: {
      base: {
        borderRadius: '4px',
      },
    },
  },
});
