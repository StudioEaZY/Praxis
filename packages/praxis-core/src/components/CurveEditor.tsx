import React, { useMemo, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { RotateCcw } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

export type CurveChannel = 'RGB' | 'R' | 'G' | 'B';
export type CurveInterpolation = 'smooth' | 'linear';

export interface CurvePoint {
  x: number;
  y: number;
}

export type CurvesValue = Record<CurveChannel, CurvePoint[]>;

const DEFAULT_CURVE: CurvePoint[] = [
  { x: 0, y: 0 },
  { x: 0.5, y: 0.5 },
  { x: 1, y: 1 },
];

export const DEFAULT_CURVES_VALUE: CurvesValue = {
  RGB: DEFAULT_CURVE,
  R: DEFAULT_CURVE,
  G: DEFAULT_CURVE,
  B: DEFAULT_CURVE,
};

const CHANNEL_COLORS: Record<CurveChannel, string> = {
  RGB: '#f4f4f6',
  R: '#ef4444',
  G: '#22c55e',
  B: '#3b82f6',
};

const VIEWBOX = 268;
const INSET = 18;
const SIZE = 232;

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function normalizePoints(pts: readonly CurvePoint[]): CurvePoint[] {
  return pts.map((p) => ({ x: clamp01(p.x), y: clamp01(p.y) })).sort((a, b) => a.x - b.x);
}

function toSvg(p: CurvePoint): [number, number] {
  return [INSET + p.x * SIZE, INSET + SIZE - p.y * SIZE];
}

/** Monotone cubic Hermite tangents (Fritsch–Carlson) so smooth curves never overshoot [0, 1] */
function computeTangents(pts: readonly CurvePoint[]): number[] {
  const n = pts.length;
  if (n < 2) return [0];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = Math.max(1e-5, pts[i + 1].x - pts[i].x);
    d.push((pts[i + 1].y - pts[i].y) / dx);
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else m[i] = (d[i - 1] + d[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-6) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const s = a * a + b * b;
      if (s > 9) {
        const t = 3 / Math.sqrt(s);
        m[i] = t * a * d[i];
        m[i + 1] = t * b * d[i];
      }
    }
  }
  return m;
}

function buildCurvePath(pts: readonly CurvePoint[], mode: CurveInterpolation): string {
  const norm = normalizePoints(pts);
  if (norm.length === 0) return '';
  const [sx, sy] = toSvg(norm[0]);
  let path = `M ${sx.toFixed(1)} ${sy.toFixed(1)}`;
  if (mode === 'linear') {
    for (let i = 1; i < norm.length; i++) {
      const [px, py] = toSvg(norm[i]);
      path += ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return path;
  }
  const tangents = computeTangents(norm);
  for (let i = 1; i < norm.length; i++) {
    const p0 = norm[i - 1];
    const p1 = norm[i];
    const dx = p1.x - p0.x;
    const c1: CurvePoint = { x: p0.x + dx / 3, y: clamp01(p0.y + (dx * tangents[i - 1]) / 3) };
    const c2: CurvePoint = { x: p1.x - dx / 3, y: clamp01(p1.y - (dx * tangents[i]) / 3) };
    const [x1, y1] = toSvg(c1);
    const [x2, y2] = toSvg(c2);
    const [ex, ey] = toSvg(p1);
    path += ` C ${x1.toFixed(1)} ${y1.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }
  return path;
}

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
  },
  tabGroup: {
    display: 'inline-flex',
    gap: '2px',
    padding: '2px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  tabBtn: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    cursor: 'pointer',
  },
  tabBtnActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
  },
  graphBox: {
    width: '100%',
    aspectRatio: '1 / 1',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    touchAction: 'none',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    flexWrap: 'wrap',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  presetBtn: {
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    borderRadius: '5px',
    paddingInline: '7px',
    paddingBlock: '3px',
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    cursor: 'pointer',
  },
});

export interface CurveEditorProps {
  value?: CurvesValue;
  interpolation?: CurveInterpolation;
  variant?: 'rgb' | 'single';
  showChannelTint?: boolean;
  onChange?: (next: CurvesValue) => void;
  onInterpolationChange?: (mode: CurveInterpolation) => void;
}

const DIAGONAL_TINTS: Record<Exclude<CurveChannel, 'RGB'>, { primary: string; opposite: string }> = {
  R: { primary: '#ff3b30', opposite: '#00d4ff' },
  G: { primary: '#30d158', opposite: '#ff2d92' },
  B: { primary: '#0a84ff', opposite: '#ffd60a' },
};

/**
 * (NEW) Praxis CurveEditor (Toolcraft CurvesControl UX + Linear/Smooth toggle):
 * - Smooth monotone Hermite spline vs Linear polyline toggle
 * - RGB + R/G/B channel tabs with toggleable diagonal linear-opposite color tint (`\` red->cyan, green->magenta, blue->yellow)
 * - Click curve to insert point, drag with Shift fine mode, double-click or Delete to remove point
 */
export function CurveEditor({
  value,
  interpolation: controlledInterp,
  variant = 'rgb',
  showChannelTint = true,
  onChange,
  onInterpolationChange,
}: CurveEditorProps) {
  const { colorMode, touchCapable } = usePraxisBehavior();
  const [internalVal, setInternalVal] = useState<CurvesValue>(DEFAULT_CURVES_VALUE);
  const [internalInterp, setInternalInterp] = useState<CurveInterpolation>('smooth');
  const [channel, setChannel] = useState<CurveChannel>('RGB');
  const [tintEnabled, setTintEnabled] = useState(showChannelTint);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(1);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const curves = value ?? internalVal;
  const interp = controlledInterp ?? internalInterp;
  const activePts = useMemo(() => normalizePoints(curves[channel]), [curves, channel]);

  const setInterp = (next: CurveInterpolation) => {
    setInternalInterp(next);
    onInterpolationChange?.(next);
  };

  const commitChannel = (nextPts: CurvePoint[]) => {
    const updated: CurvesValue = { ...curves, [channel]: normalizePoints(nextPts) };
    if (!value) setInternalVal(updated);
    onChange?.(updated);
  };

  const pointFromEvent = (clientX: number, clientY: number): CurvePoint => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0.5, y: 0.5 };
    const vx = ((clientX - rect.left) / rect.width) * VIEWBOX;
    const vy = ((clientY - rect.top) / rect.height) * VIEWBOX;
    return {
      x: clamp01((vx - INSET) / SIZE),
      y: clamp01(1 - (vy - INSET) / SIZE),
    };
  };

  const movePoint = (idx: number, raw: CurvePoint) => {
    const constrained: CurvePoint =
      idx === 0
        ? { x: 0, y: clamp01(raw.y) }
        : idx === activePts.length - 1
          ? { x: 1, y: clamp01(raw.y) }
          : {
              x: Math.min(activePts[idx + 1].x - 0.02, Math.max(activePts[idx - 1].x + 0.02, raw.x)),
              y: clamp01(raw.y),
            };
    const next = activePts.map((p, i) => (i === idx ? constrained : p));
    commitChannel(next);
  };

  const strokeFor = (ch: CurveChannel) => {
    if (ch === 'RGB') return colorMode === 'light' ? '#18181b' : '#f4f4f6';
    return CHANNEL_COLORS[ch];
  };

  const handleRadius = touchCapable ? 7 : 5.5;
  const selectedPt = selectedIndex !== null ? activePts[selectedIndex] : null;

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.toolbar)}>
        {variant === 'rgb' ? (
          <div role="tablist" aria-label="Curve channels" {...stylex.props(styles.tabGroup)}>
            {(['RGB', 'R', 'G', 'B'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                role="tab"
                aria-selected={channel === ch}
                onClick={() => {
                  setChannel(ch);
                  setSelectedIndex(null);
                }}
                {...stylex.props(styles.tabBtn, channel === ch && styles.tabBtnActive)}
                style={ch !== 'RGB' ? { color: channel === ch ? CHANNEL_COLORS[ch] : undefined } : undefined}
              >
                {ch}
              </button>
            ))}
          </div>
        ) : (
          <span style={{ fontSize: 12, fontWeight: 600 }}>Tone Curve</span>
        )}

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {variant === 'rgb' && channel !== 'RGB' && showChannelTint && (
            <button
              type="button"
              aria-pressed={tintEnabled}
              onClick={() => setTintEnabled((t) => !t)}
              title="Toggle diagonal channel/opposite color backdrop"
              {...stylex.props(styles.presetBtn)}
              style={tintEnabled ? { borderColor: CHANNEL_COLORS[channel], color: CHANNEL_COLORS[channel] } : { opacity: 0.6 }}
            >
              Tint
            </button>
          )}
          <div role="group" aria-label="Curve interpolation" {...stylex.props(styles.tabGroup)}>
            {(['smooth', 'linear'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={interp === mode}
                onClick={() => setInterp(mode)}
                {...stylex.props(styles.tabBtn, interp === mode && styles.tabBtnActive)}
              >
                {mode === 'smooth' ? 'Smooth' : 'Linear'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div {...stylex.props(styles.graphBox)}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
          onPointerMove={(e) => {
            if (draggingIdx === null) return;
            const target = pointFromEvent(e.clientX, e.clientY);
            if (e.shiftKey) {
              const cur = activePts[draggingIdx];
              movePoint(draggingIdx, {
                x: cur.x + (target.x - cur.x) * 0.2,
                y: cur.y + (target.y - cur.y) * 0.2,
              });
            } else {
              movePoint(draggingIdx, target);
            }
          }}
          onPointerUp={() => setDraggingIdx(null)}
          onPointerCancel={() => setDraggingIdx(null)}
        >
          {/* Toggleable diagonal `\` R/G/B vs Cyan/Magenta/Yellow showcase */}
          {showChannelTint && tintEnabled && channel !== 'RGB' && (
            <>
              <defs>
                <linearGradient
                  id={`praxis-curve-tint-${channel}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={DIAGONAL_TINTS[channel].primary} stopOpacity="0.22" />
                  <stop offset="50%" stopColor={DIAGONAL_TINTS[channel].primary} stopOpacity="0" />
                  <stop offset="100%" stopColor={DIAGONAL_TINTS[channel].opposite} stopOpacity="0.22" />
                </linearGradient>
              </defs>
              <rect
                x={INSET}
                y={INSET}
                width={SIZE}
                height={SIZE}
                fill={`url(#praxis-curve-tint-${channel})`}
              />
            </>
          )}
          {/* 4x4 grid + diagonal identity */}
          {[0.25, 0.5, 0.75].map((stop) => {
            const pos = INSET + stop * SIZE;
            return (
              <g key={stop} stroke="var(--praxis-border-subtle)" strokeWidth="1">
                <line x1={pos} y1={INSET} x2={pos} y2={INSET + SIZE} />
                <line x1={INSET} y1={pos} x2={INSET + SIZE} y2={pos} />
              </g>
            );
          })}
          <rect
            x={INSET}
            y={INSET}
            width={SIZE}
            height={SIZE}
            fill="none"
            stroke="var(--praxis-border-strong)"
            strokeWidth="1"
          />
          <line
            x1={INSET}
            y1={INSET + SIZE}
            x2={INSET + SIZE}
            y2={INSET}
            stroke="var(--praxis-border-subtle)"
            strokeDasharray="4 4"
          />

          {/* Ghost curves for inactive channels */}
          {variant === 'rgb' &&
            (['R', 'G', 'B', 'RGB'] as const)
              .filter((c) => c !== channel)
              .map((ch) => (
                <path
                  key={ch}
                  d={buildCurvePath(curves[ch], interp)}
                  fill="none"
                  stroke={strokeFor(ch)}
                  strokeOpacity={0.22}
                  strokeWidth="1.5"
                />
              ))}

          {/* Click target to insert a point */}
          <rect
            x={INSET}
            y={INSET}
            width={SIZE}
            height={SIZE}
            fill="transparent"
            onPointerDown={(e) => {
              const pt = pointFromEvent(e.clientX, e.clientY);
              const insertAt = activePts.findIndex((p) => p.x > pt.x);
              if (insertAt <= 0 || insertAt >= activePts.length) return;
              const next = [...activePts.slice(0, insertAt), pt, ...activePts.slice(insertAt)];
              commitChannel(next);
              setSelectedIndex(insertAt);
              setDraggingIdx(insertAt);
              e.currentTarget.ownerSVGElement?.setPointerCapture(e.pointerId);
            }}
          />

          {/* Active curve */}
          <path
            d={buildCurvePath(activePts, interp)}
            fill="none"
            stroke={strokeFor(channel)}
            strokeWidth="2.2"
            strokeLinecap="round"
            pointerEvents="none"
          />

          {/* Focusable draggable control points */}
          {activePts.map((pt, idx) => {
            const [cx, cy] = toSvg(pt);
            const isSelected = selectedIndex === idx;
            return (
              <circle
                key={`${idx}-${activePts.length}`}
                cx={cx}
                cy={cy}
                r={isSelected ? handleRadius + 1.5 : handleRadius}
                fill={isSelected ? 'var(--praxis-accent-primary)' : '#ffffff'}
                stroke="#09090b"
                strokeWidth="2"
                tabIndex={0}
                role="slider"
                aria-label={`${channel} point ${idx + 1}: Input ${Math.round(pt.x * 100)}%, Output ${Math.round(pt.y * 100)}%`}
                aria-valuetext={`${Math.round(pt.x * 100)}%, ${Math.round(pt.y * 100)}%`}
                style={{ cursor: 'grab', outline: 'none' }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  svgRef.current?.setPointerCapture(e.pointerId);
                  setSelectedIndex(idx);
                  setDraggingIdx(idx);
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  if (idx > 0 && idx < activePts.length - 1) {
                    commitChannel(activePts.filter((_, i) => i !== idx));
                    setSelectedIndex(null);
                  }
                }}
                onKeyDown={(e) => {
                  const step = e.shiftKey ? 0.01 : 0.04;
                  if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    movePoint(idx, { x: pt.x, y: pt.y + step });
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    movePoint(idx, { x: pt.x, y: pt.y - step });
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    movePoint(idx, { x: pt.x - step, y: pt.y });
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    movePoint(idx, { x: pt.x + step, y: pt.y });
                  } else if ((e.key === 'Delete' || e.key === 'Backspace') && idx > 0 && idx < activePts.length - 1) {
                    e.preventDefault();
                    commitChannel(activePts.filter((_, i) => i !== idx));
                    setSelectedIndex(null);
                  }
                }}
              />
            );
          })}
        </svg>
      </div>

      <div {...stylex.props(styles.footer)}>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => commitChannel([
              { x: 0, y: 0 },
              { x: 0.25, y: 0.14 },
              { x: 0.75, y: 0.86 },
              { x: 1, y: 1 },
            ])}
            {...stylex.props(styles.presetBtn)}
          >
            S-Curve
          </button>
          <button
            type="button"
            onClick={() => commitChannel([
              { x: 0, y: 1 },
              { x: 0.5, y: 0.5 },
              { x: 1, y: 0 },
            ])}
            {...stylex.props(styles.presetBtn)}
          >
            Invert
          </button>
          <button
            type="button"
            title="Reset channel curve"
            onClick={() => commitChannel(DEFAULT_CURVE)}
            {...stylex.props(styles.presetBtn)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <RotateCcw size={10} />
            <span>Reset</span>
          </button>
        </div>
        <span>
          {selectedPt
            ? `In ${Math.round(selectedPt.x * 100)}% · Out ${Math.round(selectedPt.y * 100)}%`
            : 'Click curve to add · 2×-click point to remove'}
        </span>
      </div>
    </div>
  );
}
