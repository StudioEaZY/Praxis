import type { PraxisPlatform } from '@praxis/themes';

export type PraxisBuiltInPlatform = PraxisPlatform; // 'desktop' | 'mobile' | 'web'
export type PraxisPlatformId = PraxisBuiltInPlatform | (string & {});

export type PraxisInputModality = 'pointer-keyboard' | 'touch' | 'hybrid';
export type PraxisDensity = 'compact' | 'comfortable' | 'spacious';
export type PraxisFineScrubModifier = 'Shift' | 'Alt' | 'Meta' | 'None';
export type PraxisResetGesture = 'double-click' | 'alt-click' | 'double-tap' | 'both' | 'none';
export type PraxisCommandPresentation = 'docked-script' | 'ai-quarter-sheet' | 'split-foldable';
export type PraxisDialogPresentation = 'modal' | 'bottom-sheet';
export type PraxisButtonStyle = 'fluent-flat' | 'monochrome-studio' | 'm3-pill';
export type PraxisSwitchStyle = 'rectangular' | 'capsule' | 'm3-expressive';
export type PraxisSliderStyle = 'fluent-circle' | 'toolcraft-bar' | 'm3-thick' | 'wave';
export type PraxisColorPickerLayout = 'inspector-sliders' | 'dot-carousel' | 'hex-pills';

export interface PraxisBehaviorTraits {
  inputModality: PraxisInputModality;
  density: PraxisDensity;
  controlHeightPx: number;
  touchTargetMinPx: number;
  showKeyboardHints: boolean;
  fineScrubModifier: PraxisFineScrubModifier;
  resetGesture: PraxisResetGesture;
  commandPresentation: PraxisCommandPresentation;
  dialogPresentation: PraxisDialogPresentation;
  buttonStyle: PraxisButtonStyle;
  switchStyle: PraxisSwitchStyle;
  sliderStyle: PraxisSliderStyle;
  colorPickerLayout: PraxisColorPickerLayout;
  noiseIntensity: number; // 0 .. 1.5 multiplier on --praxis-noise-opacity
}

export interface PraxisPlatformTokenOverrides {
  accentPrimary?: string;
  accentSoft?: string;
  buttonPrimaryBg?: string;
  buttonPrimaryText?: string;
  radiusControl?: string;
  radiusPanel?: string;
  controlHeight?: string;
}

export interface PraxisPlatformDefinition {
  id: PraxisPlatformId;
  label: string;
  tagline: string;
  designLanguage: string;
  extends: PraxisBuiltInPlatform;
  behaviors: PraxisBehaviorTraits;
  tokenOverrides?: PraxisPlatformTokenOverrides;
  isCustom?: boolean;
}

export interface PraxisPlatformInput {
  id: string;
  label: string;
  tagline?: string;
  designLanguage?: string;
  extends: PraxisBuiltInPlatform;
  behaviors?: Partial<PraxisBehaviorTraits>;
  tokenOverrides?: PraxisPlatformTokenOverrides;
}

export const BUILT_IN_PLATFORMS: Record<PraxisBuiltInPlatform, PraxisPlatformDefinition> = {
  desktop: {
    id: 'desktop',
    label: 'Desktop',
    tagline: 'Windows Fluent 2 desktop ergonomics & flat tactile precision',
    designLanguage: 'Windows Fluent 2 (Desktop)',
    extends: 'desktop',
    behaviors: {
      inputModality: 'pointer-keyboard',
      density: 'compact',
      controlHeightPx: 32,
      touchTargetMinPx: 32,
      showKeyboardHints: true,
      fineScrubModifier: 'Shift',
      resetGesture: 'both',
      commandPresentation: 'docked-script',
      dialogPresentation: 'modal',
      buttonStyle: 'fluent-flat',
      switchStyle: 'rectangular',
      sliderStyle: 'fluent-circle',
      colorPickerLayout: 'inspector-sliders',
      noiseIntensity: 0.85,
    },
  },
  mobile: {
    id: 'mobile',
    label: 'Mobile',
    tagline: 'Material Design 3 (M3 Expressive) tonal warmth & tactile craft',
    designLanguage: 'Material Design 3 Expressive',
    extends: 'mobile',
    behaviors: {
      inputModality: 'touch',
      density: 'spacious',
      controlHeightPx: 44,
      touchTargetMinPx: 44,
      showKeyboardHints: false,
      fineScrubModifier: 'None',
      resetGesture: 'double-tap',
      commandPresentation: 'ai-quarter-sheet',
      dialogPresentation: 'bottom-sheet',
      buttonStyle: 'm3-pill',
      switchStyle: 'm3-expressive',
      sliderStyle: 'm3-thick',
      colorPickerLayout: 'dot-carousel',
      noiseIntensity: 1.0,
    },
  },
  web: {
    id: 'web',
    label: 'Web',
    tagline: 'Toolcraft × shadcn/ui precision with responsive platform inheritance',
    designLanguage: 'Toolcraft × shadcn/ui',
    extends: 'web',
    behaviors: {
      inputModality: 'hybrid',
      density: 'comfortable',
      controlHeightPx: 32,
      touchTargetMinPx: 36,
      showKeyboardHints: true,
      fineScrubModifier: 'Shift',
      resetGesture: 'both',
      commandPresentation: 'docked-script',
      dialogPresentation: 'modal',
      buttonStyle: 'monochrome-studio',
      switchStyle: 'capsule',
      sliderStyle: 'toolcraft-bar',
      colorPickerLayout: 'hex-pills',
      noiseIntensity: 0.9,
    },
  },
};

/**
 * Define a custom target platform (e.g. macOS Studio, Linux KDE, SteamOS, iPadOS, Foldable Pro)
 * by extending any built-in base (`desktop` | `mobile` | `web`) and mixing behavioral traits + tokens.
 */
export function definePraxisPlatform(input: PraxisPlatformInput): PraxisPlatformDefinition {
  const base = BUILT_IN_PLATFORMS[input.extends] ?? BUILT_IN_PLATFORMS.desktop;
  const cleanId =
    input.id
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-') || `custom-${Date.now()}`;
  return {
    id: cleanId,
    label: input.label.trim() || cleanId,
    tagline: input.tagline?.trim() || `Custom platform extending ${base.label}`,
    designLanguage: input.designLanguage?.trim() || `Custom (${base.label})`,
    extends: input.extends,
    behaviors: {
      ...base.behaviors,
      ...input.behaviors,
    },
    tokenOverrides: input.tokenOverrides,
    isCustom: true,
  };
}

export const SAMPLE_CUSTOM_PLATFORM_PRESETS: PraxisPlatformDefinition[] = [
  definePraxisPlatform({
    id: 'windows-11',
    label: 'Windows 11',
    tagline: 'Fluent 2 crisp desktop fills, rectangular switches & 4px geometry',
    designLanguage: 'Fluent 2 Native',
    extends: 'desktop',
    behaviors: {
      buttonStyle: 'fluent-flat',
      switchStyle: 'rectangular',
      sliderStyle: 'fluent-circle',
      colorPickerLayout: 'inspector-sliders',
      showKeyboardHints: true,
      density: 'compact',
    },
    tokenOverrides: {
      accentPrimary: '#0f6cbd',
      radiusControl: '4px',
      radiusPanel: '8px',
    },
  }),
  definePraxisPlatform({
    id: 'macos-sequoia',
    label: 'macOS Studio',
    tagline: 'Apple hybrid desktop: pill capsules + Liquid Glass sliders + Meta scrub',
    designLanguage: 'macOS / Liquid Glass Hybrid',
    extends: 'desktop',
    behaviors: {
      buttonStyle: 'm3-pill',
      switchStyle: 'capsule',
      sliderStyle: 'fluent-circle',
      colorPickerLayout: 'hex-pills',
      fineScrubModifier: 'Meta',
      showKeyboardHints: true,
      density: 'comfortable',
      noiseIntensity: 0.65,
    },
    tokenOverrides: {
      accentPrimary: '#0a84ff',
      buttonPrimaryBg: '#0a84ff',
      radiusControl: '8px',
      radiusPanel: '14px',
    },
  }),
  definePraxisPlatform({
    id: 'linux-kde',
    label: 'Linux KDE Plasma',
    tagline: 'Power-user studio density: Toolcraft bar sliders + monochrome actions',
    designLanguage: 'Breeze × Toolcraft',
    extends: 'desktop',
    behaviors: {
      buttonStyle: 'monochrome-studio',
      switchStyle: 'rectangular',
      sliderStyle: 'toolcraft-bar',
      colorPickerLayout: 'inspector-sliders',
      fineScrubModifier: 'Shift',
      density: 'compact',
      noiseIntensity: 0.5,
    },
    tokenOverrides: {
      accentPrimary: '#3daee9',
      buttonPrimaryBg: '#3daee9',
      radiusControl: '4px',
      radiusPanel: '6px',
    },
  }),
  definePraxisPlatform({
    id: 'steam-deck',
    label: 'Handheld / SteamOS',
    tagline: 'Hybrid pointer+touch gaming OS: spacious targets, wave sliders & quarter AI sheet',
    designLanguage: 'Handheld Hybrid UI',
    extends: 'mobile',
    behaviors: {
      inputModality: 'hybrid',
      buttonStyle: 'fluent-flat',
      switchStyle: 'm3-expressive',
      sliderStyle: 'wave',
      colorPickerLayout: 'dot-carousel',
      commandPresentation: 'ai-quarter-sheet',
      dialogPresentation: 'bottom-sheet',
      showKeyboardHints: true,
      density: 'spacious',
      noiseIntensity: 1.15,
    },
    tokenOverrides: {
      accentPrimary: '#1a9fff',
      buttonPrimaryBg: '#1a9fff',
      radiusControl: '10px',
      radiusPanel: '16px',
    },
  }),
];
