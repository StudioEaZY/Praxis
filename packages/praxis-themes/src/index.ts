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
    tagline: 'Precision studio chrome & modifier-key mastery',
    designLanguage: 'Cinema 4D / Blender / macOS Pro',
    controlHeightPx: 26,
    touchTargetMinPx: 26,
    defaultDensity: 'compact',
    inputHighlights: [
      'Shift + Drag for 10× fine parameter scrub',
      'Double-click or Alt+Click to reset controls',
      'Docked Script Editor + Copilot side pane',
      'Keyboard shortcut keycaps (<Kbd>) & multi-touch desktop screen support',
    ],
  },
  mobile: {
    id: 'mobile',
    label: 'Mobile',
    tagline: 'Material You tonal warmth meets iOS tactile craft',
    designLanguage: 'Material You × iOS Tactile Craft',
    controlHeightPx: 44,
    touchTargetMinPx: 44,
    defaultDensity: 'spacious',
    inputHighlights: [
      '44px+ multi-touch targets & expressive wave sliders',
      'Double-tap to reset sliders, knobs & vector pads',
      'Heavy scripting abstracted behind 1/4-screen AI Command Bar',
      'Bottom sheets & foldable dual-pane posture adaptation',
    ],
  },
  web: {
    id: 'web',
    label: 'Web',
    tagline: 'Matte studio clarity that inherits Desktop & Mobile behavior',
    designLanguage: 'Matte Studio Canvas + Responsive Inheritance',
    controlHeightPx: 34,
    touchTargetMinPx: 36,
    defaultDensity: 'comfortable',
    inputHighlights: [
      'Inherits Desktop precision on wide fine-pointer viewports',
      'Inherits Mobile sheets & AI bar on compact/touch screens',
      'Micro-dot studio matrices & electric accent contrast',
      'Zero-runtime StyleX atomic compilation',
    ],
  },
};
