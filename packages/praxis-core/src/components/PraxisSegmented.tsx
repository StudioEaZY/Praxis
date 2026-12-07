import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  group: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '3px',
    padding: '3px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  item: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontFamily: praxisVars.fontUi,
    fontSize: '12px',
    fontWeight: 500,
    paddingInline: '10px',
    height: '24px',
    borderRadius: praxisVars.radiusInner,
    cursor: 'pointer',
    transitionProperty: 'background-color, color, box-shadow',
    transitionDuration: '140ms',
  },
  itemTouch: {
    height: '36px',
    paddingInline: '14px',
    borderRadius: praxisVars.radiusControl,
    fontSize: '13px',
  },
  itemActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    boxShadow: '0 1px 3px rgba(0,0,0,0.16)',
  },
});

export interface PraxisSegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

export interface PraxisSegmentedProps<T extends string> {
  options: PraxisSegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}

/**
 * Behavioral Segmented Control: compact studio inspector tabs on Desktop (Images 3 & 4),
 * rounded tactile icon-or-label pill switcher on Mobile (Image 1).
 */
export function PraxisSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'Segmented choice',
}: PraxisSegmentedProps<T>) {
  const { density, touchCapable } = usePraxisBehavior();
  const isTouch = density === 'spacious' || touchCapable;

  return (
    <div role="radiogroup" aria-label={ariaLabel} {...stylex.props(styles.group)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            {...stylex.props(styles.item, isTouch && styles.itemTouch, active && styles.itemActive)}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
