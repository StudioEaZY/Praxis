import React, { useMemo, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

const STUDIO_HUES = [
  '#D9534F', '#E07A42', '#DF9D38', '#C8C144', '#86C94F',
  '#56B870', '#4EB28E', '#57AEC2', '#649ED6', '#668CE2',
  '#577CE6', '#6C64E8', '#8F68EE', '#B468EE', '#DA64E0',
  '#D64F7B', '#DE5263', '#7A8191', '#7A808A', '#727A84',
  '#6E7275', '#7B746C', '#867892', '#8B876C', '#6A838E',
];

function hexToHsl(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16) || 0;
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h: number, s: number, l: number): string {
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
  const f = (n: number) => Math.min(255, Math.max(0, Math.round((n + m) * 255))).toString(16).padStart(2, '0');
  return `#${f(rp)}${f(gp)}${f(bp)}`.toUpperCase();
}

const styles = stylex.create({
  wrap: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: '14px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(24px, 1fr))',
    gap: '8px',
    flex: 1,
    alignContent: 'center',
  },
  dot: {
    width: '26px',
    height: '26px',
    borderRadius: '9999px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    cursor: 'pointer',
    marginInline: 'auto',
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '120ms',
  },
  dotTouch: {
    width: '32px',
    height: '32px',
  },
  dotActive: {
    borderColor: '#ffffff',
    boxShadow: '0 0 0 2px rgba(0,0,0,0.65), 0 0 0 4px var(--praxis-accent-primary)',
    transform: 'scale(1.1)',
  },
  ramp: {
    position: 'relative',
    width: '22px',
    minHeight: '164px',
    borderRadius: '7px',
    overflow: 'hidden',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    display: 'flex',
    flexDirection: 'column',
    cursor: 'ns-resize',
    touchAction: 'none',
    flexShrink: 0,
  },
  rampThumb: {
    position: 'absolute',
    left: '-2px',
    right: '-2px',
    height: '18px',
    borderRadius: '5px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.55)',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  },
  metaBar: {
    marginTop: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
  },
});

export interface ColorPaletteProps {
  value?: string;
  swatches?: string[];
  onChange?: (hex: string) => void;
}

/**
 * (NEW) Praxis ColorPalette (modeled on Toolcraft PaletteControl + Image 2):
 * 5×5 circular hue bank paired with a vertical stepped tone ramp slider.
 */
export function ColorPalette({
  value,
  swatches = STUDIO_HUES,
  onChange,
}: ColorPaletteProps) {
  const { touchCapable } = usePraxisBehavior();
  const [baseHueHex, setBaseHueHex] = useState(swatches[2]);
  const [toneStep, setToneStep] = useState(3); // 0 (brightest) .. 10 (darkest)
  const rampRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const [h, s] = useMemo(() => hexToHsl(baseHueHex), [baseHueHex]);
  const rampSwatches = useMemo(
    () => Array.from({ length: 11 }, (_, i) => hslToHex(h, Math.max(12, s), Math.round(92 - i * 7.6))),
    [h, s],
  );

  const resolvedHex = value ?? rampSwatches[toneStep] ?? baseHueHex;

  const commitTone = (step: number, hueHex = baseHueHex) => {
    const [nh, ns] = hexToHsl(hueHex);
    const nextHex = hslToHex(nh, Math.max(12, ns), Math.round(92 - step * 7.6));
    setToneStep(step);
    onChange?.(nextHex);
  };

  const stepFromClientY = (clientY: number) => {
    const rect = rampRef.current?.getBoundingClientRect();
    if (!rect) return 3;
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    return Math.round(ratio * 10);
  };

  return (
    <div>
      <div {...stylex.props(styles.wrap)}>
        <div role="radiogroup" aria-label="Color palette swatches" {...stylex.props(styles.grid)}>
          {swatches.map((hex) => {
            const active = hex.toLowerCase() === baseHueHex.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={`Hue ${hex}`}
                onClick={() => {
                  setBaseHueHex(hex);
                  commitTone(toneStep, hex);
                }}
                {...stylex.props(
                  styles.dot,
                  touchCapable && styles.dotTouch,
                  active && styles.dotActive,
                )}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>

        <div
          ref={rampRef}
          role="slider"
          tabIndex={0}
          aria-label="Palette lightness ramp"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={toneStep}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            commitTone(stepFromClientY(e.clientY));
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) commitTone(stepFromClientY(e.clientY));
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              commitTone(Math.min(10, toneStep + 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              commitTone(Math.max(0, toneStep - 1));
            }
          }}
          {...stylex.props(styles.ramp)}
        >
          {rampSwatches.map((stopHex, i) => (
            <div key={i} style={{ flex: 1, backgroundColor: stopHex }} />
          ))}
          <div
            {...stylex.props(styles.rampThumb)}
            style={{ top: `${((toneStep + 0.5) / 11) * 100}%`, backgroundColor: resolvedHex }}
          />
        </div>
      </div>

      <div {...stylex.props(styles.metaBar)}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: resolvedHex, border: '1px solid var(--praxis-border-strong)' }} />
          <span>{resolvedHex}</span>
        </span>
        <span>Tone {Math.round(92 - toneStep * 7.6)}%</span>
      </div>
    </div>
  );
}
