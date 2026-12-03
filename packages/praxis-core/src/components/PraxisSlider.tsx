import React, { useCallback, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    width: '100%',
    userSelect: 'none',
    touchAction: 'none',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  },
  label: {
    fontSize: '12px',
    color: praxisVars.textSecondary,
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  readout: {
    fontSize: '12px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textPrimary,
    fontWeight: 500,
  },
  resetBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '4px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  fineBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '4px',
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
  },
  trackWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    height: '26px',
    cursor: 'ew-resize',
  },
  trackWrapTouch: {
    height: '38px',
  },
  trackRail: {
    position: 'relative',
    width: '100%',
    height: '3px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.borderStrong,
  },
  trackFill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: '9999px',
    backgroundColor: praxisVars.textPrimary,
  },
  thumb: {
    position: 'absolute',
    top: '50%',
    width: '10px',
    height: '16px',
    borderRadius: '3px',
    backgroundColor: '#ffffff',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(0,0,0,0.28)',
    boxShadow: '0 1px 4px rgba(0,0,0,0.35)',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '120ms',
  },
  thumbMobile: {
    width: '18px',
    height: '32px',
    borderRadius: '9999px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.22)',
  },
  thumbReset: {
    boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.35)',
  },
  tickRow: {
    position: 'absolute',
    insetInline: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    display: 'flex',
    justifyContent: 'space-between',
  },
  tick: {
    width: '1px',
    height: '7px',
    backgroundColor: praxisVars.borderStrong,
  },
});

export interface PraxisSliderProps {
  label: string;
  value: number | [number, number];
  defaultValue?: number | [number, number];
  min?: number;
  max?: number;
  step?: number;
  ticks?: number;
  bipolar?: boolean;
  waveTrack?: boolean;
  formatValue?: (val: number | [number, number]) => string;
  onChange: (val: any) => void;
}

/**
 * Behavioral Slider (Astryx Slider evolution):
 * - Single thumb or dual-thumb range `[min, max]`
 * - Double-click / Double-tap / Alt+Click resets to `defaultValue`
 * - Hold `Shift` during pointer drag for 10× fine precision scrubbing
 * - Renders expressive sinusoidal wave track (Image 1) on Mobile, tick-marked studio rail on Web/Desktop
 */
export function PraxisSlider({
  label,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  ticks = 0,
  bipolar = false,
  waveTrack,
  formatValue,
  onChange,
}: PraxisSliderProps) {
  const { platform, touchCapable } = usePraxisBehavior();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<0 | 1 | null>(null);
  const [shiftFine, setShiftFine] = useState(false);

  const isRange = Array.isArray(value);
  const fallbackDefault = defaultValue ?? (isRange ? [25, 75] : Math.round((min + max) / 2));
  const useWave = waveTrack ?? (platform === 'mobile' && !isRange);

  const { justReset, resetHandlers } = useDoubleClickReset(fallbackDefault, onChange);

  const clampAndStep = useCallback(
    (raw: number, fine: boolean) => {
      const effectiveStep = fine ? step / 10 : step;
      const clamped = Math.min(max, Math.max(min, raw));
      const snapped = Math.round((clamped - min) / effectiveStep) * effectiveStep + min;
      return Number(snapped.toFixed(2));
    },
    [max, min, step],
  );

  const valueToPct = (v: number) => ((v - min) / Math.max(1, max - min)) * 100;

  const dragOriginRef = useRef<{ clientX: number; startVal: number | [number, number]; thumb: 0 | 1 } | null>(
    null,
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const clickedVal = min + ratio * (max - min);
    setShiftFine(e.shiftKey);

    let thumb: 0 | 1 = 0;
    if (isRange) {
      const [v0, v1] = value;
      thumb = Math.abs(clickedVal - v0) <= Math.abs(clickedVal - v1) ? 0 : 1;
      const next: [number, number] =
        thumb === 0
          ? [Math.min(clampAndStep(clickedVal, e.shiftKey), v1), v1]
          : [v0, Math.max(clampAndStep(clickedVal, e.shiftKey), v0)];
      dragOriginRef.current = { clientX: e.clientX, startVal: next, thumb };
      onChange(next);
    } else {
      const next = clampAndStep(clickedVal, e.shiftKey);
      dragOriginRef.current = { clientX: e.clientX, startVal: next, thumb: 0 };
      onChange(next);
    }
    setActiveThumb(thumb);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    setShiftFine(e.shiftKey);
    const deltaPx = e.clientX - dragOriginRef.current.clientX;
    const scale = e.shiftKey ? 0.1 : 1;
    const deltaVal = (deltaPx / rect.width) * (max - min) * scale;

    if (isRange && Array.isArray(dragOriginRef.current.startVal)) {
      const [s0, s1] = dragOriginRef.current.startVal;
      if (dragOriginRef.current.thumb === 0) {
        onChange([Math.min(clampAndStep(s0 + deltaVal, e.shiftKey), s1), s1]);
      } else {
        onChange([s0, Math.max(clampAndStep(s1 + deltaVal, e.shiftKey), s0)]);
      }
    } else if (typeof dragOriginRef.current.startVal === 'number') {
      onChange(clampAndStep(dragOriginRef.current.startVal + deltaVal, e.shiftKey));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragOriginRef.current) {
      dragOriginRef.current = null;
      setActiveThumb(null);
      setShiftFine(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }
  };

  const displayText = formatValue
    ? formatValue(value)
    : isRange
      ? `${value[0]}% – ${value[1]}%`
      : `${value}%`;

  const pct0 = isRange ? valueToPct(value[0]) : valueToPct(value);
  const pct1 = isRange ? valueToPct(value[1]) : pct0;
  const fillLeft = isRange ? pct0 : bipolar ? Math.min(50, pct0) : 0;
  const fillWidth = isRange ? pct1 - pct0 : bipolar ? Math.abs(pct0 - 50) : pct0;

  const wavePath =
    'M 0 12 Q 8 2 16 12 T 32 12 T 48 12 T 64 12 T 80 12 T 96 12 T 112 12 T 128 12 T 144 12 T 160 12 T 176 12 T 192 12 T 208 12 T 224 12 T 240 12';

  return (
    <div {...stylex.props(styles.root)} {...resetHandlers} title="Double-click to reset · Shift+Drag for fine scrub">
      <div {...stylex.props(styles.header)}>
        <span {...stylex.props(styles.label)}>
          <span>{label}</span>
          {justReset && <span {...stylex.props(styles.resetBadge)}>Reset</span>}
          {activeThumb !== null && shiftFine && <span {...stylex.props(styles.fineBadge)}>0.1× Fine</span>}
        </span>
        <span {...stylex.props(styles.readout)}>{displayText}</span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={isRange ? value[0] : value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...stylex.props(styles.trackWrap, (platform === 'mobile' || touchCapable) && styles.trackWrapTouch)}
      >
        {useWave ? (
          <div style={{ position: 'relative', width: '100%', height: 24 }}>
            <svg viewBox="0 0 240 24" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <path
                d={wavePath}
                fill="none"
                stroke="var(--praxis-border-strong)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <defs>
                <clipPath id={`wave-clip-${label.replace(/\s+/g, '-')}`}>
                  <rect x="0" y="0" width={`${pct0}%`} height="24" />
                </clipPath>
              </defs>
              <path
                d={wavePath}
                fill="none"
                stroke="var(--praxis-text-secondary)"
                strokeWidth="3.4"
                strokeLinecap="round"
                clipPath={`url(#wave-clip-${label.replace(/\s+/g, '-')})`}
              />
            </svg>
            <div
              {...stylex.props(
                styles.thumb,
                styles.thumbMobile,
                justReset && styles.thumbReset,
              )}
              style={{ left: `${pct0}%` }}
            />
          </div>
        ) : (
          <div {...stylex.props(styles.trackRail)}>
            {ticks > 1 && (
              <div {...stylex.props(styles.tickRow)}>
                {Array.from({ length: ticks }).map((_, idx) => (
                  <span key={idx} {...stylex.props(styles.tick)} />
                ))}
              </div>
            )}
            <div
              {...stylex.props(styles.trackFill)}
              style={{ left: `${fillLeft}%`, width: `${fillWidth}%` }}
            />
            <div
              {...stylex.props(
                styles.thumb,
                touchCapable && styles.thumbMobile,
                justReset && styles.thumbReset,
              )}
              style={{ left: `${pct0}%` }}
            />
            {isRange && (
              <div
                {...stylex.props(
                  styles.thumb,
                  touchCapable && styles.thumbMobile,
                  justReset && styles.thumbReset,
                )}
                style={{ left: `${pct1}%` }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
