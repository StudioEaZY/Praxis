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
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
    maxWidth: '240px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '6px',
    width: '100%',
  },
  cell: {
    height: '36px',
    width: '100%',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    outline: 'none',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '120ms',
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
      borderColor: praxisVars.borderStrong,
    },
  },
  cellTouch: {
    height: '44px',
  },
  cellActive: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.textPrimary,
    boxShadow: 'inset 0 0 0 1px var(--praxis-border-strong)',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.textMuted,
    transitionProperty: 'transform, background-color',
    transitionDuration: '120ms',
  },
  dotActive: {
    width: '8px',
    height: '8px',
    transform: 'scale(1.15)',
    backgroundColor: praxisVars.textPrimary,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
});

export interface AnchorGridProps {
  value: AnchorPoint;
  onChange: (next: AnchorPoint) => void;
  label?: string;
}

/**
 * (NEW) Praxis AnchorGrid (modeled directly on Toolcraft AnchorGridControl):
 * Full-width 3×3 alignment cell grid with 36px tactile tiles and scaled center origin dot.
 */
export function AnchorGrid({ value, onChange, label = 'Anchor Origin' }: AnchorGridProps) {
  const { touchCapable } = usePraxisBehavior();

  return (
    <div {...stylex.props(styles.wrap)}>
      <div role="radiogroup" aria-label={label} {...stylex.props(styles.grid)}>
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
      <div {...stylex.props(styles.footer)}>
        <span>Origin</span>
        <span style={{ color: 'var(--praxis-text-secondary)' }}>{value}</span>
      </div>
    </div>
  );
}
