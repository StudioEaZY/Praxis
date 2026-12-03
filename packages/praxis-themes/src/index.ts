export { praxisDesktopTheme } from './desktop.ts';
export { praxisMobileTheme } from './mobile.ts';
export { praxisWebTheme } from './web.ts';
export { praxisVars } from './tokens.stylex.ts';
export {
  desktopLightStylex,
  desktopDarkStylex,
  mobileLightStylex,
  mobileDarkStylex,
  webLightStylex,
  webDarkStylex,
  praxisStylexThemes,
} from './stylexThemes.ts';

import { praxisDesktopTheme } from './desktop.ts';
import { praxisMobileTheme } from './mobile.ts';
import { praxisWebTheme } from './web.ts';

export type PraxisPlatform = 'desktop' | 'mobile' | 'web';
export type PraxisColorMode = 'light' | 'dark';
export type PraxisPosture = 'flat' | 'foldable';

export const praxisThemes = {
  desktop: praxisDesktopTheme,
  mobile: praxisMobileTheme,
  web: praxisWebTheme,
} as const;

export interface PlatformProfileMeta {
  id: PraxisPlatform;
  label: string;
  tagline: string;
  designLanguage: string;
  controlHeightPx: number;
  touchTargetMinPx: number;
  defaultDensity: 'compact' | 'comfortable' | 'spacious';
  inputHighlights: string[];
}

export const PLATFORM_PROFILES: Record<PraxisPlatform, PlatformProfileMeta> = {
  desktop: {
    id: 'desktop',
    label: 'Desktop',
    tagline: 'Windows Fluent 2 desktop ergonomics & flat tactile precision',
    designLanguage: 'Windows Fluent 2 (Desktop)',
    controlHeightPx: 32,
    touchTargetMinPx: 32,
    defaultDensity: 'compact',
    inputHighlights: [
      'Flat Fluent 2 buttons (4px radius, 14px padding) & rectangular switches',
      'Circular Fluent/macOS slider handles + Shift 10× fine scrub',
      'Double-click or Alt+Click to reset controls',
      'Docked Script Editor + Copilot & multi-touch desktop screen support',
    ],
  },
  mobile: {
    id: 'mobile',
    label: 'Mobile',
    tagline: 'Material Design 3 (M3 Expressive) tonal warmth & tactile craft',
    designLanguage: 'Material Design 3 Expressive',
    controlHeightPx: 44,
    touchTargetMinPx: 44,
    defaultDensity: 'spacious',
    inputHighlights: [
      'M3 tonal surface containers & filled pill / tonal buttons',
      '14px tracks with gapped 4px×28px Expressive handles & stop dots',
      'Heavy scripting abstracted behind 1/4-screen AI Command Bar',
      'Bottom sheets & foldable dual-pane posture adaptation',
    ],
  },
  web: {
    id: 'web',
    label: 'Web',
    tagline: 'Toolcraft × shadcn/ui precision with responsive platform inheritance',
    designLanguage: 'Toolcraft × shadcn/ui',
    controlHeightPx: 32,
    touchTargetMinPx: 36,
    defaultDensity: 'comfortable',
    inputHighlights: [
      'Monochrome primary pills, crisp 1px borders & Toolcraft 8×14px handles',
      'Inherits Desktop precision on wide fine-pointer viewports',
      'Inherits Mobile sheets & AI bar on compact/touch screens',
      'Zero-runtime StyleX atomic compilation',
    ],
  },
};
