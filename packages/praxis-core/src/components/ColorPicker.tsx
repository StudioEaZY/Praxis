import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as stylex from '@stylexjs/stylex';
import { Pipette } from 'lucide-react';
import { praxisStylexThemes } from '@praxis/themes/stylexThemes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../utils/mergeSx.ts';
import { PraxisSelect } from './PraxisSelect.tsx';
import { ScrubNumberField } from './ScrubNumberField.tsx';

export type ColorModel = 'HEX' | 'RGB' | 'HSL';
export type ColorPickerView = 'wheel' | 'square';

interface HsvColor {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function normalizeHex(raw: string): string | null {
  const clean = raw.replace(/^#/, '').trim().toUpperCase();
  if (/^[0-9A-F]{3}$/.test(clean)) {
    return `#${clean
      .split('')
      .map((c) => c + c)
      .join('')}`;
  }
  if (/^[0-9A-F]{6}$/.test(clean)) {
    return `#${clean}`;
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0, 118, 255];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const f = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${f(r)}${f(g)}${f(b)}`.toUpperCase();
}

function rgbToHsv(r: number, g: number, b: number): HsvColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : (d / max) * 100;
  const v = max * 100;
  return { h: Math.round(h), s: Math.round(s), v: Math.round(v) };
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (h < 60) [rp, gp, bp] = [c, x, 0];
  else if (h < 120) [rp, gp, bp] = [x, c, 0];
  else if (h < 180) [rp, gp, bp] = [0, c, x];
  else if (h < 240) [rp, gp, bp] = [0, x, c];
  else if (h < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return [Math.round((rp + m) * 255), Math.round((gp + m) * 255), Math.round((bp + m) * 255)];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (h < 60) [rp, gp, bp] = [c, x, 0];
  else if (h < 120) [rp, gp, bp] = [x, c, 0];
  else if (h < 180) [rp, gp, bp] = [0, c, x];
  else if (h < 240) [rp, gp, bp] = [0, x, c];
  else if (h < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return [Math.round((rp + m) * 255), Math.round((gp + m) * 255), Math.round((bp + m) * 255)];
}

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    userSelect: 'none',
  },
  modeTabs: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2px',
    padding: '2px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  modeTab: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontWeight: 500,
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    cursor: 'pointer',
  },
  modeTabActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
  },
  wheelWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  wheelSurface: {
    position: 'relative',
    width: '176px',
    height: '176px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.25), 0 6px 18px rgba(0,0,0,0.32)',
    cursor: 'crosshair',
    touchAction: 'none',
    overflow: 'hidden',
  },
  svCanvas: {
    position: 'relative',
    width: '100%',
    height: '148px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    overflow: 'hidden',
    cursor: 'crosshair',
    touchAction: 'none',
  },
  reticle: {
    position: 'absolute',
    width: '14px',
    height: '14px',
    borderRadius: '9999px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    boxShadow: '0 0 0 1px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.5)',
    transform: 'translate(-50%, -50%)',
    outline: 'none',
    pointerEvents: 'none',
  },
  sliderTrack: {
    position: 'relative',
    height: '12px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    cursor: 'ew-resize',
    touchAction: 'none',
    width: '100%',
  },
  sliderGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    width: '100%',
  },
  sliderMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  alphaOverlay: {
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    pointerEvents: 'none',
  },
  sliderPin: {
    position: 'absolute',
    top: '50%',
    width: '12px',
    height: '16px',
    borderRadius: '4px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    boxShadow: '0 1px 4px rgba(0,0,0,0.65)',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
  },
  controlsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    flexWrap: 'wrap',
  },
  modelSelect: {
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    outline: 'none',
  },
  valBox: {
    flex: 1,
    minWidth: '72px',
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    paddingInline: '7px',
    outline: 'none',
  },
  channelTriplet: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '4px',
    width: '100%',
  },
  eyeBtn: {
    width: '26px',
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  },
  triggerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    height: '24px',
    paddingInline: '5px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    cursor: 'pointer',
    flexShrink: 0,
    ':hover': {
      borderColor: praxisVars.borderStrong,
    },
  },
  triggerChipOnly: {
    paddingInline: '2px',
    width: '22px',
    height: '22px',
    justifyContent: 'center',
  },
  popover: {
    position: 'fixed',
    zIndex: 120,
    width: '286px',
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
  },
});

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  opacity?: number;
  defaultView?: ColorPickerView;
  onChange?: (hex: string, opacity?: number) => void;
}

/**
 * (NEW) Praxis ColorPicker (Toolcraft ColorControl + Interactive Conic Color Wheel):
 * - Preserves HSV hue/saturation during black/white boundary drags
 * - Buffered HEX editing + atomic ScrubNumberField for Opacity % & RGB/HSL channels
 * - EyeDropper API + double-click background reset
 */
export function ColorPicker({
  value,
  defaultValue = '#0076FF',
  opacity: opacityProp,
  defaultView = 'wheel',
  onChange,
}: ColorPickerProps) {
  const [internalHex, setInternalHex] = useState(defaultValue);
  const [internalOpacity, setInternalOpacity] = useState(100);
  const [model, setModel] = useState<ColorModel>('HEX');
  const [view, setView] = useState<ColorPickerView>(defaultView);

  const hex = (value ?? internalHex).toUpperCase();
  const opacity = opacityProp ?? internalOpacity;

  // Persistent HSV state prevents hue snapping to 0° when saturation=0 or value=0
  const [hsv, setHsv] = useState<HsvColor>(() => {
    const [r0, g0, b0] = hexToRgb(hex);
    return rgbToHsv(r0, g0, b0);
  });

  useEffect(() => {
    const [pr, pg, pb] = hexToRgb(hex);
    const [curR, curG, curB] = hsvToRgb(hsv.h, hsv.s, hsv.v);
    if (curR !== pr || curG !== pg || curB !== pb) {
      const next = rgbToHsv(pr, pg, pb);
      setHsv((prev) => ({
        h: next.s === 0 || next.v === 0 ? prev.h : next.h,
        s: next.v === 0 ? prev.s : next.s,
        v: next.v,
      }));
    }
  }, [hex, hsv.h, hsv.s, hsv.v]);

  const [hexDraft, setHexDraft] = useState(hex);
  const [hexFocused, setHexFocused] = useState(false);

  useEffect(() => {
    if (!hexFocused) {
      setHexDraft(hex);
    }
  }, [hex, hexFocused]);

  useEffect(() => {
    setView(defaultView);
  }, [defaultView]);

  const commitHexAndOp = (nextHex: string, nextOp = opacity) => {
    const clean = nextHex.startsWith('#') ? nextHex.toUpperCase() : `#${nextHex.toUpperCase()}`;
    if (value === undefined) setInternalHex(clean);
    if (opacityProp === undefined) setInternalOpacity(nextOp);
    onChange?.(clean, nextOp);
  };

  const commitHsv = (nextHsv: HsvColor, nextOp = opacity) => {
    setHsv(nextHsv);
    const [nr, ng, nb] = hsvToRgb(nextHsv.h, nextHsv.s, nextHsv.v);
    commitHexAndOp(rgbToHex(nr, ng, nb), nextOp);
  };

  const { resetHandlers } = useDoubleClickReset(defaultValue, (def) => {
    const [r0, g0, b0] = hexToRgb(def);
    setHsv(rgbToHsv(r0, g0, b0));
    commitHexAndOp(def, 100);
  });

  const [r, g, b] = hexToRgb(hex);
  const [hslH, hslS, hslL] = rgbToHsl(r, g, b);

  const svRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const alphaRef = useRef<HTMLDivElement>(null);
  const svDragRef = useRef(false);
  const wheelDragRef = useRef(false);
  const hueDragRef = useRef(false);
  const alphaDragRef = useRef(false);

  const updateSv = (clientX: number, clientY: number) => {
    const rect = svRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = Math.round(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    const v = Math.round(clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100));
    commitHsv({ h: hsv.h, s, v });
  };

  const updateWheel = (clientX: number, clientY: number) => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return;
    const radius = rect.width / 2;
    const dx = clientX - (rect.left + radius);
    const dy = clientY - (rect.top + radius);
    const dist = Math.min(radius, Math.hypot(dx, dy));
    const angleRad = Math.atan2(dx, -dy);
    const h = Math.round(((angleRad * 180) / Math.PI + 360) % 360);
    const s = Math.round((dist / radius) * 100);
    // Keep existing value unless pure black (v=0) so wheel drag remains visible
    const v = hsv.v === 0 ? 100 : hsv.v;
    commitHsv({ h, s, v });
  };

  const updateHueOrVal = (clientX: number, mode: 'hue' | 'val') => {
    const rect = hueRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    if (mode === 'hue') {
      const h = Math.round(ratio * 359);
      commitHsv({ h, s: hsv.s, v: hsv.v });
    } else {
      const v = Math.round(ratio * 100);
      commitHsv({ h: hsv.h, s: hsv.s, v });
    }
  };

  const updateAlpha = (clientX: number) => {
    const rect = alphaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nextOp = Math.round(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    commitHexAndOp(hex, nextOp);
  };

  const supportsEyeDropper = typeof window !== 'undefined' && 'EyeDropper' in window;

  const wheelAngleRad = (hsv.h * Math.PI) / 180;
  const wheelRadiusPct = (hsv.s / 100) * 50;
  const wheelPuckX = 50 + Math.sin(wheelAngleRad) * wheelRadiusPct;
  const wheelPuckY = 50 - Math.cos(wheelAngleRad) * wheelRadiusPct;
  const [pureHueR, pureHueG, pureHueB] = hsvToRgb(hsv.h, hsv.s, 100);
  const pureBrightnessEnd = rgbToHex(pureHueR, pureHueG, pureHueB);

  const commitHexDraft = () => {
    const normalized = normalizeHex(hexDraft);
    if (normalized) {
      commitHexAndOp(normalized);
      setHexDraft(normalized);
    } else {
      setHexDraft(hex);
    }
    setHexFocused(false);
  };

  return (
    <div {...stylex.props(styles.root)} {...resetHandlers}>
      <div role="tablist" aria-label="Color picker mode" {...stylex.props(styles.modeTabs)}>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'wheel'}
          onClick={() => setView('wheel')}
          {...stylex.props(styles.modeTab, view === 'wheel' && styles.modeTabActive)}
        >
          Color Wheel
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'square'}
          onClick={() => setView('square')}
          {...stylex.props(styles.modeTab, view === 'square' && styles.modeTabActive)}
        >
          SV Square
        </button>
      </div>

      {view === 'wheel' ? (
        <div {...stylex.props(styles.wheelWrap)}>
          <div
            ref={wheelRef}
            onDoubleClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              wheelDragRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateWheel(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (wheelDragRef.current) updateWheel(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              wheelDragRef.current = false;
            }}
            onPointerCancel={() => {
              wheelDragRef.current = false;
            }}
            {...stylex.props(styles.wheelSurface)}
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%), conic-gradient(from 0deg, #ff0000 0deg, #ffff00 60deg, #00ff00 120deg, #00ffff 180deg, #0000ff 240deg, #ff00ff 300deg, #ff0000 360deg)`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `rgba(0, 0, 0, ${((100 - hsv.v) / 100).toFixed(2)})`,
                pointerEvents: 'none',
              }}
            />
            <div
              tabIndex={0}
              role="slider"
              aria-label={`Color wheel: Hue ${hsv.h}°, Saturation ${hsv.s}%`}
              onKeyDown={(e) => {
                let h = hsv.h;
                let s = hsv.s;
                const hStep = e.shiftKey ? 2 : 10;
                const sStep = e.shiftKey ? 2 : 8;
                if (e.key === 'ArrowRight') h = (h + hStep) % 360;
                else if (e.key === 'ArrowLeft') h = (h - hStep + 360) % 360;
                else if (e.key === 'ArrowUp') s = clamp(s + sStep, 0, 100);
                else if (e.key === 'ArrowDown') s = clamp(s - sStep, 0, 100);
                else return;
                e.preventDefault();
                commitHsv({ h, s, v: hsv.v });
              }}
              {...stylex.props(styles.reticle)}
              style={{ left: `${wheelPuckX}%`, top: `${wheelPuckY}%`, backgroundColor: hex }}
            />
          </div>

          <div {...stylex.props(styles.sliderGroup)}>
            <div {...stylex.props(styles.sliderMeta)}>
              <span>Brightness</span>
              <span>{hsv.v}%</span>
            </div>
            <div
              ref={hueRef}
              role="slider"
              tabIndex={0}
              aria-label="Brightness"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hsv.v}
              onDoubleClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => {
                hueDragRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateHueOrVal(e.clientX, 'val');
              }}
              onPointerMove={(e) => {
                if (hueDragRef.current) updateHueOrVal(e.clientX, 'val');
              }}
              onPointerUp={() => {
                hueDragRef.current = false;
              }}
              onPointerCancel={() => {
                hueDragRef.current = false;
              }}
              onKeyDown={(e) => {
                const step = e.shiftKey ? 1 : 5;
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  commitHsv({ ...hsv, v: clamp(hsv.v + step, 0, 100) });
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  commitHsv({ ...hsv, v: clamp(hsv.v - step, 0, 100) });
                }
              }}
              {...stylex.props(styles.sliderTrack)}
              style={{ background: `linear-gradient(to right, #000000, ${pureBrightnessEnd})` }}
            >
              <div {...stylex.props(styles.sliderPin)} style={{ left: `${hsv.v}%`, backgroundColor: hex }} />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div
            ref={svRef}
            onDoubleClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => {
              svDragRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateSv(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (svDragRef.current) updateSv(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              svDragRef.current = false;
            }}
            onPointerCancel={() => {
              svDragRef.current = false;
            }}
            {...stylex.props(styles.svCanvas)}
            style={{
              backgroundColor: `hsl(${hsv.h}deg 100% 50%)`,
              backgroundImage:
                'linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, transparent)',
            }}
          >
            <div
              tabIndex={0}
              role="slider"
              aria-label={`Saturation ${hsv.s}%, Brightness ${hsv.v}%`}
              aria-valuetext={`${hsv.s}% saturation, ${hsv.v}% brightness`}
              onKeyDown={(e) => {
                const step = e.shiftKey ? 1 : 5;
                let s = hsv.s;
                let v = hsv.v;
                if (e.key === 'ArrowRight') s = clamp(s + step, 0, 100);
                else if (e.key === 'ArrowLeft') s = clamp(s - step, 0, 100);
                else if (e.key === 'ArrowUp') v = clamp(v + step, 0, 100);
                else if (e.key === 'ArrowDown') v = clamp(v - step, 0, 100);
                else return;
                e.preventDefault();
                commitHsv({ h: hsv.h, s, v });
              }}
              {...stylex.props(styles.reticle)}
              style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: hex }}
            />
          </div>

          <div {...stylex.props(styles.sliderGroup)}>
            <div {...stylex.props(styles.sliderMeta)}>
              <span>Hue</span>
              <span>{hsv.h}°</span>
            </div>
            <div
              ref={hueRef}
              role="slider"
              tabIndex={0}
              aria-label="Hue"
              aria-valuemin={0}
              aria-valuemax={360}
              aria-valuenow={hsv.h}
              onDoubleClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => {
                hueDragRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateHueOrVal(e.clientX, 'hue');
              }}
              onPointerMove={(e) => {
                if (hueDragRef.current) updateHueOrVal(e.clientX, 'hue');
              }}
              onPointerUp={() => {
                hueDragRef.current = false;
              }}
              onPointerCancel={() => {
                hueDragRef.current = false;
              }}
              onKeyDown={(e) => {
                const step = e.shiftKey ? 1 : 6;
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  commitHsv({ ...hsv, h: (hsv.h + step) % 360 });
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  commitHsv({ ...hsv, h: (hsv.h - step + 360) % 360 });
                }
              }}
              {...stylex.props(styles.sliderTrack)}
              style={{
                background:
                  'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
              }}
            >
              <div
                {...stylex.props(styles.sliderPin)}
                style={{ left: `${(hsv.h / 360) * 100}%`, backgroundColor: `hsl(${hsv.h}deg 100% 50%)` }}
              />
            </div>
          </div>
        </>
      )}

      {/* Alpha slider: dedicated inner gradient overlay preserves checkerboard stripes cleanly */}
      <div {...stylex.props(styles.sliderGroup)}>
        <div {...stylex.props(styles.sliderMeta)}>
          <span>Opacity</span>
          <span>{opacity}%</span>
        </div>
        <div
          ref={alphaRef}
          role="slider"
          tabIndex={0}
          aria-label="Color opacity"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={opacity}
          onDoubleClick={(e) => e.stopPropagation()}
          onPointerDown={(e) => {
            alphaDragRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateAlpha(e.clientX);
          }}
          onPointerMove={(e) => {
            if (alphaDragRef.current) updateAlpha(e.clientX);
          }}
          onPointerUp={() => {
            alphaDragRef.current = false;
          }}
          onPointerCancel={() => {
            alphaDragRef.current = false;
          }}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 1 : 5;
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              commitHexAndOp(hex, clamp(opacity + step, 0, 100));
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              commitHexAndOp(hex, clamp(opacity - step, 0, 100));
            }
          }}
          {...mergeSx(stylex.props(styles.sliderTrack), 'praxis-checkerboard')}
        >
          <div
            {...stylex.props(styles.alphaOverlay)}
            style={{ backgroundImage: `linear-gradient(to right, transparent, ${hex})` }}
          />
          <div {...stylex.props(styles.sliderPin)} style={{ left: `${opacity}%`, backgroundColor: hex }} />
        </div>
      </div>

      {/* Aligned PraxisSelect Color Model + HEX / Opacity % + EyeDropper */}
      <div {...stylex.props(styles.controlsRow)}>
        <PraxisSelect<ColorModel>
          size="sm"
          monospace
          ariaLabel="Color model"
          value={model}
          onChange={setModel}
          options={[
            { value: 'HEX', label: 'HEX' },
            { value: 'RGB', label: 'RGB' },
            { value: 'HSL', label: 'HSL' },
          ]}
        />

        {model === 'HEX' && (
          <input
            aria-label="Hex value"
            value={hexDraft}
            onFocus={(e) => {
              setHexFocused(true);
              e.currentTarget.select();
            }}
            onBlur={commitHexDraft}
            onChange={(e) => {
              const raw = e.target.value.toUpperCase();
              if (/^#?[0-9A-F]{0,6}$/.test(raw)) {
                setHexDraft(raw);
                const full = /^#?[0-9A-F]{6}$/.test(raw) ? normalizeHex(raw) : null;
                if (full) commitHexAndOp(full);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitHexDraft();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setHexDraft(hex);
                setHexFocused(false);
                e.currentTarget.blur();
              }
            }}
            {...stylex.props(styles.valBox)}
          />
        )}

        <ScrubNumberField
          size="sm"
          ariaLabel="Color opacity percentage"
          value={opacity}
          defaultValue={100}
          min={0}
          max={100}
          unit="%"
          onChange={(op) => commitHexAndOp(hex, op)}
        />

        {supportsEyeDropper && (
          <button
            type="button"
            title="Pick color from screen"
            aria-label="Eyedropper"
            onClick={async () => {
              try {
                const EyeDropperCtor = (
                  window as unknown as { EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> } }
                ).EyeDropper;
                const result = await new EyeDropperCtor().open();
                commitHexAndOp(result.sRGBHex.toUpperCase());
              } catch {
                // cancelled
              }
            }}
            {...stylex.props(styles.eyeBtn)}
          >
            <Pipette size={13} />
          </button>
        )}
      </div>

      {/* Atomic ScrubNumberField triplets for RGB or HSL models */}
      {model === 'RGB' && (
        <div {...stylex.props(styles.channelTriplet)}>
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="R"
            value={r}
            defaultValue={0}
            min={0}
            max={255}
            unit=""
            onChange={(nr) => commitHexAndOp(rgbToHex(nr, g, b))}
          />
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="G"
            value={g}
            defaultValue={118}
            min={0}
            max={255}
            unit=""
            onChange={(ng) => commitHexAndOp(rgbToHex(r, ng, b))}
          />
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="B"
            value={b}
            defaultValue={255}
            min={0}
            max={255}
            unit=""
            onChange={(nb) => commitHexAndOp(rgbToHex(r, g, nb))}
          />
        </div>
      )}

      {model === 'HSL' && (
        <div {...stylex.props(styles.channelTriplet)}>
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="H"
            value={hslH}
            defaultValue={212}
            min={0}
            max={360}
            unit="°"
            onChange={(nh) => {
              const [nr, ng, nb] = hslToRgb(nh, hslS, hslL);
              commitHexAndOp(rgbToHex(nr, ng, nb));
            }}
          />
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="S"
            value={hslS}
            defaultValue={100}
            min={0}
            max={100}
            unit="%"
            onChange={(ns) => {
              const [nr, ng, nb] = hslToRgb(hslH, ns, hslL);
              commitHexAndOp(rgbToHex(nr, ng, nb));
            }}
          />
          <ScrubNumberField
            size="sm"
            fullWidth
            axis="L"
            value={hslL}
            defaultValue={50}
            min={0}
            max={100}
            unit="%"
            onChange={(nl) => {
              const [nr, ng, nb] = hslToRgb(hslH, hslS, nl);
              commitHexAndOp(rgbToHex(nr, ng, nb));
            }}
          />
        </div>
      )}
    </div>
  );
}

export interface ColorSwatchTriggerProps {
  value: string;
  opacity?: number;
  showLabel?: boolean;
  ariaLabel?: string;
  onChange: (hex: string, opacity?: number) => void;
}

/**
 * Summonable Color Wheel Trigger:
 * Clicking the color swatch opens a floating ColorPicker popover (defaulting to Color Wheel)
 * rendered via portal on document.body; closes on Escape or outside pointer click.
 */
export function ColorSwatchTrigger({
  value,
  opacity = 100,
  showLabel = true,
  ariaLabel = 'Open color wheel picker',
  onChange,
}: ColorSwatchTriggerProps) {
  const { basePlatform, colorMode, dialogPresentation } = usePraxisBehavior();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 100, left: 100 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (
        popRef.current &&
        !popRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggleOpen = () => {
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const popW = 286;
      const popH = 360;
      const left = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.right - popW));
      const top =
        rect.bottom + popH + 12 < window.innerHeight
          ? rect.bottom + 8
          : Math.max(12, rect.top - popH - 8);
      setCoords({ top, left });
    }
    setOpen((o) => !o);
  };

  const activeTheme = praxisStylexThemes[basePlatform][colorMode];

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          toggleOpen();
        }}
        {...stylex.props(styles.triggerBtn, !showLabel && styles.triggerChipOnly)}
      >
        <span
          className="praxis-checkerboard"
          style={{
            width: 14,
            height: 14,
            borderRadius: 4,
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid var(--praxis-border-strong)',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: 'absolute',
              inset: 0,
              background: value,
              opacity: opacity / 100,
            }}
          />
        </span>
        {showLabel && <span>{value.toUpperCase()}</span>}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popRef}
            role="dialog"
            aria-label="Color wheel picker"
            data-praxis-platform={basePlatform}
            data-praxis-mode={colorMode}
            onClick={(e) => e.stopPropagation()}
            {...mergeSx(
              stylex.props(activeTheme, styles.popover),
              undefined,
              dialogPresentation === 'bottom-sheet'
                ? {
                    left: '50%',
                    bottom: 16,
                    top: 'auto',
                    transform: 'translateX(-50%)',
                    width: 'min(340px, calc(100vw - 24px))',
                  }
                : { top: coords.top, left: coords.left },
            )}
          >
            <ColorPicker value={value} opacity={opacity} defaultView="wheel" onChange={onChange} />
          </div>,
          document.body,
        )}
    </>
  );
}
