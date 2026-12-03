import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Kbd as AstryxKbd } from '@astryxdesign/core/Kbd';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  touchHint: {
    display: 'inline-flex',
    alignItems: 'center',
    paddingInline: '6px',
    paddingBlock: '2px',
    borderRadius: '9999px',
    fontSize: '10px',
    fontWeight: 600,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    letterSpacing: '0.02em',
  },
  desktopKey: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '3px',
    fontFamily: praxisVars.fontMono,
  },
});

export interface PraxisKbdProps {
  keys: string | string[];
  touchFallback?: string;
  hideOnMobile?: boolean;
}

/**
 * Behavioral Kbd wrapper: renders crisp Astryx <Kbd> keycaps on Desktop and wide Web,
 * and either hides gracefully or renders a compact touch-gesture pill on Mobile.
 */
export function PraxisKbd({ keys, touchFallback, hideOnMobile = true }: PraxisKbdProps) {
  const { showKeyboardHints } = usePraxisBehavior();

  if (!showKeyboardHints) {
    if (hideOnMobile && !touchFallback) return null;
    if (!touchFallback) return null;
    return <span {...stylex.props(styles.touchHint)}>{touchFallback}</span>;
  }

  const normalizedKeys = Array.isArray(keys) ? keys.join('+') : keys;

  return (
    <span {...stylex.props(styles.desktopKey)}>
      <AstryxKbd keys={normalizedKeys} />
    </span>
  );
}
