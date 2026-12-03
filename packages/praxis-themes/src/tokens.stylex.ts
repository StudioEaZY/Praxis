import * as stylex from '@stylexjs/stylex';

/**
 * Praxis Design System StyleX design tokens.
 * Default values match Web Dark (matte obsidian) so `:root` never falls back to white;
 * all 6 Platform × ColorMode themes override these directly via `stylex.createTheme`.
 */
export const praxisVars = stylex.defineVars({
  surfaceCanvas: '#0b0b0d',
  surfacePanel: '#131316',
  surfaceInset: '#0e0e11',
  surfaceElevated: '#1b1b20',
  borderSubtle: 'rgba(255, 255, 255, 0.1)',
  borderStrong: 'rgba(255, 255, 255, 0.22)',
  textPrimary: '#f4f4f6',
  textSecondary: '#a1a1aa',
  textMuted: '#71717a',
  accentPrimary: '#c1ff00',
  accentSoft: 'rgba(193, 255, 0, 0.16)',
  accentContrast: '#0b0b0d',
  controlHeight: '34px',
  radiusControl: '8px',
  radiusPanel: '12px',
  panelShadow: '0 10px 28px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
  fontUi: '"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  fontMono: '"JetBrains Mono", "SF Mono", ui-monospace, monospace',
  dotColor: 'rgba(255, 255, 255, 0.16)',
  noiseOpacity: '0.04',
});
