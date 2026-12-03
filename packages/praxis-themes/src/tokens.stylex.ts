import * as stylex from '@stylexjs/stylex';

/**
 * Praxis Design System StyleX design tokens.
 * Values are backed by CSS custom properties scoped via [data-praxis-platform] and [data-praxis-mode]
 * so Desktop, Mobile, Web, and Foldable surfaces can coexist and morph in real time.
 */
export const praxisVars = stylex.defineVars({
  surfaceCanvas: 'var(--praxis-surface-canvas, #f4f5f7)',
  surfacePanel: 'var(--praxis-surface-panel, #ffffff)',
  surfaceInset: 'var(--praxis-surface-inset, #eaecf0)',
  surfaceElevated: 'var(--praxis-surface-elevated, #ffffff)',
  borderSubtle: 'var(--praxis-border-subtle, rgba(15, 23, 42, 0.12))',
  borderStrong: 'var(--praxis-border-strong, rgba(15, 23, 42, 0.24))',
  textPrimary: 'var(--praxis-text-primary, #111318)',
  textSecondary: 'var(--praxis-text-secondary, #5a6270)',
  textMuted: 'var(--praxis-text-muted, #848c9a)',
  accentPrimary: 'var(--praxis-accent-primary, #0076ff)',
  accentSoft: 'var(--praxis-accent-soft, rgba(0, 118, 255, 0.14))',
  accentContrast: 'var(--praxis-accent-contrast, #ffffff)',
  controlHeight: 'var(--praxis-control-height, 30px)',
  radiusControl: 'var(--praxis-radius-control, 6px)',
  radiusPanel: 'var(--praxis-radius-panel, 10px)',
  panelShadow: 'var(--praxis-panel-shadow, 0 2px 8px rgba(0,0,0,0.08))',
  fontUi: 'var(--praxis-font-ui, "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif)',
  fontMono: 'var(--praxis-font-mono, "JetBrains Mono", "SF Mono", ui-monospace, monospace)',
  dotColor: 'var(--praxis-dot-color, rgba(120, 125, 138, 0.26))',
  noiseOpacity: 'var(--praxis-noise-opacity, 0.04)',
});
