import React, { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Pipette } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { useDoubleClickReset } from '../behavior/useDoubleClickReset.ts';
import { mergeSx } from '../utils/mergeSx.ts';

export type ColorModel = 'HEX' | 'RGB' | 'HSL';

interface HsvColor {
  h: number; // 0..360
  s: number; // 0..100
  v: number; // 0..100
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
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
  svCanvas: {
    position: 'relative',
    width: '100%',
    height: '150px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    overflow: 'hidden',
    cursor: 'crosshair',
    touchAction: 'none',
  },
  svReticle: {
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
  },
  sliderTrack: {
    position: 'relative',
    height: '14px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    cursor: 'ew-resize',
    touchAction: 'none',
  },
  sliderPin: {
    position: 'absolute',
    top: '50%',
    width: '14px',
    height: '14px',
    borderRadius: '9999px',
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
    gap: '6px',
  },
  modelSelect: {
    height: '28px',
    borderRadius: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '6px',
  },
  valBox: {
    flex: 1,
    minWidth: 0,
    height: '28px',
    borderRadius: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    paddingInline: '8px',
    outline: 'none',
  },
  opacityBox: {
    width: '54px',
    height: '28px',
    borderRadius: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    paddingInline: '6px',
    textAlign: 'right',
    outline: 'none',
  },
  eyeBtn: {
    width: '28px',
    height: '28px',
    borderRadius: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
  },
});

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  opacity?: number;
  onChange?: (hex: string, opacity?: number) => void;
}

/**
 * (NEW) Praxis ColorPicker (modeled on Toolcraft ColorControl):
 * - Interactive 2D Saturation × Value surface with keyboard navigation
 * - Rainbow Hue & checkerboard Alpha sliders
 * - HEX / RGB / HSL mode switcher + Opacity + optional EyeDropper + double-click reset
 */
export function ColorPicker({
  value,
  defaultValue = '#0076FF',
  opacity: opacityProp,
  onChange,
}: ColorPickerProps) {
  const [internalHex, setInternalHex] = useState(defaultValue);
  const [internalOpacity, setInternalOpacity] = useState(100);
  const [model, setModel] = useState<ColorModel>('HEX');

  const hex = value ?? internalHex;
  const opacity = opacityProp ?? internalOpacity;

  const commit = (nextHex: string, nextOp = opacity) => {
    const clean = nextHex.startsWith('#') ? nextHex.toUpperCase() : `#${nextHex.toUpperCase()}`;
    if (!value) setInternalHex(clean);
    if (opacityProp === undefined) setInternalOpacity(nextOp);
    onChange?.(clean, nextOp);
  };

  const { resetHandlers } = useDoubleClickReset(defaultValue, (def) => commit(def, 100));

  const [r, g, b] = hexToRgb(hex);
  const hsv = rgbToHsv(r, g, b);
  const [hslH, hslS, hslL] = rgbToHsl(r, g, b);

  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const alphaRef = useRef<HTMLDivElement>(null);
  const svDragRef = useRef(false);
  const hueDragRef = useRef(false);
  const alphaDragRef = useRef(false);

  const updateSv = (clientX: number, clientY: number) => {
    const rect = svRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = Math.round(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    const v = Math.round(clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100));
    const [nr, ng, nb] = hsvToRgb(hsv.h, s, v);
    commit(rgbToHex(nr, ng, nb));
  };

  const updateHue = (clientX: number) => {
    const rect = hueRef.current?.getBoundingClientRect();
    if (!rect) return;
    const h = Math.round(clamp(((clientX - rect.left) / rect.width) * 360, 0, 359));
    const [nr, ng, nb] = hsvToRgb(h, Math.max(1, hsv.s), Math.max(1, hsv.v));
    commit(rgbToHex(nr, ng, nb));
  };

  const updateAlpha = (clientX: number) => {
    const rect = alphaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nextOp = Math.round(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    commit(hex, nextOp);
  };

  const supportsEyeDropper = typeof window !== 'undefined' && 'EyeDropper' in window;

  return (
    <div {...stylex.props(styles.root)} {...resetHandlers}>
      <div
        ref={svRef}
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
            const [nr, ng, nb] = hsvToRgb(hsv.h, s, v);
            commit(rgbToHex(nr, ng, nb));
          }}
          {...stylex.props(styles.svReticle)}
          style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: hex }}
        />
      </div>

      {/* Hue rainbow slider */}
      <div
        ref={hueRef}
        role="slider"
        tabIndex={0}
        aria-label="Hue"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={hsv.h}
        onPointerDown={(e) => {
          hueDragRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateHue(e.clientX);
        }}
        onPointerMove={(e) => {
          if (hueDragRef.current) updateHue(e.clientX);
        }}
        onPointerUp={() => {
          hueDragRef.current = false;
        }}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 1 : 6;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            const [nr, ng, nb] = hsvToRgb((hsv.h + step) % 360, hsv.s, hsv.v);
            commit(rgbToHex(nr, ng, nb));
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            const [nr, ng, nb] = hsvToRgb((hsv.h - step + 360) % 360, hsv.s, hsv.v);
            commit(rgbToHex(nr, ng, nb));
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

      {/* Alpha slider */}
      <div
        ref={alphaRef}
        role="slider"
        tabIndex={0}
        aria-label="Color opacity"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={opacity}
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
        onKeyDown={(e) => {
          const step = e.shiftKey ? 1 : 5;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            commit(hex, clamp(opacity + step, 0, 100));
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            commit(hex, clamp(opacity - step, 0, 100));
          }
        }}
        {...mergeSx(stylex.props(styles.sliderTrack), 'praxis-checkerboard', {
          backgroundImage: `linear-gradient(to right, transparent, ${hex})`,
        })}
      >
        <div {...stylex.props(styles.sliderPin)} style={{ left: `${opacity}%`, backgroundColor: hex }} />
      </div>

      <div {...stylex.props(styles.controlsRow)}>
        <select
          aria-label="Color model"
          value={model}
          onChange={(e) => setModel(e.target.value as ColorModel)}
          {...stylex.props(styles.modelSelect)}
        >
          <option value="HEX">HEX</option>
          <option value="RGB">RGB</option>
          <option value="HSL">HSL</option>
        </select>

        {model === 'HEX' && (
          <input
            aria-label="Hex value"
            value={hex}
            onChange={(e) => {
              const v = e.target.value.toUpperCase();
              if (/^#?[0-9A-F]{0,6}$/.test(v)) {
                commit(v.startsWith('#') ? v : `#${v}`);
              }
            }}
            {...stylex.props(styles.valBox)}
          />
        )}

        {model === 'RGB' && (
          <input
            aria-label="RGB channels"
            value={`${r}, ${g}, ${b}`}
            onChange={(e) => {
              const parts = e.target.value.split(',').map((n) => Number(n.trim()));
              if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
                commit(rgbToHex(parts[0], parts[1], parts[2]));
              }
            }}
            {...stylex.props(styles.valBox)}
          />
        )}

        {model === 'HSL' && (
          <input
            aria-label="HSL channels"
            value={`${hslH}, ${hslS}%, ${hslL}%`}
            onChange={(e) => {
              const parts = e.target.value.replace(/%/g, '').split(',').map((n) => Number(n.trim()));
              if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
                const [nr, ng, nb] = hslToRgb(parts[0], parts[1], parts[2]);
                commit(rgbToHex(nr, ng, nb));
              }
            }}
            {...stylex.props(styles.valBox)}
          />
        )}

        <input
          type="number"
          aria-label="Opacity percentage"
          min={0}
          max={100}
          value={opacity}
          onChange={(e) => commit(hex, clamp(Number(e.target.value) || 0, 0, 100))}
          {...stylex.props(styles.opacityBox)}
        />

        {supportsEyeDropper && (
          <button
            type="button"
            title="Pick color from screen"
            aria-label="Eyedropper"
            onClick={async () => {
              try {
                const EyeDropperCtor = (window as unknown as { EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
                const result = await new EyeDropperCtor().open();
                commit(result.sRGBHex.toUpperCase());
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
    </div>
  );
}
