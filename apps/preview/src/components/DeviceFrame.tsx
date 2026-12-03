import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Monitor, Smartphone, Globe, Columns2 } from 'lucide-react';
import { PraxisProvider, mergeSx } from '@praxis/core';
import type { PraxisColorMode, PraxisPlatform, PraxisPosture } from '@praxis/themes';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const styles = stylex.create({
  outer: {
    borderRadius: '14px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceCanvas,
    overflow: 'hidden',
    boxShadow: praxisVars.panelShadow,
  },
  chromeBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '12px',
    paddingBlock: '8px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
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
    padding: '16px',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: praxisVars.surfaceCanvas,
  },
  mobileShell: {
    width: '100%',
    maxWidth: '390px',
    borderRadius: '30px',
    borderWidth: '4px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceCanvas,
    padding: '14px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
  },
  foldableShell: {
    width: '100%',
    maxWidth: '720px',
    borderRadius: '24px',
    borderWidth: '3px',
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
  platform: PraxisPlatform;
  colorMode: PraxisColorMode;
  posture: PraxisPosture;
  touchCapable?: boolean;
  title?: string;
  children: React.ReactNode;
}

export function DeviceFrame({
  platform,
  colorMode,
  posture,
  touchCapable,
  title,
  children,
}: DeviceFrameProps) {
  const Icon =
    posture === 'foldable'
      ? Columns2
      : platform === 'desktop'
        ? Monitor
        : platform === 'mobile'
          ? Smartphone
          : Globe;

  const isMobileBezel = platform === 'mobile' && posture !== 'foldable';
  const isFoldableBezel = posture === 'foldable';

  return (
    <PraxisProvider
      platform={platform}
      colorMode={colorMode}
      posture={posture}
      touchCapable={touchCapable}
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
              {title ?? `praxis-${platform}`} · {colorMode}
              {posture === 'foldable' ? ' · foldable' : ''}
            </span>
          </span>
          <span style={{ fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
            {platform === 'mobile' ? '390px Touch' : posture === 'foldable' ? 'Dual Hinge' : 'Studio'}
          </span>
        </div>

        <div {...mergeSx(stylex.props(styles.stage), platform === 'desktop' ? 'praxis-grid-pattern' : undefined)}>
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
