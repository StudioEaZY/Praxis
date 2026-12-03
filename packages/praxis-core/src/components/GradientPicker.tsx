import React, { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Minus, Plus } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { mergeSx } from '../utils/mergeSx.ts';
import { ColorSwatchTrigger } from './ColorPicker.tsx';
import { PraxisSelect } from './PraxisSelect.tsx';
import { ScrubNumberField } from './ScrubNumberField.tsx';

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
    gap: '10px',
  },
  topRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 94px',
    gap: '8px',
    alignItems: 'end',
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
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    paddingInline: '8px',
    outline: 'none',
  },
  /* Toolcraft GradientStopsTrack: 48px stage with floating pin indicators above a 24px bar */
  trackStage: {
    position: 'relative',
    height: '46px',
    width: '100%',
    touchAction: 'none',
    cursor: 'crosshair',
    userSelect: 'none',
  },
  trackBarFrame: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '20px',
    height: '24px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    overflow: 'hidden',
  },
  trackGradient: {
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
  },
  pinBtn: {
    position: 'absolute',
    top: '0px',
    zIndex: 4,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transform: 'translateX(-50%)',
    borderWidth: 0,
    padding: 0,
    backgroundColor: 'transparent',
    cursor: 'grab',
    touchAction: 'none',
    outline: 'none',
  },
  pinHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '6px',
    backgroundColor: praxisVars.surfaceElevated,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.35)',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '100ms',
  },
  pinHeadSelected: {
    backgroundColor: praxisVars.accentPrimary,
    borderColor: praxisVars.accentPrimary,
  },
  pinSwatch: {
    width: '14px',
    height: '14px',
    borderRadius: '4px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
    position: 'relative',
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
    width: '22px',
    height: '22px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  stopRow: {
    display: 'grid',
    gridTemplateColumns: '64px minmax(112px, 1fr) 22px',
    gap: '6px',
    alignItems: 'center',
    padding: '3px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
  },
  stopRowSelected: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
  },
  /* Joined Toolcraft InputGroup for [Swatch + Hex] | [Opacity %] */
  colorGroup: {
    display: 'flex',
    alignItems: 'center',
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    minWidth: 0,
  },
  hexPart: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flex: 1,
    minWidth: 0,
    paddingInline: '3px 6px',
  },
  hexInput: {
    width: '100%',
    minWidth: 0,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    outline: 'none',
  },
  groupDivider: {
    width: '1px',
    height: '16px',
    backgroundColor: praxisVars.borderSubtle,
    flexShrink: 0,
  },
});

function StopHexInput({
  color,
  stopIdx,
  onCommit,
}: {
  color: string;
  stopIdx: number;
  onCommit: (hex: string) => void;
}) {
  const [draft, setDraft] = useState(color);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(color);
  }, [color, focused]);

  const commit = () => {
    const clean = draft.replace(/^#/, '').trim().toUpperCase();
    if (/^[0-9A-F]{3}$/.test(clean)) {
      const full = `#${clean.split('').map((c) => c + c).join('')}`;
      onCommit(full);
      setDraft(full);
    } else if (/^[0-9A-F]{6}$/.test(clean)) {
      const full = `#${clean}`;
      onCommit(full);
      setDraft(full);
    } else {
      setDraft(color);
    }
    setFocused(false);
  };

  return (
    <input
      type="text"
      aria-label={`Stop ${stopIdx + 1} hex`}
      value={draft}
      onClick={(e) => e.stopPropagation()}
      onFocus={(e) => {
        setFocused(true);
        e.currentTarget.select();
      }}
      onBlur={commit}
      onChange={(e) => {
        const val = e.target.value.toUpperCase();
        if (/^#?[0-9A-F]{0,6}$/.test(val)) {
          setDraft(val);
          if (/^#?[0-9A-F]{6}$/.test(val)) {
            onCommit(val.startsWith('#') ? val : `#${val}`);
          }
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commit();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          setDraft(color);
          setFocused(false);
          e.currentTarget.blur();
        }
      }}
      {...stylex.props(styles.hexInput)}
    />
  );
}

export interface GradientPickerProps {
  value?: GradientValue;
  onChange?: (next: GradientValue) => void;
}

/**
 * Toolcraft-grade GradientPicker with floating gradient pins above the bar,
 * atomic ScrubNumberField controls (Angle °, Stop Position %, Stop Opacity %),
 * and summonable Color Wheel popovers on every stop row.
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
    setSelectedIdx(Math.max(0, Math.min(idx - 1, nextStops.length - 1)));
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
          <PraxisSelect<GradientType>
            size="sm"
            fullWidth
            ariaLabel="Gradient type"
            value={grad.type}
            onChange={(nextType) => update({ ...grad, type: nextType })}
            options={[
              { value: 'linear', label: 'Linear' },
              { value: 'radial', label: 'Radial' },
              { value: 'conic', label: 'Conic' },
            ]}
          />
        </div>

        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.fieldLabel)}>Angle</span>
          <ScrubNumberField
            size="sm"
            fullWidth
            ariaLabel="Gradient angle"
            disabled={grad.type === 'radial'}
            value={grad.angle}
            defaultValue={90}
            min={0}
            max={360}
            unit="°"
            onChange={(nextAngle) => update({ ...grad, angle: nextAngle })}
          />
        </div>
      </div>

      {/* Toolcraft track with perched gradient stop pins */}
      <div
        ref={trackRef}
        aria-label="Gradient stops track"
        onPointerDown={(e) => {
          if (grad.stops.length >= 12) return;
          const pos = posFromClientX(e.clientX);
          const refStop = grad.stops[selectedIdx] ?? grad.stops[0];
          const nextStops = [...grad.stops, { color: refStop?.color ?? '#0C8CE9', position: pos, opacity: 100 }];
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
        {...stylex.props(styles.trackStage)}
      >
        <div {...mergeSx(stylex.props(styles.trackBarFrame), 'praxis-checkerboard')}>
          <div {...stylex.props(styles.trackGradient)} style={{ background: buildGradientCss(grad) }} />
        </div>

        {grad.stops.map((stop, idx) => {
          const isSelected = selectedIdx === idx;
          const pixelInset = 2 * (1 - (stop.position / 100) * 2);
          const leftCss =
            Math.abs(pixelInset) < 0.05
              ? `${stop.position}%`
              : `calc(${stop.position}% ${pixelInset > 0 ? '+' : '-'} ${Math.abs(pixelInset).toFixed(2)}px)`;

          return (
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
              {...stylex.props(styles.pinBtn)}
              style={{
                left: leftCss,
                cursor: draggingIdx === idx ? 'grabbing' : 'grab',
              }}
            >
              <span {...stylex.props(styles.pinHead, isSelected && styles.pinHeadSelected)}>
                <span {...mergeSx(stylex.props(styles.pinSwatch), 'praxis-checkerboard')}>
                  <span
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: stop.color,
                      opacity: stop.opacity / 100,
                    }}
                  />
                </span>
              </span>
              <svg aria-hidden="true" width="10" height="4" viewBox="0 0 10 4" fill="none">
                <path
                  d="M0 0H10L5.72 3.42Q5 4.08 4.28 3.42L0 0Z"
                  fill={isSelected ? 'var(--praxis-accent-primary)' : 'var(--praxis-surface-elevated)'}
                />
              </svg>
            </button>
          );
        })}
      </div>

      <div {...stylex.props(styles.stopsHeader)}>
        <span>Stops</span>
        <button
          type="button"
          aria-label="Add gradient stop"
          disabled={grad.stops.length >= 12}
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
            <ScrubNumberField
              size="sm"
              fullWidth
              ariaLabel={`Stop ${idx + 1} position`}
              value={stop.position}
              defaultValue={idx === 0 ? 0 : idx === grad.stops.length - 1 ? 100 : 50}
              min={0}
              max={100}
              unit="%"
              onChange={(pos) => updateStop(idx, { position: pos })}
            />

            <div {...stylex.props(styles.colorGroup)}>
              <div {...stylex.props(styles.hexPart)}>
                <ColorSwatchTrigger
                  value={stop.color}
                  opacity={stop.opacity}
                  showLabel={false}
                  ariaLabel={`Pick stop ${idx + 1} color`}
                  onChange={(nextHex, nextOp) =>
                    updateStop(idx, { color: nextHex, opacity: nextOp ?? stop.opacity })
                  }
                />
                <StopHexInput
                  color={stop.color}
                  stopIdx={idx}
                  onCommit={(hex) => updateStop(idx, { color: hex })}
                />
              </div>
              <span {...stylex.props(styles.groupDivider)} />
              <ScrubNumberField
                size="sm"
                variant="embedded"
                ariaLabel={`Stop ${idx + 1} opacity`}
                value={stop.opacity}
                defaultValue={100}
                min={0}
                max={100}
                unit="%"
                onChange={(op) => updateStop(idx, { opacity: op })}
              />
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
