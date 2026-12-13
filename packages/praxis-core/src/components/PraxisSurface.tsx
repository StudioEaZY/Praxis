import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  base: {
    flexShrink: 0,
    backgroundColor: praxisVars.surfacePanel,
    backgroundImage: praxisVars.panelGradient,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    borderRadius: praxisVars.radiusPanel,
    boxShadow: praxisVars.panelShadow,
    transitionProperty: 'border-radius, box-shadow, background-color',
    transitionDuration: '180ms',
  },
  elevated: {
    backgroundColor: praxisVars.surfaceElevated,
  },
  inset: {
    backgroundColor: praxisVars.surfaceInset,
    backgroundImage: 'none',
    boxShadow: 'none',
  },
  padNone: {
    padding: 0,
  },
  padSm: {
    padding: '10px',
  },
  padMd: {
    padding: '16px',
  },
  padLg: {
    padding: '22px',
  },
});

export interface PraxisSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'panel' | 'elevated' | 'inset';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  noise?: boolean;
  children: React.ReactNode;
}

/**
 * Canonical Praxis Surface container:
 * Automatically applies the active platform's `surfacePanel`, `panelGradient`,
 * `backdropFilter`, `radiusPanel`, `panelShadow`, and calibrated `.praxis-noise-subtle` grain.
 */
export function PraxisSurface({
  variant = 'panel',
  padding = 'md',
  noise = true,
  className,
  style,
  children,
  ...rest
}: PraxisSurfaceProps) {
  const padStyle =
    padding === 'none'
      ? styles.padNone
      : padding === 'sm'
        ? styles.padSm
        : padding === 'lg'
          ? styles.padLg
          : styles.padMd;

  const extraClasses = [noise && variant !== 'inset' ? 'praxis-noise-subtle' : undefined, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      {...rest}
      {...mergeSx(
        stylex.props(
          styles.base,
          variant === 'elevated' && styles.elevated,
          variant === 'inset' && styles.inset,
          padStyle,
        ),
        extraClasses || undefined,
      )}
      style={style}
    >
      {children}
    </div>
  );
}
