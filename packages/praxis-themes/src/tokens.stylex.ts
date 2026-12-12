import * as stylex from '@stylexjs/stylex';

/**
 * Praxis Design System StyleX contract.
 * Default values match Web Dark (Toolcraft × shadcn/ui precision);
 * all 6 Platform × ColorMode themes override these directly via `stylex.createTheme`.
 */
export const praxisVars = stylex.defineVars({
  surfaceCanvas: '#000000',
  surfaceStage: '#09090b',
  surfacePanel: '#141417',
  surfaceInset: '#0c0c0f',
  surfaceElevated: '#1d1d22',
  surfaceGlass: 'rgba(20, 20, 23, 0.88)',
  surfaceTonal: '#24242b',
  specularHighlight: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
  backdropFilter: 'none',
  borderSubtle: 'rgba(255, 255, 255, 0.1)',
  borderStrong: 'rgba(255, 255, 255, 0.2)',
  textPrimary: '#fafafa',
  textSecondary: '#a1a1aa',
  textMuted: '#71717a',
  accentPrimary: '#0c8ce9',
  accentSoft: 'rgba(12, 140, 233, 0.16)',
  accentContrast: '#ffffff',
  buttonPrimaryBg: '#fafafa',
  buttonPrimaryText: '#09090b',
  buttonPrimaryHover: '#e4e4e7',
  buttonSecondaryBg: '#1c1c21',
  buttonSecondaryText: '#fafafa',
  sliderTrackBg: 'rgba(255, 255, 255, 0.18)',
  sliderFillBg: '#fafafa',
  controlHeight: '32px',
  radiusInner: '4px',
  radiusControl: '6px',
  radiusPanel: '10px',
  radiusPill: '9999px',
  panelShadow: '0 8px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
  panelGradient:
    'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 44%, rgba(0, 0, 0, 0.14) 100%)',
  fontUi: '"Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  fontMono: '"JetBrains Mono", "SF Mono", ui-monospace, monospace',
  dotColor: 'rgba(255, 255, 255, 0.17)',
  noiseOpacity: '0.14',
});
