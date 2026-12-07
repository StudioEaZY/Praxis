import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check } from 'lucide-react';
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
    width: '36px',
    height: '20px',
    borderRadius: praxisVars.radiusPill,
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
    width: '36px',
    height: '18px',
    borderRadius: '4px',
  },
  trackMobile: {
    width: '52px',
    height: '32px',
    borderRadius: praxisVars.radiusPill,
    borderWidth: '2px',
  },
  trackOn: {
    backgroundColor: praxisVars.accentPrimary,
    borderColor: praxisVars.accentPrimary,
  },
  thumb: {
    position: 'absolute',
    top: '50%',
    left: '2px',
    width: '14px',
    height: '14px',
    borderRadius: praxisVars.radiusPill,
    backgroundColor: '#ffffff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.32)',
    transitionProperty: 'transform, width, height, background-color',
    transitionDuration: '160ms',
    display: 'grid',
    placeItems: 'center',
  },
  thumbDesktop: {
    width: '12px',
    height: '12px',
    borderRadius: '2px',
    left: '2px',
    boxShadow: 'none',
  },
  thumbMobileOff: {
    left: '6px',
    width: '16px',
    height: '16px',
    backgroundColor: praxisVars.textSecondary,
  },
  thumbMobileOn: {
    left: '4px',
    width: '24px',
    height: '24px',
    backgroundColor: praxisVars.accentContrast,
    color: praxisVars.accentPrimary,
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
 * Behavioral Switch:
 * - Desktop: Fluent 2 × Liquid Glass 34×18 stadium toggle
 * - Mobile: Material Design 3 Expressive 52×32 toggle with expanding thumb + check mark
 * - Web: Toolcraft × shadcn/ui 36×20 crisp switch
 */
export function PraxisSwitch({ label, checked, onChange }: PraxisSwitchProps) {
  const { switchStyle } = usePraxisBehavior();
  const [hovered, setHovered] = useState(false);
  const isMobile = switchStyle === 'm3-expressive';
  const isDesktop = switchStyle === 'rectangular';

  const translateX = isDesktop ? (checked ? 18 : 0) : isMobile ? (checked ? 20 : 0) : checked ? 16 : 0;
  const thumbScale = hovered ? (isMobile ? 1.09 : 1.15) : 1;

  return (
    <label
      {...stylex.props(styles.row)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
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
            isMobile && (checked ? styles.thumbMobileOn : styles.thumbMobileOff),
          )}
          style={{
            transform: `translate(${translateX}px, -50%) scale(${thumbScale})`,
            boxShadow: hovered && isMobile ? '0 0 0 6px var(--praxis-accent-soft)' : undefined,
          }}
        >
          {isMobile && checked && <Check size={13} strokeWidth={3} />}
        </span>
      </button>
      <span {...stylex.props(styles.label)}>{label}</span>
    </label>
  );
}
