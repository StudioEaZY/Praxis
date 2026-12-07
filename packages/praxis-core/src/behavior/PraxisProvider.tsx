import React, { createContext, useContext, useMemo } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Theme } from '@astryxdesign/core/theme';
import {
  praxisThemes,
  type PraxisColorMode,
  type PraxisPosture,
} from '@praxis/themes';
import { praxisStylexThemes } from '@praxis/themes/stylexThemes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { mergeSx } from '../utils/mergeSx.ts';
import {
  BUILT_IN_PLATFORMS,
  type PraxisBehaviorTraits,
  type PraxisBuiltInPlatform,
  type PraxisPlatformDefinition,
  type PraxisPlatformId,
} from './platformRegistry.ts';

const providerBaseStyles = stylex.create({
  root: {
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
  },
});

export type PraxisViewportClass = 'compact' | 'medium' | 'expanded';

export interface PraxisBehaviorProfile extends PraxisBehaviorTraits {
  platform: PraxisPlatformId;
  basePlatform: PraxisBuiltInPlatform;
  effectiveBehaviorPlatform: 'desktop' | 'mobile';
  colorMode: PraxisColorMode;
  posture: PraxisPosture;
  touchCapable: boolean;
  viewportClass: PraxisViewportClass;
  resetGestureLabel: string;
}

export interface PraxisContextValue extends PraxisBehaviorProfile {
  activePlatformDef: PraxisPlatformDefinition;
  availablePlatforms: Record<string, PraxisPlatformDefinition>;
  setPlatform?: (p: PraxisPlatformId) => void;
  setColorMode?: (m: PraxisColorMode) => void;
  setPosture?: (posture: PraxisPosture) => void;
  setTouchCapable?: (t: boolean) => void;
}

const DEFAULT_WEB_DEF = BUILT_IN_PLATFORMS.web;

const PraxisContext = createContext<PraxisContextValue>({
  platform: 'web',
  basePlatform: 'web',
  effectiveBehaviorPlatform: 'desktop',
  colorMode: 'dark',
  posture: 'flat',
  touchCapable: false,
  viewportClass: 'expanded',
  ...DEFAULT_WEB_DEF.behaviors,
  resetGestureLabel: 'Double-click or Alt+Click to reset · Hold Shift for 10× fine scrub',
  activePlatformDef: DEFAULT_WEB_DEF,
  availablePlatforms: BUILT_IN_PLATFORMS,
});

function formatResetLabel(
  gesture: PraxisBehaviorTraits['resetGesture'],
  modifier: PraxisBehaviorTraits['fineScrubModifier'],
  touch: boolean,
): string {
  const parts: string[] = [];
  if (gesture === 'both') {
    parts.push(touch ? 'Double-click/tap or Alt+Click to reset' : 'Double-click or Alt+Click to reset');
  } else if (gesture === 'double-click') {
    parts.push('Double-click to reset');
  } else if (gesture === 'double-tap') {
    parts.push('Double-tap control to reset');
  } else if (gesture === 'alt-click') {
    parts.push('Alt+Click to reset');
  } else {
    parts.push('Reset gesture disabled');
  }

  if (modifier !== 'None') {
    parts.push(`Hold ${modifier} for 10× fine scrub`);
  } else if (touch) {
    parts.push('Multi-touch capture ready');
  }
  return parts.join(' · ');
}

export interface PraxisProviderProps {
  platform?: PraxisPlatformId;
  colorMode?: PraxisColorMode;
  posture?: PraxisPosture;
  touchCapable?: boolean;
  viewportClass?: PraxisViewportClass;
  customPlatforms?: Record<string, PraxisPlatformDefinition>;
  behaviorOverrides?: Partial<PraxisBehaviorTraits>;
  onPlatformChange?: (p: PraxisPlatformId) => void;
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
  customPlatforms,
  behaviorOverrides,
  onPlatformChange,
  onColorModeChange,
  onPostureChange,
  onTouchCapableChange,
  withAstryxTheme = true,
  className,
  style,
  children,
}: PraxisProviderProps) {
  const availablePlatforms = useMemo<Record<string, PraxisPlatformDefinition>>(
    () => ({ ...BUILT_IN_PLATFORMS, ...(customPlatforms ?? {}) }),
    [customPlatforms],
  );

  const platformDef = availablePlatforms[platform] ?? BUILT_IN_PLATFORMS.web;
  const basePlatform: PraxisBuiltInPlatform = platformDef.extends;
  const resolvedTouch =
    touchCapable ?? (platformDef.behaviors.inputModality === 'touch');

  const value = useMemo<PraxisContextValue>(() => {
    const isWebMobileInherited =
      platform === 'web' && (viewportClass === 'compact' || (resolvedTouch && viewportClass !== 'expanded'));

    const effectiveBehaviorPlatform: 'desktop' | 'mobile' =
      basePlatform === 'mobile' || isWebMobileInherited ? 'mobile' : 'desktop';

    const baseTraits = platformDef.behaviors;

    // Inherit mobile ergonomics on compact/touch Web automatically unless user explicitly overrode traits
    const adaptedForWebTouch: Partial<PraxisBehaviorTraits> = isWebMobileInherited
      ? {
          dialogPresentation: 'bottom-sheet',
          showKeyboardHints: false,
          touchTargetMinPx: Math.max(44, baseTraits.touchTargetMinPx),
        }
      : {};

    const postureTrait: Partial<PraxisBehaviorTraits> =
      posture === 'foldable' ? { commandPresentation: 'split-foldable' } : {};

    const mergedTraits: PraxisBehaviorTraits = {
      ...baseTraits,
      ...adaptedForWebTouch,
      ...postureTrait,
      ...(behaviorOverrides ?? {}),
    };

    const resetGestureLabel = formatResetLabel(
      mergedTraits.resetGesture,
      mergedTraits.fineScrubModifier,
      resolvedTouch,
    );

    return {
      platform: platformDef.id,
      basePlatform,
      effectiveBehaviorPlatform,
      colorMode,
      posture,
      touchCapable: resolvedTouch,
      viewportClass,
      ...mergedTraits,
      resetGestureLabel,
      activePlatformDef: platformDef,
      availablePlatforms,
      setPlatform: onPlatformChange,
      setColorMode: onColorModeChange,
      setPosture: onPostureChange,
      setTouchCapable: onTouchCapableChange,
    };
  }, [
    platform,
    platformDef,
    basePlatform,
    colorMode,
    posture,
    resolvedTouch,
    viewportClass,
    behaviorOverrides,
    availablePlatforms,
    onPlatformChange,
    onColorModeChange,
    onPostureChange,
    onTouchCapableChange,
  ]);

  const activeTheme = praxisStylexThemes[basePlatform][colorMode];

  const customTokenStyle: Record<string, string | number> = {
    '--praxis-noise-scale': String(value.noiseIntensity),
  };
  if (platformDef.tokenOverrides?.accentPrimary) {
    customTokenStyle['--praxis-accent-primary'] = platformDef.tokenOverrides.accentPrimary;
    customTokenStyle['--praxis-slider-fill-bg'] = platformDef.tokenOverrides.accentPrimary;
  }
  if (platformDef.tokenOverrides?.accentSoft) {
    customTokenStyle['--praxis-accent-soft'] = platformDef.tokenOverrides.accentSoft;
  }
  if (platformDef.tokenOverrides?.buttonPrimaryBg) {
    customTokenStyle['--praxis-button-primary-bg'] = platformDef.tokenOverrides.buttonPrimaryBg;
  }
  if (platformDef.tokenOverrides?.buttonPrimaryText) {
    customTokenStyle['--praxis-button-primary-text'] = platformDef.tokenOverrides.buttonPrimaryText;
  }
  if (platformDef.tokenOverrides?.radiusControl) {
    customTokenStyle['--praxis-radius-control'] = platformDef.tokenOverrides.radiusControl;
  }
  if (platformDef.tokenOverrides?.radiusPanel) {
    customTokenStyle['--praxis-radius-panel'] = platformDef.tokenOverrides.radiusPanel;
  }
  if (platformDef.tokenOverrides?.controlHeight) {
    customTokenStyle['--praxis-control-height'] = platformDef.tokenOverrides.controlHeight;
  }

  const inner = (
    <div
      data-praxis-platform={basePlatform}
      data-praxis-platform-id={platformDef.id}
      data-praxis-mode={colorMode}
      data-praxis-posture={posture}
      data-praxis-touch={resolvedTouch ? 'true' : 'false'}
      {...mergeSx(
        stylex.props(activeTheme, providerBaseStyles.root),
        className,
        { ...(customTokenStyle as React.CSSProperties), ...style },
      )}
    >
      {children}
    </div>
  );

  return (
    <PraxisContext.Provider value={value}>
      {withAstryxTheme ? (
        <Theme theme={praxisThemes[basePlatform]} mode={colorMode}>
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
