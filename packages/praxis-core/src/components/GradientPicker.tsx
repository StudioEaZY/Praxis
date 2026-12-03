import React, { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Minus, Plus } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { mergeSx } from '../utils/mergeSx.ts';

export type GradientType = 'linear' | 'radial' | 'conic';

export interface GradientStop {
  color: string;
  position: number;
  opacity: number;
}

export interface GradientValue {
  type: GradientType;
  angle: number;
  stops: GradientStop[];
}

export const DEFAULT_GRADIENT_VALUE: GradientValue = {
  type: 'linear',
  angle: 90,
  stops: [
    { color: '#FFFFFF', position: 0, opacity: 0 },
    { color: '#E68484', position: 32, opacity: 100 },
    { color: '#111111', position: 52, opacity: 100 },
    { color: '#111111', position: 100, opacity: 100 },
  ],
};

function hexWithOpacity(hex: string, opacity: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${(Math.min(100, Math.max(0, opacity)) / 100).toFixed(2)})`;
}

export function buildGradientCss(val: GradientValue): string {
  const sorted = [...val.stops].sort((a, b) => a.position - b.position);
  const stopStr = sorted.map((s) => `${hexWithOpacity(s.color, s.opacity)} ${s.position}%`).join(', ');
  if (val.type === 'radial') return `radial-gradient(circle, ${stopStr})`;
  if (val.type === 'conic') return `conic-gradient(from ${val.angle}deg, ${stopStr})`;
  return `linear-gradient(${val.angle}deg, ${stopStr})`;
}

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  topRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 90px',
    gap: '8px',
  },
  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  fieldLabel: {
    fontSize: '11px',
    color: praxisVars.textMuted,
    fontWeight: 500,
  },
  select: {
    height: '30px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    paddingInline: '8px',
    outline: 'none',
  },
  angleWrap: {
    display: 'flex',
    alignItems: 'center',
    height: '30px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    paddingInline: '8px',
  },
  angleInput: {
    width: '100%',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    outline: 'none',
  },
  trackOuter: {
    position: 'relative',
    height: '28px',
    borderRadius: '8px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    cursor: 'crosshair',
    touchAction: 'none',
  },
  trackGradient: {
    position: 'absolute',
    inset: 0,
    borderRadius: '7px',
  },
  stopPin: {
    position: 'absolute',
    top: '50%',
    width: '14px',
    height: '22px',
    borderRadius: '5px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.55)',
    transform: 'translate(-50%, -50%)',
    cursor: 'ew-resize',
    outline: 'none',
  },
  stopPinSelected: {
    boxShadow: '0 0 0 2px var(--praxis-accent-primary), 0 3px 10px rgba(0,0,0,0.65)',
  },
  stopsHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '11.5px',
    fontWeight: 600,
    color: praxisVars.textSecondary,
  },
  iconAction: {
    width: '24px',
    height: '24px',
    borderRadius: '5px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  stopRow: {
    display: 'grid',
    gridTemplateColumns: '48px minmax(80px, 1fr) 48px 22px',
    gap: '4px',
    alignItems: 'center',
    padding: '4px 6px',
    borderRadius: '7px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: praxisVars.surfaceInset,
  },
  stopRowSelected: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.surfaceElevated,
  },
  cellInput: {
    width: '100%',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    outline: 'none',
    minWidth: 0,
  },
});

export interface GradientPickerProps {
  value?: GradientValue;
  onChange?: (next: GradientValue) => void;
}

/**
 * (NEW) Praxis GradientPicker (modeled on Toolcraft GradientControl + Image 2):
 * - Linear / Radial / Conic selector + Angle field
 * - Interactive checkerboard gradient track with draggable & keyboard-accessible stop pins
 * - Click track to insert stops; double-click or Delete to remove (>2 stops)
 */
export function GradientPicker({ value, onChange }: GradientPickerProps) {
  const [internal, setInternal] = useState<GradientValue>(DEFAULT_GRADIENT_VALUE);
  const [selectedIdx, setSelectedIdx] = useState(1);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const grad = value ?? internal;
  const update = (next: GradientValue) => {
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const updateStop = (idx: number, patch: Partial<GradientStop>) => {
    update({
      ...grad,
      stops: grad.stops.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    });
  };

  const removeStop = (idx: number) => {
    if (grad.stops.length <= 2) return;
    const nextStops = grad.stops.filter((_, i) => i !== idx);
    update({ ...grad, stops: nextStops });
    setSelectedIdx(Math.max(0, idx - 1));
  };

  const posFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    return Math.round(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.topRow)}>
        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.fieldLabel)}>Gradient</span>
          <select
            aria-label="Gradient type"
            value={grad.type}
            onChange={(e) => update({ ...grad, type: e.target.value as GradientType })}
            {...stylex.props(styles.select)}
          >
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
            <option value="conic">Conic</option>
          </select>
        </div>

        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.fieldLabel)}>Angle</span>
          <div {...stylex.props(styles.angleWrap)}>
            <input
              type="number"
              aria-label="Gradient angle"
              disabled={grad.type === 'radial'}
              value={grad.angle}
              onChange={(e) => update({ ...grad, angle: Number(e.target.value) || 0 })}
              {...stylex.props(styles.angleInput)}
            />
            <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>°</span>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onPointerDown={(e) => {
          const pos = posFromClientX(e.clientX);
          const nextStops = [...grad.stops, { color: '#7C5CFF', position: pos, opacity: 100 }];
          update({ ...grad, stops: nextStops });
          setSelectedIdx(nextStops.length - 1);
          setDraggingIdx(nextStops.length - 1);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (draggingIdx === null) return;
          updateStop(draggingIdx, { position: posFromClientX(e.clientX) });
        }}
        onPointerUp={() => setDraggingIdx(null)}
        onPointerCancel={() => setDraggingIdx(null)}
        {...mergeSx(stylex.props(styles.trackOuter), 'praxis-checkerboard')}
      >
        <div {...stylex.props(styles.trackGradient)} style={{ background: buildGradientCss(grad) }} />
        {grad.stops.map((stop, idx) => (
          <button
            key={idx}
            type="button"
            role="slider"
            aria-label={`Gradient stop ${idx + 1} at ${stop.position}%`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stop.position}
            onPointerDown={(e) => {
              e.stopPropagation();
              trackRef.current?.setPointerCapture(e.pointerId);
              setSelectedIdx(idx);
              setDraggingIdx(idx);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              removeStop(idx);
            }}
            onKeyDown={(e) => {
              const delta = e.shiftKey ? 10 : 1;
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                updateStop(idx, { position: Math.max(0, stop.position - delta) });
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                updateStop(idx, { position: Math.min(100, stop.position + delta) });
              } else if (e.key === 'Delete' || e.key === 'Backspace') {
                e.preventDefault();
                removeStop(idx);
              }
            }}
            {...stylex.props(styles.stopPin, selectedIdx === idx && styles.stopPinSelected)}
            style={{ left: `${stop.position}%`, backgroundColor: stop.color }}
          />
        ))}
      </div>

      <div {...stylex.props(styles.stopsHeader)}>
        <span>Stops ({grad.stops.length})</span>
        <button
          type="button"
          aria-label="Add gradient stop"
          onClick={() => {
            const nextStops = [...grad.stops, { color: '#00C8FF', position: 68, opacity: 100 }];
            update({ ...grad, stops: nextStops });
            setSelectedIdx(nextStops.length - 1);
          }}
          {...stylex.props(styles.iconAction)}
        >
          <Plus size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {grad.stops.map((stop, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedIdx(idx)}
            {...stylex.props(styles.stopRow, selectedIdx === idx && styles.stopRowSelected)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <input
                type="number"
                aria-label={`Stop ${idx + 1} position`}
                min={0}
                max={100}
                value={stop.position}
                onChange={(e) => updateStop(idx, { position: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })}
                {...stylex.props(styles.cellInput)}
              />
              <span style={{ fontSize: 10, color: 'var(--praxis-text-muted)' }}>%</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <input
                type="color"
                aria-label={`Stop ${idx + 1} color`}
                value={stop.color}
                onChange={(e) => updateStop(idx, { color: e.target.value.toUpperCase() })}
                style={{ width: 18, height: 18, border: 'none', padding: 0, background: 'transparent', cursor: 'pointer', flexShrink: 0 }}
              />
              <input
                type="text"
                aria-label={`Stop ${idx + 1} hex`}
                value={stop.color}
                onChange={(e) => updateStop(idx, { color: e.target.value.toUpperCase() })}
                {...stylex.props(styles.cellInput)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <input
                type="number"
                aria-label={`Stop ${idx + 1} opacity`}
                min={0}
                max={100}
                value={stop.opacity}
                onChange={(e) => updateStop(idx, { opacity: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })}
                {...stylex.props(styles.cellInput)}
              />
              <span style={{ fontSize: 10, color: 'var(--praxis-text-muted)' }}>%</span>
            </div>

            <button
              type="button"
              aria-label={`Remove stop ${idx + 1}`}
              disabled={grad.stops.length <= 2}
              onClick={(e) => {
                e.stopPropagation();
                removeStop(idx);
              }}
              {...stylex.props(styles.iconAction)}
              style={{ opacity: grad.stops.length <= 2 ? 0.3 : 1 }}
            >
              <Minus size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
