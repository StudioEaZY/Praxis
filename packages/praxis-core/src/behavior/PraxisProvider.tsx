import React, { createContext, useContext, useMemo } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Theme } from '@astryxdesign/core/theme';
import {
  praxisThemes,
  type PraxisColorMode,
  type PraxisPlatform,
  type PraxisPosture,
} from '@praxis/themes';
import { praxisStylexThemes } from '@praxis/themes/stylexThemes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { mergeSx } from '../utils/mergeSx.ts';

const providerBaseStyles = stylex.create({
  root: {
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
  },
});

export type PraxisViewportClass = 'compact' | 'medium' | 'expanded';

export interface PraxisBehaviorProfile {
  platform: PraxisPlatform;
  effectiveBehaviorPlatform: 'desktop' | 'mobile';
  colorMode: PraxisColorMode;
  posture: PraxisPosture;
  touchCapable: boolean;
  viewportClass: PraxisViewportClass;
  density: 'compact' | 'comfortable' | 'spacious';
  controlHeightPx: number;
  touchTargetMinPx: number;
  showKeyboardHints: boolean;
  fineScrubModifier: 'Shift';
  resetGestureLabel: string;
  commandPresentation: 'docked-script' | 'ai-quarter-sheet' | 'split-foldable';
  dialogPresentation: 'modal' | 'bottom-sheet';
  sliderStyle: 'precision' | 'wave' | 'studio';
  colorPickerLayout: 'inspector-sliders' | 'dot-carousel' | 'hex-pills';
}

export interface PraxisContextValue extends PraxisBehaviorProfile {
  setPlatform?: (p: PraxisPlatform) => void;
  setColorMode?: (m: PraxisColorMode) => void;
  setPosture?: (posture: PraxisPosture) => void;
  setTouchCapable?: (t: boolean) => void;
}

const PraxisContext = createContext<PraxisContextValue>({
  platform: 'web',
  effectiveBehaviorPlatform: 'desktop',
  colorMode: 'dark',
  posture: 'flat',
  touchCapable: false,
  viewportClass: 'expanded',
  density: 'comfortable',
  controlHeightPx: 34,
  touchTargetMinPx: 36,
  showKeyboardHints: true,
  fineScrubModifier: 'Shift',
  resetGestureLabel: 'Double-click or Alt+Click to reset · Hold Shift for 10× fine scrub',
  commandPresentation: 'docked-script',
  dialogPresentation: 'modal',
  sliderStyle: 'studio',
  colorPickerLayout: 'hex-pills',
});

export interface PraxisProviderProps {
  platform?: PraxisPlatform;
  colorMode?: PraxisColorMode;
  posture?: PraxisPosture;
  touchCapable?: boolean;
  viewportClass?: PraxisViewportClass;
  onPlatformChange?: (p: PraxisPlatform) => void;
  onColorModeChange?: (m: PraxisColorMode) => void;
  onPostureChange?: (posture: PraxisPosture) => void;
  onTouchCapableChange?: (touch: boolean) => void;
  /** When true, wraps children in Astryx's <Theme>. Useful at root or isolated frames. */
  withAstryxTheme?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function PraxisProvider({
  platform = 'web',
  colorMode = 'dark',
  posture = 'flat',
  touchCapable,
  viewportClass = 'expanded',
  onPlatformChange,
  onColorModeChange,
  onPostureChange,
  onTouchCapableChange,
  withAstryxTheme = true,
  className,
  style,
  children,
}: PraxisProviderProps) {
  const resolvedTouch = touchCapable ?? platform === 'mobile';

  const value = useMemo<PraxisContextValue>(() => {
    const isWebMobileInherited =
      platform === 'web' && (viewportClass === 'compact' || (resolvedTouch && viewportClass !== 'expanded'));
    const effectiveBehaviorPlatform: 'desktop' | 'mobile' =
      platform === 'mobile' || isWebMobileInherited ? 'mobile' : 'desktop';

    const commandPresentation: PraxisBehaviorProfile['commandPresentation'] =
      posture === 'foldable'
        ? 'split-foldable'
        : effectiveBehaviorPlatform === 'mobile'
          ? 'ai-quarter-sheet'
          : 'docked-script';

    const density: PraxisBehaviorProfile['density'] =
      platform === 'desktop' ? 'compact' : platform === 'mobile' ? 'spacious' : 'comfortable';

    const controlHeightPx = platform === 'desktop' ? 26 : platform === 'mobile' ? 44 : 34;
    const touchTargetMinPx =
      platform === 'mobile' || resolvedTouch ? 44 : platform === 'desktop' ? 26 : 36;

    const showKeyboardHints = effectiveBehaviorPlatform === 'desktop' && !isWebMobileInherited;

    const resetGestureLabel =
      effectiveBehaviorPlatform === 'mobile'
        ? 'Double-tap control to reset · Multi-touch ready'
        : resolvedTouch
          ? 'Double-click/tap or Alt+Click to reset · Shift fine scrub + Multi-touch'
          : 'Double-click or Alt+Click to reset · Hold Shift for 10× fine scrub';

    const sliderStyle: PraxisBehaviorProfile['sliderStyle'] =
      platform === 'mobile' ? 'wave' : platform === 'desktop' ? 'precision' : 'studio';

    const colorPickerLayout: PraxisBehaviorProfile['colorPickerLayout'] =
      platform === 'mobile'
        ? 'dot-carousel'
        : platform === 'desktop'
          ? 'inspector-sliders'
          : 'hex-pills';

    return {
      platform,
      effectiveBehaviorPlatform,
      colorMode,
      posture,
      touchCapable: resolvedTouch,
      viewportClass,
      density,
      controlHeightPx,
      touchTargetMinPx,
      showKeyboardHints,
      fineScrubModifier: 'Shift',
      resetGestureLabel,
      commandPresentation,
      dialogPresentation: effectiveBehaviorPlatform === 'mobile' ? 'bottom-sheet' : 'modal',
      sliderStyle,
      colorPickerLayout,
      setPlatform: onPlatformChange,
      setColorMode: onColorModeChange,
      setPosture: onPostureChange,
      setTouchCapable: onTouchCapableChange,
    };
  }, [
    platform,
    colorMode,
    posture,
    resolvedTouch,
    viewportClass,
    onPlatformChange,
    onColorModeChange,
    onPostureChange,
    onTouchCapableChange,
  ]);

  const activeTheme = praxisStylexThemes[platform][colorMode];

  const inner = (
    <div
      data-praxis-platform={platform}
      data-praxis-mode={colorMode}
      data-praxis-posture={posture}
      data-praxis-touch={resolvedTouch ? 'true' : 'false'}
      {...mergeSx(
        stylex.props(activeTheme, providerBaseStyles.root),
        className,
        style,
      )}
    >
      {children}
    </div>
  );

  return (
    <PraxisContext.Provider value={value}>
      {withAstryxTheme ? (
        <Theme theme={praxisThemes[platform]} mode={colorMode}>
          {inner}
        </Theme>
      ) : (
        inner
      )}
    </PraxisContext.Provider>
  );
}

export function usePraxisContext(): PraxisContextValue {
  return useContext(PraxisContext);
}
