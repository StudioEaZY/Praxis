import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  group: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '2px',
  },
  cap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '18px',
    height: '18px',
    paddingInline: '5px',
    borderRadius: praxisVars.radiusInner,
    fontFamily: praxisVars.fontMono,
    fontSize: '10.5px',
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: '0.01em',
    userSelect: 'none',
  },
  neutral: {
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  onPrimary: {
    backgroundColor: 'rgba(128, 128, 138, 0.2)',
    color: 'inherit',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(128, 128, 138, 0.28)',
  },
  touchHint: {
    display: 'inline-flex',
    alignItems: 'center',
    paddingInline: '7px',
    paddingBlock: '2px',
    borderRadius: praxisVars.radiusPill,
    fontSize: '10.5px',
    fontWeight: 600,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    letterSpacing: '0.01em',
  },
  touchHintOnPrimary: {
    backgroundColor: 'rgba(128, 128, 138, 0.22)',
    color: 'inherit',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(255, 255, 255, 0.28)',
  },
});

const KEY_GLYPHS: Record<string, string> = {
  mod: '⌘',
  meta: '⌘',
  ctrl: 'Ctrl',
  alt: 'Alt',
  shift: '⇧',
  enter: '↵',
  return: '↵',
  esc: 'Esc',
  escape: 'Esc',
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
  plus: '+',
};

export interface PraxisKbdProps {
  keys: string | string[];
  tone?: 'neutral' | 'onPrimary';
  touchFallback?: string;
  hideOnMobile?: boolean;
}

/**
 * Refined shadcn/ui × Toolcraft shortcut pill:
 * Renders sleek inline keycaps on Desktop and wide Web, and adapts or hides on Mobile.
 */
export function PraxisKbd({
  keys,
  tone = 'neutral',
  touchFallback,
  hideOnMobile = true,
}: PraxisKbdProps) {
  const { showKeyboardHints } = usePraxisBehavior();

  if (!showKeyboardHints) {
    if (hideOnMobile && !touchFallback) return null;
    if (!touchFallback) return null;
    return (
      <span {...stylex.props(styles.touchHint, tone === 'onPrimary' && styles.touchHintOnPrimary)}>
        {touchFallback}
      </span>
    );
  }

  const tokens = (Array.isArray(keys) ? keys : keys.split('+'))
    .map((k) => k.trim())
    .filter(Boolean)
    .map((k) => KEY_GLYPHS[k.toLowerCase()] ?? k.toUpperCase());

  return (
    <span {...stylex.props(styles.group)}>
      {tokens.map((tok, i) => (
        <kbd
          key={`${tok}-${i}`}
          {...stylex.props(styles.cap, tone === 'onPrimary' ? styles.onPrimary : styles.neutral)}
        >
          {tok}
        </kbd>
      ))}
    </span>
  );
}
