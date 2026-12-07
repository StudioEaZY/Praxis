import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Monitor, Smartphone, Globe, Columns2 } from 'lucide-react';
import {
  PraxisProvider,
  mergeSx,
  usePraxisBehavior,
  type PraxisBehaviorTraits,
  type PraxisPlatformDefinition,
  type PraxisPlatformId,
} from '@praxis/core';
import type { PraxisColorMode, PraxisPosture } from '@praxis/themes';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const styles = stylex.create({
  outer: {
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceStage,
    overflow: 'hidden',
    boxShadow: praxisVars.panelShadow,
  },
  chromeBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '14px',
    paddingBlock: '8px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
  },
  dots: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '9999px',
  },
  chromeTitle: {
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  stage: {
    padding: '18px',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: praxisVars.surfaceStage,
  },
  mobileShell: {
    width: '100%',
    maxWidth: '400px',
    borderRadius: '28px',
    borderWidth: '3px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceCanvas,
    padding: '14px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
  },
  foldableShell: {
    width: '100%',
    maxWidth: '760px',
    borderRadius: '22px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceCanvas,
    padding: '14px',
    position: 'relative',
  },
  fullShell: {
    width: '100%',
  },
});

export interface DeviceFrameProps {
  platform: PraxisPlatformId;
  colorMode: PraxisColorMode;
  posture: PraxisPosture;
  touchCapable?: boolean;
  customPlatforms?: Record<string, PraxisPlatformDefinition>;
  behaviorOverrides?: Partial<PraxisBehaviorTraits>;
  title?: string;
  stagePattern?: 'none' | 'dots' | 'grid';
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export function DeviceFrame({
  platform,
  colorMode,
  posture,
  touchCapable,
  customPlatforms,
  behaviorOverrides,
  title,
  stagePattern = 'none',
  headerRight,
  children,
}: DeviceFrameProps) {
  const parentBehavior = usePraxisBehavior();
  const mergedPlatforms = customPlatforms
    ? { ...parentBehavior.availablePlatforms, ...customPlatforms }
    : parentBehavior.availablePlatforms;

  const platformDef = mergedPlatforms[platform] ?? mergedPlatforms.web;
  const basePlatform = platformDef.extends;

  const Icon =
    posture === 'foldable'
      ? Columns2
      : basePlatform === 'desktop'
        ? Monitor
        : basePlatform === 'mobile'
          ? Smartphone
          : Globe;

  const isMobileBezel = basePlatform === 'mobile' && posture !== 'foldable';
  const isFoldableBezel = posture === 'foldable';

  return (
    <PraxisProvider
      platform={platform}
      colorMode={colorMode}
      posture={posture}
      touchCapable={touchCapable}
      customPlatforms={mergedPlatforms}
      behaviorOverrides={behaviorOverrides}
      viewportClass={isMobileBezel ? 'compact' : isFoldableBezel ? 'medium' : 'expanded'}
    >
      <div {...stylex.props(styles.outer)}>
        <div {...stylex.props(styles.chromeBar)}>
          <div {...stylex.props(styles.dots)}>
            <span {...stylex.props(styles.dot)} style={{ background: '#ff5f57' }} />
            <span {...stylex.props(styles.dot)} style={{ background: '#febc2e' }} />
            <span {...stylex.props(styles.dot)} style={{ background: '#28c840' }} />
          </div>
          <span {...stylex.props(styles.chromeTitle)}>
            <Icon size={13} />
            <span>
              {title ?? `praxis-${platformDef.id}`} · {colorMode}
              {posture === 'foldable' ? ' · foldable' : ''}
            </span>
          </span>
          {headerRight ?? (
            <span style={{ fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
              {platformDef.designLanguage}
            </span>
          )}
        </div>

        <div
          {...mergeSx(
            stylex.props(styles.stage),
            stagePattern === 'grid'
              ? 'praxis-grid-pattern'
              : stagePattern === 'dots'
                ? 'praxis-dot-matrix'
                : undefined,
          )}
        >
          <div
            {...stylex.props(
              isMobileBezel
                ? styles.mobileShell
                : isFoldableBezel
                  ? styles.foldableShell
                  : styles.fullShell,
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </PraxisProvider>
  );
}
