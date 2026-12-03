import React, { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';

const styles = stylex.create({
  field: {
    display: 'inline-flex',
    alignItems: 'center',
    height: praxisVars.controlHeight,
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    userSelect: 'none',
    touchAction: 'none',
    minWidth: '88px',
  },
  fieldReset: {
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 0 0 2px rgba(59, 130, 246, 0.25)',
  },
  axisHandle: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingInline: '7px',
    height: '100%',
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
    borderRightWidth: '1px',
    borderRightStyle: 'solid',
    borderRightColor: praxisVars.borderSubtle,
    cursor: 'ew-resize',
    backgroundColor: praxisVars.surfacePanel,
  },
  input: {
    flex: 1,
    minWidth: 0,
    width: '46px',
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    paddingInline: '6px',
    textAlign: 'right',
  },
  unit: {
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
    paddingRight: '7px',
  },
});

export interface ScrubNumberFieldProps {
  axis?: string;
  value: number;
  defaultValue?: number;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  onChange: (next: number) => void;
}

/**
 * (NEW) Praxis ScrubNumberField: Precision numeric field inspired by Cinema 4D's
 * Position/Size/Rotation inputs (Images 3 & 4). Drag the axis handle horizontally
 * to scrub, hold Shift for 0.1× precision, or double-click to reset.
 */
export function ScrubNumberField({
  axis = 'X',
  value,
  defaultValue = 0,
  unit = 'cm',
  min = -999,
  max = 999,
  step = 1,
  onChange,
}: ScrubNumberFieldProps) {
  const { touchCapable } = usePraxisBehavior();
  const { justReset, resetHandlers } = useDoubleClickReset(defaultValue, onChange);
  const dragRef = useRef<{ startX: number; startVal: number } | null>(null);
  const [editing, setEditing] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startVal: value };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const factor = e.shiftKey ? 0.1 : 0.5;
    const raw = dragRef.current.startVal + dx * step * factor;
    const clamped = Math.min(max, Math.max(min, Number(raw.toFixed(1))));
    onChange(clamped);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <div
      {...stylex.props(styles.field, justReset && styles.fieldReset)}
      {...resetHandlers}
      title="Drag axis to scrub · Shift for fine · Double-click to reset"
      style={touchCapable ? { minHeight: 38 } : undefined}
    >
      <span
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...stylex.props(styles.axisHandle)}
      >
        {axis}
      </span>
      <input
        type="number"
        aria-label={`${axis} (${unit})`}
        value={value}
        step={step}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(max, Math.max(min, parsed)));
          }
        }}
        {...stylex.props(styles.input)}
      />
      {!editing && unit && <span {...stylex.props(styles.unit)}>{unit}</span>}
    </div>
  );
}
