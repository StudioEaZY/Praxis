import React, { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  field: {
    display: 'inline-flex',
    alignItems: 'stretch',
    height: praxisVars.controlHeight,
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    userSelect: 'none',
    touchAction: 'none',
    minWidth: '84px',
    transitionProperty: 'border-color, box-shadow, background-color',
    transitionDuration: '120ms',
    ':hover': {
      borderColor: praxisVars.borderStrong,
    },
    ':focus-within': {
      borderColor: praxisVars.accentPrimary,
    },
  },
  fieldSm: {
    height: '26px',
    minWidth: '60px',
    borderRadius: praxisVars.radiusInner,
  },
  fieldXs: {
    height: '22px',
    minWidth: '52px',
    borderRadius: praxisVars.radiusInner,
  },
  fieldEmbedded: {
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: 'transparent',
    height: '100%',
    minWidth: '54px',
    ':hover': {
      borderColor: 'transparent',
    },
  },
  fieldInline: {
    height: '22px',
    minWidth: '48px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    ':hover': {
      borderColor: praxisVars.borderSubtle,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  fieldDisabled: {
    opacity: 0.45,
    pointerEvents: 'none',
  },
  fieldReset: {
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 0 0 2px rgba(12, 140, 233, 0.3)',
  },
  /* Zone A: spans full left container up until measuring unit (ew-resize + dblclick reset + click-to-edit) */
  mainScrubZone: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '5px',
    paddingInline: '7px',
    cursor: 'ew-resize',
    ':hover': {
      backgroundColor: 'rgba(128, 128, 128, 0.06)',
    },
  },
  mainScrubZoneCompact: {
    paddingInline: '5px',
    gap: '3px',
  },
  mainScrubZoneEditing: {
    cursor: 'text',
  },
  axisLabel: {
    fontSize: '10.5px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
    flexShrink: 0,
    pointerEvents: 'none',
  },
  valueText: {
    flex: 1,
    minWidth: 0,
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: '12px',
    fontWeight: 500,
    color: praxisVars.textPrimary,
    textAlign: 'right',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  valueTextCompact: {
    fontSize: '11.5px',
  },
  input: {
    flex: 1,
    minWidth: '24px',
    width: '100%',
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: '12px',
    padding: 0,
    textAlign: 'right',
  },
  inputCompact: {
    fontSize: '11.5px',
  },
  /* Zone B: Measuring unit slot (vertical up/down scrub ONLY; NO double-click reset) */
  unitScrubHandle: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '24px',
    paddingInline: '6px',
    height: '100%',
    flexShrink: 0,
    borderLeftWidth: '1px',
    borderLeftStyle: 'solid',
    borderLeftColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
    cursor: 'ns-resize',
    touchAction: 'none',
    transitionProperty: 'background-color, color',
    transitionDuration: '100ms',
    ':hover': {
      backgroundColor: praxisVars.accentSoft,
      color: praxisVars.textPrimary,
    },
  },
  unitScrubHandleCompact: {
    minWidth: '20px',
    paddingInline: '4px',
    fontSize: '10px',
  },
  unitScrubHandleActive: {
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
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
  precision?: number;
  size?: 'xs' | 'sm' | 'md';
  variant?: 'default' | 'embedded' | 'inline';
  disabled?: boolean;
  ariaLabel?: string;
  onChange: (next: number) => void;
}

const DBLCLICK_WINDOW_MS = 235;

/**
 * Atomic Praxis ScrubNumberField:
 * - Main body (up to the measuring unit): Horizontal left/right drag to scrub,
 *   Alt+Click or Double-click to reset (checked BEFORE single-click edit delay),
 *   and single-click auto-defaults to text edit mode.
 * - Right measuring unit slot: Vertical up/down drag ONLY (`ns-resize`) with Shift 0.1× precision,
 *   explicitly without double-click reset.
 */
export function ScrubNumberField({
  axis,
  value,
  defaultValue = 0,
  unit = '',
  min = -9999,
  max = 9999,
  step = 1,
  precision,
  size = 'md',
  variant = 'default',
  disabled = false,
  ariaLabel,
  onChange,
}: ScrubNumberFieldProps) {
  const { touchCapable } = usePraxisBehavior();

  const resolvedPrecision =
    typeof precision === 'number'
      ? precision
      : step < 0.1
        ? 2
        : step < 1
          ? 1
          : 0;

  const normalize = (raw: number) => {
    const clamped = Math.min(max, Math.max(min, raw));
    const snapped = Math.round((clamped - min) / step) * step + min;
    const bounded = Math.min(max, Math.max(min, snapped));
    return Number(bounded.toFixed(resolvedPrecision));
  };

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));
  const [justReset, setJustReset] = useState(false);
  const [unitActive, setUnitActive] = useState(false);

  const horizDragRef = useRef<{ startX: number; startVal: number; moved: boolean } | null>(null);
  const vertDragRef = useRef<{ startY: number; startVal: number } | null>(null);
  const lastClickTsRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!editing) {
      setDraft(String(value));
    }
  }, [value, editing]);

  const triggerReset = () => {
    if (disabled) return;
    if (clickTimerRef.current) {
      window.clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    setEditing(false);
    const nextVal = Math.min(max, Math.max(min, defaultValue));
    onChange(nextVal);
    setJustReset(true);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setJustReset(false), 380);
  };

  const commitDraft = () => {
    const cleaned = draft.trim().replace(/[^0-9.-]/g, '');
    const parsed = Number.parseFloat(cleaned);
    if (Number.isFinite(parsed)) {
      const next = Math.min(max, Math.max(min, Number(parsed.toFixed(resolvedPrecision))));
      onChange(next);
      setDraft(String(next));
    } else {
      setDraft(String(value));
    }
    setEditing(false);
  };

  // --- Zone A: Horizontal scrub + double-click-first reset + click-to-edit ---
  const onMainPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || editing) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    if (e.altKey) {
      e.preventDefault();
      e.stopPropagation();
      triggerReset();
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    horizDragRef.current = { startX: e.clientX, startVal: value, moved: false };
  };

  const onMainPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = horizDragRef.current;
    if (!drag || editing || disabled) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 3) {
      drag.moved = true;
      lastClickTsRef.current = 0;
      if (clickTimerRef.current) {
        window.clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
      }
    }
    if (!drag.moved) return;

    const factor = e.shiftKey ? 0.1 : 0.5;
    const raw = drag.startVal + dx * step * factor;
    if (e.shiftKey) {
      const fine = Math.min(max, Math.max(min, Number(raw.toFixed(Math.max(1, resolvedPrecision + 1)))));
      onChange(fine);
    } else {
      onChange(normalize(raw));
    }
  };

  const onMainPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = horizDragRef.current;
    horizDragRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    if (!drag || drag.moved || editing || disabled) return;

    // Always evaluate double-click FIRST before entering edit mode on single click
    const now = performance.now();
    if (now - lastClickTsRef.current <= DBLCLICK_WINDOW_MS) {
      lastClickTsRef.current = 0;
      triggerReset();
      return;
    }

    lastClickTsRef.current = now;
    if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current);
    clickTimerRef.current = window.setTimeout(() => {
      clickTimerRef.current = null;
      lastClickTsRef.current = 0;
      setDraft(String(value));
      setEditing(true);
    }, DBLCLICK_WINDOW_MS);
  };

  // --- Zone B: Unit slot vertical up/down scrub ONLY (NO double-click reset) ---
  const onUnitPointerDown = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (disabled) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    vertDragRef.current = { startY: e.clientY, startVal: value };
    setUnitActive(true);
  };

  const onUnitPointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const drag = vertDragRef.current;
    if (!drag || disabled) return;
    e.stopPropagation();
    // Upward pointer movement decreases clientY -> increases value
    const dy = drag.startY - e.clientY;
    const factor = e.shiftKey ? 0.1 : 0.5;
    const raw = drag.startVal + dy * step * factor;
    if (e.shiftKey) {
      const fine = Math.min(max, Math.max(min, Number(raw.toFixed(Math.max(1, resolvedPrecision + 1)))));
      onChange(fine);
    } else {
      onChange(normalize(raw));
    }
  };

  const onUnitPointerUp = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!vertDragRef.current) return;
    e.stopPropagation();
    vertDragRef.current = null;
    setUnitActive(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const compact = size === 'sm' || size === 'xs';
  const unitDisplay = unit || '↕';

  return (
    <div
      {...stylex.props(
        styles.field,
        size === 'sm' && styles.fieldSm,
        size === 'xs' && styles.fieldXs,
        variant === 'embedded' && styles.fieldEmbedded,
        variant === 'inline' && styles.fieldInline,
        disabled && styles.fieldDisabled,
        justReset && styles.fieldReset,
      )}
      style={touchCapable && variant === 'default' && size === 'md' ? { minHeight: 36 } : undefined}
    >
      {/* Zone A: spans left container up to unit — horizontal scrub, 2x-click reset, 1x-click edit */}
      <div
        role="spinbutton"
        tabIndex={editing || disabled ? -1 : 0}
        aria-label={ariaLabel ?? (axis ? `${axis} (${unit || 'value'})` : 'Numeric value')}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={onMainPointerDown}
        onPointerMove={onMainPointerMove}
        onPointerUp={onMainPointerUp}
        onPointerCancel={onMainPointerUp}
        onDoubleClick={(e) => {
          e.stopPropagation();
        }}
        onKeyDown={(e) => {
          if (editing || disabled) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setDraft(String(value));
            setEditing(true);
            return;
          }
          const delta = e.shiftKey ? step / 10 : step;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            onChange(normalize(value + delta));
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            onChange(normalize(value - delta));
          }
        }}
        title="Drag left/right to scrub · Click to edit · Double-click to reset · Shift for 0.1×"
        {...stylex.props(
          styles.mainScrubZone,
          compact && styles.mainScrubZoneCompact,
          editing && styles.mainScrubZoneEditing,
        )}
      >
        {axis && <span {...stylex.props(styles.axisLabel)}>{axis}</span>}

        {editing ? (
          <input
            type="text"
            inputMode="decimal"
            autoFocus
            aria-label={ariaLabel ?? `${axis ?? 'Value'} input`}
            value={draft}
            onFocus={(e) => e.currentTarget.select()}
            onPointerDown={(e) => e.stopPropagation()}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitDraft();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setDraft(String(value));
                setEditing(false);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const next = normalize(value + (e.shiftKey ? step / 10 : step));
                onChange(next);
                setDraft(String(next));
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = normalize(value - (e.shiftKey ? step / 10 : step));
                onChange(next);
                setDraft(String(next));
              }
            }}
            {...stylex.props(styles.input, compact && styles.inputCompact)}
          />
        ) : (
          <span {...stylex.props(styles.valueText, compact && styles.valueTextCompact)}>
            {value}
          </span>
        )}
      </div>

      {/* Zone B: Measuring unit slot — vertical up/down scrub ONLY, NO double-click reset */}
      <span
        aria-label={`${axis ?? 'Value'} vertical scrub unit ${unitDisplay}`}
        onPointerDown={onUnitPointerDown}
        onPointerMove={onUnitPointerMove}
        onPointerUp={onUnitPointerUp}
        onPointerCancel={onUnitPointerUp}
        onDoubleClick={(e) => {
          // Explicitly do NOT reset when double-clicking the unit vertical scrub handle
          e.stopPropagation();
        }}
        title="Drag up/down to scrub · Shift for 0.1× (no reset)"
        {...stylex.props(
          styles.unitScrubHandle,
          compact && styles.unitScrubHandleCompact,
          unitActive && styles.unitScrubHandleActive,
        )}
      >
        {unitDisplay}
      </span>
    </div>
  );
}
