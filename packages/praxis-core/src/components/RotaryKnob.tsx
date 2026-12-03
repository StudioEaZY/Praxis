import React, { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  container: {
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    userSelect: 'none',
    touchAction: 'none',
  },
  dialShell: {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    cursor: 'ns-resize',
  },
  knobBody: {
    position: 'relative',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 4px 12px rgba(0,0,0,0.22), inset 0 1px 1px rgba(255,255,255,0.65)',
    display: 'grid',
    placeItems: 'center',
    transitionProperty: 'box-shadow',
    transitionDuration: '140ms',
  },
  knobReset: {
    boxShadow: '0 0 0 4px rgba(217, 70, 143, 0.35), inset 0 1px 1px rgba(255,255,255,0.65)',
  },
  pointerMark: {
    position: 'absolute',
    top: '6px',
    width: '3px',
    height: '8px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
  },
  resetPill: {
    fontSize: '10px',
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '4px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
});

export interface RotaryKnobProps {
  label?: string;
  value: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  size?: number;
  unit?: string;
  onChange: (val: number) => void;
}

/**
 * (NEW) Praxis RotaryKnob: Tactile dial inspired by Image 1's brushed metallic noise knob
 * surrounded by a radial dot ring. Supports vertical drag, Shift fine scrubbing, and double-click to reset.
 */
export function RotaryKnob({
  label = 'Intensity',
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  size = 64,
  unit = '%',
  onChange,
}: RotaryKnobProps) {
  const { touchCapable } = usePraxisBehavior();
  const resolvedSize = touchCapable ? Math.max(size, 68) : size;
  const { justReset, resetHandlers } = useDoubleClickReset(defaultValue, onChange);
  const dragRef = useRef<{ startY: number; startVal: number } | null>(null);
  const [fineActive, setFineActive] = useState(false);

  const ratio = (value - min) / Math.max(1, max - min);
  const angle = -135 + ratio * 270;
  const dotsCount = 20;
  const activeDots = Math.round(ratio * dotsCount);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startY: e.clientY, startVal: value };
    setFineActive(e.shiftKey);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    setFineActive(e.shiftKey);
    const dy = dragRef.current.startY - e.clientY;
    const sensitivity = e.shiftKey ? 0.12 : 0.65;
    const next = Math.min(max, Math.max(min, Math.round(dragRef.current.startVal + dy * sensitivity)));
    onChange(next);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      dragRef.current = null;
      setFineActive(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const ringBox = resolvedSize + 24;
  const center = ringBox / 2;
  const dotRadius = resolvedSize / 2 + 7;

  return (
    <div {...stylex.props(styles.container)} {...resetHandlers} title="Drag vertically · Double-click to reset">
      <div
        role="slider"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...stylex.props(styles.dialShell)}
        style={{ width: ringBox, height: ringBox }}
      >
        <svg width={ringBox} height={ringBox} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {Array.from({ length: dotsCount }).map((_, i) => {
            const deg = -225 + (i / (dotsCount - 1)) * 270;
            const rad = (deg * Math.PI) / 180;
            const cx = center + Math.cos(rad) * dotRadius;
            const cy = center + Math.sin(rad) * dotRadius;
            const isLit = i <= activeDots;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={isLit ? 2.2 : 1.7}
                fill={isLit ? 'var(--praxis-accent-primary)' : 'var(--praxis-border-strong)'}
                opacity={isLit ? 0.95 : 0.55}
              />
            );
          })}
        </svg>

        <div
          {...mergeSx(stylex.props(styles.knobBody, justReset && styles.knobReset), 'praxis-noise-metallic', {
            width: resolvedSize,
            height: resolvedSize,
            transform: `rotate(${angle}deg)`,
          })}
        >
          <span {...stylex.props(styles.pointerMark)} />
        </div>
      </div>

      <div {...stylex.props(styles.metaRow)}>
        <span>
          {label}: <strong>{value}{unit}</strong>
        </span>
        {justReset && <span {...stylex.props(styles.resetPill)}>Reset</span>}
        {fineActive && <span {...stylex.props(styles.resetPill)}>Fine</span>}
      </div>
    </div>
  );
}
