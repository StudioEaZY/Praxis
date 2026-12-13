import { useCallback, useId, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';
import { ScrubNumberField } from './ScrubNumberField.tsx';

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    width: '100%',
    userSelect: 'none',
    touchAction: 'none',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    minHeight: '20px',
  },
  label: {
    fontSize: '12px',
    color: praxisVars.textSecondary,
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  readoutBtn: {
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: 'transparent',
    paddingInline: '5px',
    paddingBlock: '1px',
    fontSize: '12px',
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    color: praxisVars.textPrimary,
    fontWeight: 500,
    cursor: 'text',
    ':hover': {
      borderColor: praxisVars.borderSubtle,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  readoutInput: {
    width: '72px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.accentPrimary,
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: '12px',
    paddingInline: '5px',
    paddingBlock: '1px',
    textAlign: 'right',
    outline: 'none',
  },
  resetBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  fineBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: praxisVars.radiusInner,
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
    height: '22px',
    cursor: 'ew-resize',
  },
  trackWrapTouch: {
    height: '36px',
  },
  /* Web (Toolcraft): razor-clean 2px rail */
  railWeb: {
    position: 'relative',
    width: '100%',
    height: '2px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.sliderTrackBg,
  },
  /* Desktop (Fluent 2 × Liquid Glass): 4px frosted groove */
  railDesktop: {
    position: 'relative',
    width: '100%',
    height: '4px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.sliderTrackBg,
  },
  /* Mobile (M3 Expressive): thick 14px tonal track */
  railMobile: {
    position: 'relative',
    width: '100%',
    height: '14px',
    borderRadius: '8px',
    backgroundColor: praxisVars.sliderTrackBg,
  },
  railGradient: {
    height: '8px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
  },
  fillBar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: 'inherit',
    backgroundColor: praxisVars.sliderFillBg,
  },
  /* Web handle: Toolcraft 8x14 rounded vertical bar */
  thumbWeb: {
    position: 'absolute',
    top: '50%',
    width: '8px',
    height: '14px',
    borderRadius: '3px',
    backgroundColor: '#fafafa',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(9, 9, 11, 0.45)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.45)',
    transform: 'translate(-50%, -50%)',
    cursor: 'grab',
    outline: 'none',
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '120ms',
    ':focus-visible': {
      boxShadow: '0 0 0 3px rgba(12, 140, 233, 0.5)',
    },
  },
  /* Desktop handle: Fluent 2 × Liquid Glass 14px specular circle */
  thumbDesktop: {
    position: 'absolute',
    top: '50%',
    width: '14px',
    height: '14px',
    borderRadius: '9999px',
    backgroundColor: '#ffffff',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.38), inset 0 1px 1px rgba(255, 255, 255, 0.85)',
    transform: 'translate(-50%, -50%)',
    cursor: 'grab',
    outline: 'none',
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '120ms',
    ':focus-visible': {
      boxShadow: '0 0 0 4px rgba(56, 152, 255, 0.45)',
    },
  },
  /* Mobile handle: M3 Expressive 4x28 vertical pill with visual track gap */
  thumbMobile: {
    position: 'absolute',
    top: '50%',
    width: '5px',
    height: '28px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
    boxShadow: '0 0 0 3px var(--praxis-surface-panel, #1d1b20)',
    transform: 'translate(-50%, -50%)',
    cursor: 'grab',
    outline: 'none',
    transitionProperty: 'width, box-shadow',
    transitionDuration: '120ms',
  },
  thumbReset: {
    boxShadow: '0 0 0 4px rgba(12, 140, 233, 0.45)',
  },
  tickRow: {
    position: 'absolute',
    insetInline: '4px',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tickLine: {
    width: '1px',
    height: '6px',
    backgroundColor: praxisVars.borderStrong,
  },
  tickDot: {
    width: '4px',
    height: '4px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.textMuted,
  },
  tickActive: {
    backgroundColor: praxisVars.sliderFillBg,
  },
});

export interface PraxisSliderProps {
  label?: string;
  ariaLabel?: string;
  hideReadout?: boolean;
  value: number | [number, number];
  defaultValue?: number | [number, number];
  min?: number;
  max?: number;
  step?: number;
  ticks?: number;
  variant?: 'continuous' | 'discrete';
  bipolar?: boolean;
  baseValue?: number;
  unit?: string;
  waveTrack?: boolean;
  showFill?: boolean;
  /** Optional custom CSS gradient for color-channel sliders (R/G/B, Hue, Alpha) */
  trackGradient?: string;
  formatValue?: (val: number | [number, number]) => string;
  onChange: (val: any) => void;
}

/**
 * Toolcraft-grade Behavioral Slider with platform-distinct handles:
 * - Web (Toolcraft): 2px hairline rail + 8×14px vertical rounded handle + 1px discrete ticks
 * - Desktop (Fluent 2 × Liquid Glass): 4px groove + 14px circular specular glass thumb
 * - Mobile (M3 Expressive): 14px tonal track + 5×28px gapped vertical pill handle + stop dots (or optional waveTrack)
 */
export function PraxisSlider({
  label,
  ariaLabel,
  hideReadout = false,
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  ticks = 0,
  variant = 'continuous',
  bipolar = false,
  baseValue,
  unit = '%',
  waveTrack = false,
  showFill = true,
  trackGradient,
  formatValue,
  onChange,
}: PraxisSliderProps) {
  const { sliderStyle, fineScrubModifier, touchCapable, density } = usePraxisBehavior();
  const uid = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeThumb, setActiveThumb] = useState<0 | 1 | null>(null);
  const [shiftFine, setShiftFine] = useState(false);

  const isFine = (e: { shiftKey: boolean; altKey: boolean; metaKey: boolean }) =>
    fineScrubModifier === 'Shift'
      ? e.shiftKey
      : fineScrubModifier === 'Alt'
        ? e.altKey
        : fineScrubModifier === 'Meta'
          ? e.metaKey
          : false;

  const isRange = Array.isArray(value);
  const fallbackDefault =
    defaultValue ?? (isRange ? [25, 75] : typeof baseValue === 'number' ? baseValue : Math.round((min + max) / 2));
  const useWave = (waveTrack || sliderStyle === 'wave') && !isRange && variant !== 'discrete' && !trackGradient;
  const effectiveTicks =
    ticks > 1 ? ticks : variant === 'discrete' ? Math.min(13, Math.max(3, Math.round((max - min) / step) + 1)) : 0;

  const { justReset, triggerReset, resetHandlers } = useDoubleClickReset(fallbackDefault, onChange);

  const clampAndStep = useCallback(
    (raw: number, fine: boolean) => {
      const effectiveStep = fine ? step / 10 : step;
      const clamped = Math.min(max, Math.max(min, raw));
      const snapped = Math.round((clamped - min) / effectiveStep) * effectiveStep + min;
      return Number(snapped.toFixed(2));
    },
    [max, min, step],
  );

  const valueToPct = (v: number) => ((v - min) / Math.max(1e-6, max - min)) * 100;

  const dragOriginRef = useRef<{ clientX: number; startVal: number | [number, number]; thumb: 0 | 1 } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const clickedVal = min + ratio * (max - min);
    const fine = isFine(e);
    setShiftFine(fine);

    let thumb: 0 | 1 = 0;
    if (isRange) {
      const [v0, v1] = value;
      thumb = Math.abs(clickedVal - v0) <= Math.abs(clickedVal - v1) ? 0 : 1;
      const next: [number, number] =
        thumb === 0
          ? [Math.min(clampAndStep(clickedVal, fine), v1), v1]
          : [v0, Math.max(clampAndStep(clickedVal, fine), v0)];
      dragOriginRef.current = { clientX: e.clientX, startVal: next, thumb };
      onChange(next);
    } else {
      const next = clampAndStep(clickedVal, fine);
      dragOriginRef.current = { clientX: e.clientX, startVal: next, thumb: 0 };
      onChange(next);
    }
    setActiveThumb(thumb);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const fine = isFine(e);
    setShiftFine(fine);
    const deltaPx = e.clientX - dragOriginRef.current.clientX;
    const scale = fine ? 0.1 : 1;
    const deltaVal = (deltaPx / rect.width) * (max - min) * scale;

    if (isRange && Array.isArray(dragOriginRef.current.startVal)) {
      const [s0, s1] = dragOriginRef.current.startVal;
      if (dragOriginRef.current.thumb === 0) {
        onChange([Math.min(clampAndStep(s0 + deltaVal, fine), s1), s1]);
      } else {
        onChange([s0, Math.max(clampAndStep(s1 + deltaVal, fine), s0)]);
      }
    } else if (typeof dragOriginRef.current.startVal === 'number') {
      onChange(clampAndStep(dragOriginRef.current.startVal + deltaVal, fine));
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
        // ignore
      }
    }
  };

  const handleThumbKeyDown = (thumbIdx: 0 | 1) => (e: React.KeyboardEvent) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      triggerReset();
      return;
    }
    const deltaBase = e.shiftKey ? step / 10 : step;
    let delta = 0;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = deltaBase;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -deltaBase;
    else if (e.key === 'PageUp') delta = step * 10;
    else if (e.key === 'PageDown') delta = -step * 10;
    else if (e.key === 'Home') delta = -Infinity;
    else if (e.key === 'End') delta = Infinity;
    else return;

    e.preventDefault();
    if (isRange) {
      const [v0, v1] = value;
      if (thumbIdx === 0) {
        const next0 = delta === -Infinity ? min : delta === Infinity ? v1 : Math.min(v1, clampAndStep(v0 + delta, e.shiftKey));
        onChange([next0, v1]);
      } else {
        const next1 = delta === -Infinity ? v0 : delta === Infinity ? max : Math.max(v0, clampAndStep(v1 + delta, e.shiftKey));
        onChange([v0, next1]);
      }
    } else {
      const next = delta === -Infinity ? min : delta === Infinity ? max : clampAndStep(value + delta, e.shiftKey);
      onChange(next);
    }
  };

  const displayText = formatValue
    ? formatValue(value)
    : isRange
      ? `${value[0]}${unit} – ${value[1]}${unit}`
      : `${value}${unit}`;

  const centerVal = typeof baseValue === 'number' ? baseValue : (min + max) / 2;
  const centerPct = valueToPct(centerVal);
  const pct0 = isRange ? valueToPct(value[0]) : valueToPct(value);
  const pct1 = isRange ? valueToPct(value[1]) : pct0;
  const fillLeft = isRange ? pct0 : bipolar ? Math.min(centerPct, pct0) : 0;
  const fillWidth = isRange ? pct1 - pct0 : bipolar ? Math.abs(pct0 - centerPct) : pct0;

  const isThickMobile = sliderStyle === 'm3-thick' || sliderStyle === 'wave';

  const railStyle = isThickMobile
    ? styles.railMobile
    : sliderStyle === 'fluent-circle'
      ? styles.railDesktop
      : styles.railWeb;

  const thumbStyle = isThickMobile
    ? styles.thumbMobile
    : sliderStyle === 'fluent-circle'
      ? styles.thumbDesktop
      : styles.thumbWeb;

  const resolvedAriaLabel = ariaLabel ?? label ?? 'Slider';
  const showHeader = Boolean(label) || !hideReadout;
  const waveId = `wave-clip-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const wavePath =
    'M 0 12 Q 8 2 16 12 T 32 12 T 48 12 T 64 12 T 80 12 T 96 12 T 112 12 T 128 12 T 144 12 T 160 12 T 176 12 T 192 12 T 208 12 T 224 12 T 240 12';

  return (
    <div {...stylex.props(styles.root)} {...resetHandlers} title="Double-click to reset · Shift+Drag for fine scrub">
      {showHeader && (
        <div {...stylex.props(styles.header)}>
          <span {...stylex.props(styles.label)}>
            {label && <span>{label}</span>}
            {justReset && <span {...stylex.props(styles.resetBadge)}>Reset</span>}
            {activeThumb !== null && shiftFine && <span {...stylex.props(styles.fineBadge)}>0.1× Fine</span>}
          </span>

          {!hideReadout && (!isRange && !formatValue && typeof value === 'number' && typeof fallbackDefault === 'number' ? (
            <ScrubNumberField
              size="xs"
              variant="inline"
              ariaLabel={`${resolvedAriaLabel} readout`}
              value={value}
              defaultValue={fallbackDefault}
              min={min}
              max={max}
              step={step}
              unit={unit}
              onChange={onChange}
            />
          ) : (
            <span
              title={displayText}
              {...stylex.props(styles.readoutBtn)}
              style={{ cursor: 'default' }}
            >
              {displayText}
            </span>
          ))}
        </div>
      )}

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...stylex.props(styles.trackWrap, (density === 'spacious' || touchCapable) && styles.trackWrapTouch)}
      >
        {useWave ? (
          <div style={{ position: 'relative', width: '100%', height: 24 }}>
            <svg viewBox="0 0 240 24" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <path
                d={wavePath}
                fill="none"
                stroke="var(--praxis-border-strong)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <defs>
                <clipPath id={waveId}>
                  <rect x="0" y="0" width={`${pct0}%`} height="24" />
                </clipPath>
              </defs>
              <path
                d={wavePath}
                fill="none"
                stroke="var(--praxis-accent-primary)"
                strokeWidth="3.8"
                strokeLinecap="round"
                clipPath={`url(#${waveId})`}
              />
            </svg>
            <div
              role="slider"
              tabIndex={0}
              aria-label={resolvedAriaLabel}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={isRange ? value[0] : value}
              onKeyDown={handleThumbKeyDown(0)}
              {...stylex.props(styles.thumbMobile, justReset && styles.thumbReset)}
              style={{ left: `${pct0}%` }}
            />
          </div>
        ) : (
          <div
            {...stylex.props(railStyle, Boolean(trackGradient) && styles.railGradient)}
            style={trackGradient ? { backgroundImage: trackGradient } : undefined}
          >
            {showFill && !trackGradient && (
              <div {...stylex.props(styles.fillBar)} style={{ left: `${fillLeft}%`, width: `${fillWidth}%` }} />
            )}
            {effectiveTicks > 1 && !trackGradient && (
              <div {...stylex.props(styles.tickRow)}>
                {Array.from({ length: effectiveTicks }).map((_, idx) => {
                  const tickPct = (idx / (effectiveTicks - 1)) * 100;
                  const inFill = tickPct >= fillLeft && tickPct <= fillLeft + fillWidth;
                  return (
                    <span
                      key={idx}
                      {...stylex.props(
                        isThickMobile ? styles.tickDot : styles.tickLine,
                        inFill && !isThickMobile && styles.tickActive,
                      )}
                    />
                  );
                })}
              </div>
            )}
            <div
              role="slider"
              tabIndex={0}
              aria-label={isRange ? `${resolvedAriaLabel} minimum` : resolvedAriaLabel}
              aria-valuemin={min}
              aria-valuemax={isRange ? value[1] : max}
              aria-valuenow={isRange ? value[0] : value}
              onKeyDown={handleThumbKeyDown(0)}
              {...stylex.props(thumbStyle, justReset && styles.thumbReset)}
              style={{ left: `${pct0}%` }}
            />
            {isRange && (
              <div
                role="slider"
                tabIndex={0}
                aria-label={`${resolvedAriaLabel} maximum`}
                aria-valuemin={value[0]}
                aria-valuemax={max}
                aria-valuenow={value[1]}
                onKeyDown={handleThumbKeyDown(1)}
                {...stylex.props(thumbStyle, justReset && styles.thumbReset)}
                style={{ left: `${pct1}%` }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
