import type { ReactNode } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  dividerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
  },
  dividerLineH: {
    flex: 1,
    height: '1px',
    backgroundColor: praxisVars.borderSubtle,
  },
  dividerLineV: {
    width: '1px',
    alignSelf: 'stretch',
    minHeight: '20px',
    backgroundColor: praxisVars.borderSubtle,
  },
  dividerLabel: {
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
    whiteSpace: 'nowrap',
  },
  aspectOuter: {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  centerBase: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  srOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
    borderWidth: 0,
  },
  srDebug: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: '4px',
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
  },
});

export interface PraxisDividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

/**
 * Adaptive Divider Atom (Batch 3): hairline rule with optional inline monospace/UI caption.
 */
export function PraxisDivider({ orientation = 'horizontal', label }: PraxisDividerProps) {
  if (orientation === 'vertical') {
    return <span role="separator" aria-orientation="vertical" {...stylex.props(styles.dividerLineV)} />;
  }

  return (
    <div role="separator" aria-orientation="horizontal" {...stylex.props(styles.dividerRow)}>
      <span {...stylex.props(styles.dividerLineH)} />
      {label && <span {...stylex.props(styles.dividerLabel)}>{label}</span>}
      {label && <span {...stylex.props(styles.dividerLineH)} />}
    </div>
  );
}

export interface PraxisAspectRatioProps {
  ratio?: number;
  radius?: string;
  children: ReactNode;
}

/**
 * Adaptive AspectRatio Atom (Batch 3) framing media/canvas containers at platform-native corners.
 */
export function PraxisAspectRatio({ ratio = 16 / 9, radius, children }: PraxisAspectRatioProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <div
      {...stylex.props(styles.aspectOuter)}
      style={{
        aspectRatio: String(ratio),
        borderRadius: radius ?? (isMobile ? '12px' : isDesktop ? '4px' : '6px'),
      }}
    >
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </div>
    </div>
  );
}

export interface PraxisCenterProps {
  inline?: boolean;
  minHeight?: number | string;
  children: ReactNode;
}

/**
 * Adaptive Center layout Atom (Batch 3).
 */
export function PraxisCenter({ inline = false, minHeight, children }: PraxisCenterProps) {
  return (
    <div
      {...stylex.props(styles.centerBase)}
      style={{
        display: inline ? 'inline-flex' : 'flex',
        minHeight,
      }}
    >
      {children}
    </div>
  );
}

export interface PraxisVisuallyHiddenProps {
  debugReveal?: boolean;
  children: ReactNode;
}

/**
 * Adaptive VisuallyHidden accessibility Atom (Batch 3).
 * Set `debugReveal` inside documentation previews to visualize screen-reader-only text.
 */
export function PraxisVisuallyHidden({ debugReveal = false, children }: PraxisVisuallyHiddenProps) {
  if (debugReveal) {
    return (
      <span {...stylex.props(styles.srDebug)}>
        <span>SR-ONLY:</span>
        <span>{children}</span>
      </span>
    );
  }
  return <span {...stylex.props(styles.srOnly)}>{children}</span>;
}
