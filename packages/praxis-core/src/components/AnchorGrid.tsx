import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

export type AnchorPoint =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

const ANCHORS: AnchorPoint[] = [
  'top-left',
  'top-center',
  'top-right',
  'middle-left',
  'center',
  'middle-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const styles = stylex.create({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '4px',
    padding: '6px',
    width: '96px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  gridTouch: {
    width: '126px',
    gap: '6px',
    padding: '8px',
  },
  cell: {
    height: '24px',
    borderRadius: '5px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  cellTouch: {
    height: '34px',
  },
  cellActive: {
    backgroundColor: praxisVars.accentSoft,
    borderColor: praxisVars.accentPrimary,
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.textMuted,
  },
  dotActive: {
    width: '10px',
    height: '10px',
    backgroundColor: praxisVars.accentPrimary,
  },
});

export interface AnchorGridProps {
  value: AnchorPoint;
  onChange: (next: AnchorPoint) => void;
  label?: string;
}

/**
 * (NEW) Praxis AnchorGrid (modeled on Toolcraft AnchorGridControl):
 * 3×3 transform origin / alignment grid with full arrow-key navigation.
 */
export function AnchorGrid({ value, onChange, label = 'Anchor Origin' }: AnchorGridProps) {
  const { touchCapable } = usePraxisBehavior();

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
      <div role="radiogroup" aria-label={label} {...stylex.props(styles.grid, touchCapable && styles.gridTouch)}>
        {ANCHORS.map((anchor, idx) => {
          const active = anchor === value;
          return (
            <button
              key={anchor}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={anchor}
              onClick={() => onChange(anchor)}
              onKeyDown={(e) => {
                let nextIdx = idx;
                if (e.key === 'ArrowRight') nextIdx = (idx + 1) % 9;
                else if (e.key === 'ArrowLeft') nextIdx = (idx + 8) % 9;
                else if (e.key === 'ArrowDown') nextIdx = (idx + 3) % 9;
                else if (e.key === 'ArrowUp') nextIdx = (idx + 6) % 9;
                else return;
                e.preventDefault();
                onChange(ANCHORS[nextIdx]);
              }}
              {...stylex.props(
                styles.cell,
                touchCapable && styles.cellTouch,
                active && styles.cellActive,
              )}
            >
              <span {...stylex.props(styles.dot, active && styles.dotActive)} />
            </button>
          );
        })}
      </div>
      <span style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-secondary)' }}>
        {value}
      </span>
    </div>
  );
}
