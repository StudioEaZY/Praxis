import React, { useRef } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    userSelect: 'none',
    touchAction: 'none',
  },
  pad: {
    position: 'relative',
    width: '100%',
    aspectRatio: '1 / 1',
    minHeight: '168px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    cursor: 'crosshair',
    overflow: 'hidden',
  },
  axisX: {
    position: 'absolute',
    left: '8px',
    right: '8px',
    top: '50%',
    height: '1px',
    backgroundColor: praxisVars.borderSubtle,
    pointerEvents: 'none',
  },
  axisY: {
    position: 'absolute',
    top: '8px',
    bottom: '8px',
    left: '50%',
    width: '1px',
    backgroundColor: praxisVars.borderSubtle,
    pointerEvents: 'none',
  },
  puck: {
    position: 'absolute',
    width: '14px',
    height: '14px',
    borderRadius: '9999px',
    backgroundColor: '#ffffff',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
  },
  puckReset: {
    boxShadow: '0 0 0 6px rgba(193, 255, 0, 0.35)',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
  },
  badge: {
    fontSize: '10px',
    paddingInline: '6px',
    paddingBlock: '1px',
    borderRadius: '4px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
});

export interface VectorValue {
  x: number;
  y: number;
}

export interface VectorPadProps {
  value: VectorValue;
  defaultValue?: VectorValue;
  onChange: (next: VectorValue) => void;
  label?: string;
}

/**
 * (NEW) Praxis VectorPad: 2D micro-dot coordinate pad inspired by Image 2's Vector panel.
 * Drag across X/Y axes [-1, 1], hold Shift for 10× fine precision, and double-click to reset to (0, 0).
 */
export function VectorPad({
  value,
  defaultValue = { x: 0, y: 0 },
  onChange,
  label = 'Vector Offset',
}: VectorPadProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const { justReset, resetHandlers } = useDoubleClickReset(defaultValue, onChange);

  const updateFromPointer = (clientX: number, clientY: number, fine: boolean) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    let nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    let ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    if (fine) {
      nx = value.x + (nx - value.x) * 0.2;
      ny = value.y + (ny - value.y) * 0.2;
    }
    onChange({
      x: Number(Math.min(1, Math.max(-1, nx)).toFixed(2)),
      y: Number(Math.min(1, Math.max(-1, ny)).toFixed(2)),
    });
  };

  return (
    <div {...stylex.props(styles.wrap)} {...resetHandlers} title="Double-click to center (0, 0)">
      <div
        ref={padRef}
        role="application"
        aria-label={label}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          draggingRef.current = true;
          updateFromPointer(e.clientX, e.clientY, e.shiftKey);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromPointer(e.clientX, e.clientY, e.shiftKey);
        }}
        onPointerUp={(e) => {
          draggingRef.current = false;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        {...mergeSx(stylex.props(styles.pad), 'praxis-dot-matrix')}
      >
        <div {...stylex.props(styles.axisX)} />
        <div {...stylex.props(styles.axisY)} />
        <div
          {...stylex.props(styles.puck, justReset && styles.puckReset)}
          style={{
            left: `${((value.x + 1) / 2) * 100}%`,
            top: `${((1 - value.y) / 2) * 100}%`,
          }}
        />
      </div>

      <div {...stylex.props(styles.footer)}>
        <span>
          X: {value.x.toFixed(2)} · Y: {value.y.toFixed(2)}
        </span>
        {justReset ? (
          <span {...stylex.props(styles.badge)}>Centered</span>
        ) : (
          <span>2× click reset</span>
        )}
      </div>
    </div>
  );
}
