import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  row: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  track: {
    position: 'relative',
    width: '40px',
    height: '22px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    transitionProperty: 'background-color, border-color',
    transitionDuration: '160ms',
    padding: 0,
    cursor: 'pointer',
  },
  trackDesktop: {
    width: '32px',
    height: '18px',
    borderRadius: '4px',
  },
  trackMobile: {
    width: '50px',
    height: '28px',
    borderRadius: '9999px',
  },
  trackOn: {
    backgroundColor: praxisVars.accentPrimary,
    borderColor: praxisVars.accentPrimary,
  },
  thumb: {
    position: 'absolute',
    top: '2px',
    left: '2px',
    width: '16px',
    height: '16px',
    borderRadius: '9999px',
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.28)',
    transitionProperty: 'transform',
    transitionDuration: '160ms',
  },
  thumbDesktop: {
    width: '12px',
    height: '12px',
    borderRadius: '2px',
  },
  thumbMobile: {
    width: '22px',
    height: '22px',
  },
  label: {
    fontSize: '12.5px',
    color: praxisVars.textPrimary,
    fontWeight: 500,
  },
});

export interface PraxisSwitchProps {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

/**
 * Behavioral Switch: crisp rectangular pro toggle on Desktop,
 * spring-feel Material You / iOS pill on Mobile, and balanced capsule on Web.
 */
export function PraxisSwitch({ label, checked, onChange }: PraxisSwitchProps) {
  const { platform, touchCapable } = usePraxisBehavior();
  const isMobile = platform === 'mobile' || touchCapable;
  const isDesktop = platform === 'desktop' && !touchCapable;

  const translateX = isDesktop ? (checked ? 14 : 0) : isMobile ? (checked ? 22 : 0) : checked ? 18 : 0;

  return (
    <label {...stylex.props(styles.row)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        {...stylex.props(
          styles.track,
          isDesktop && styles.trackDesktop,
          isMobile && styles.trackMobile,
          checked && styles.trackOn,
        )}
      >
        <span
          {...stylex.props(
            styles.thumb,
            isDesktop && styles.thumbDesktop,
            isMobile && styles.thumbMobile,
          )}
          style={{ transform: `translateX(${translateX}px)` }}
        />
      </button>
      <span {...stylex.props(styles.label)}>{label}</span>
    </label>
  );
}
