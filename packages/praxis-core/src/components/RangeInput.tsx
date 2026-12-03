import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { ScrubNumberField } from './ScrubNumberField.tsx';

const styles = stylex.create({
  compactRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    width: '100%',
  },
  fullStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    width: '100%',
  },
  label: {
    fontSize: '12px',
    fontWeight: 500,
    color: praxisVars.textSecondary,
    flexShrink: 0,
  },
  pairGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '6px',
    width: '100%',
  },
  compactPair: {
    width: 'auto',
    minWidth: '164px',
    flex: '0 1 62%',
  },
});

export interface RangeInputProps {
  label?: string;
  value?: [number, number];
  defaultValue?: [number, number];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  layout?: 'compact' | 'full';
  startLabel?: string;
  endLabel?: string;
  onChange?: (next: [number, number]) => void;
}

/**
 * (NEW) Praxis RangeInput (modeled on Toolcraft RangeInputControl):
 * Dual start/end numeric range inputs built on atomic ScrubNumberField
 * with automatic min<=max clamping and compact vs full-width layouts.
 */
export function RangeInput({
  label = 'Range',
  value,
  defaultValue = [20, 80],
  min = 0,
  max = 1000,
  step = 1,
  unit = 'px',
  layout = 'compact',
  startLabel = 'Min',
  endLabel = 'Max',
  onChange,
}: RangeInputProps) {
  const [internal, setInternal] = useState<[number, number]>(defaultValue);
  const pair = value ?? internal;

  const commit = (next: [number, number]) => {
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const fields = (
    <div {...stylex.props(styles.pairGrid, layout === 'compact' && styles.compactPair)}>
      <ScrubNumberField
        axis={startLabel}
        value={pair[0]}
        defaultValue={defaultValue[0]}
        min={min}
        max={pair[1]}
        step={step}
        unit={unit}
        size="sm"
        fullWidth
        onChange={(nextStart) => commit([Math.min(nextStart, pair[1]), pair[1]])}
      />
      <ScrubNumberField
        axis={endLabel}
        value={pair[1]}
        defaultValue={defaultValue[1]}
        min={pair[0]}
        max={max}
        step={step}
        unit={unit}
        size="sm"
        fullWidth
        onChange={(nextEnd) => commit([pair[0], Math.max(nextEnd, pair[0])])}
      />
    </div>
  );

  if (layout === 'full') {
    return (
      <div {...stylex.props(styles.fullStack)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        {fields}
      </div>
    );
  }

  return (
    <div {...stylex.props(styles.compactRow)}>
      <span {...stylex.props(styles.label)}>{label}</span>
      {fields}
    </div>
  );
}
