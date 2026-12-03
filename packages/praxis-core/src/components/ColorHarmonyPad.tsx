import React, { useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronLeft, ChevronRight, Minus, Moon, Plus, Sparkles, Sun } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../utils/mergeSx.ts';
import { PraxisSlider } from './PraxisSlider.tsx';
import { RotaryKnob } from './RotaryKnob.tsx';

export type HarmonySurfaceMode = 'auto' | 'light' | 'dark';

export interface ColorHarmonyValue {
  mode: HarmonySurfaceMode;
  primaryPos: { x: number; y: number }; // normalized [0..1]
  spreadX: number; // harmonic X delta
  spreadY: number; // harmonic Y delta
  chroma: number; // 0..100 (wave slider)
  noiseLevel: number; // 0..100 (rotary knob)
}

export interface HarmonyColors {
  primary: string;
  secondary: string;
  tertiary: string;
}

export const DEFAULT_HARMONY_VALUE: ColorHarmonyValue = {
  mode: 'light',
  primaryPos: { x: 0.72, y: 0.56 },
  spreadX: 0.14,
  spreadY: -0.26,
  chroma: 62,
  noiseLevel: 38,
};

const QUICK_PALETTE = [
  '#F2ECE4',
  '#D99CA7',
  '#8C688C',
  '#C95D5D',
  '#E08A5A',
  '#E8D06B',
  '#8EDB8E',
  '#7FB3D5',
  '#F472B6',
  '#0C8CE9',
];

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = ln - c / 2;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hue < 60) [rp, gp, bp] = [c, x, 0];
  else if (hue < 120) [rp, gp, bp] = [x, c, 0];
  else if (hue < 180) [rp, gp, bp] = [0, c, x];
  else if (hue < 240) [rp, gp, bp] = [0, x, c];
  else if (hue < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  const f = (v: number) => clamp(Math.round((v + m) * 255), 0, 255).toString(16).padStart(2, '0');
  return `#${f(rp)}${f(gp)}${f(bp)}`.toUpperCase();
}

function hexToCoords(hex: string): { x: number; y: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16) || 0;
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  if (max !== min) {
    const d = max - min;
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    else if (max === g) h = ((b - r) / d + 2) * 60;
    else h = ((r - g) / d + 4) * 60;
  }
  return { x: clamp(h / 360, 0.1, 0.9), y: clamp(1 - l, 0.12, 0.88) };
}

function coordsToHex(
  pos: { x: number; y: number },
  chroma: number,
  effectiveMode: 'light' | 'dark',
): string {
  const hue = pos.x * 360;
  const sat = 26 + (chroma / 100) * 68;
  const light =
    effectiveMode === 'light'
      ? clamp(86 - pos.y * 44, 24, 92)
      : clamp(66 - pos.y * 42, 16, 78);
  return hslToHex(hue, sat, light);
}

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
    userSelect: 'none',
  },
  padCanvas: {
    position: 'relative',
    height: '210px',
    borderRadius: '18px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    touchAction: 'none',
    cursor: 'crosshair',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '160ms',
  },
  padLight: {
    backgroundColor: '#e9e9ec',
  },
  padDark: {
    backgroundColor: '#16171b',
  },
  topModes: {
    position: 'absolute',
    top: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: '3px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: 'rgba(128, 130, 140, 0.16)',
    backdropFilter: 'blur(8px)',
  },
  modeIconBtn: {
    width: '26px',
    height: '24px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    transitionProperty: 'background-color, color',
    transitionDuration: '120ms',
  },
  orbBtn: {
    position: 'absolute',
    transform: 'translate(-50%, -50%)',
    borderRadius: '9999px',
    borderWidth: '3px',
    borderStyle: 'solid',
    borderColor: '#ffffff',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.28), inset 0 0 0 1px rgba(0,0,0,0.08)',
    cursor: 'grab',
    padding: 0,
    touchAction: 'none',
    outline: 'none',
    transitionProperty: 'transform',
    transitionDuration: '100ms',
  },
  bottomSpreadControls: {
    position: 'absolute',
    bottom: '8px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
  },
  spreadBtn: {
    width: '26px',
    height: '24px',
    borderWidth: 0,
    borderRadius: praxisVars.radiusInner,
    backgroundColor: 'transparent',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: 'rgba(128, 128, 140, 0.16)',
    },
  },
  harmonyReadout: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '6px',
  },
  harmonyChip: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '5px 7px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textPrimary,
    cursor: 'pointer',
  },
  swatchStrip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
  },
  arrowBtn: {
    width: '26px',
    height: '26px',
    borderRadius: praxisVars.radiusPill,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  dotsBank: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    overflow: 'hidden',
    flex: 1,
    paddingBlock: '3px',
  },
  paletteDot: {
    width: '22px',
    height: '22px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'rgba(128, 128, 128, 0.35)',
    cursor: 'pointer',
    flexShrink: 0,
  },
  bottomRow: {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    gap: '12px',
    alignItems: 'center',
  },
});

export interface ColorHarmonyPadProps {
  value?: ColorHarmonyValue;
  onChange?: (next: ColorHarmonyValue, colors: HarmonyColors) => void;
}

/**
 * (NEW) Praxis ColorHarmonyPad (Orbital Tactile Color Harmony Picker):
 * - Auto | Light | Dark harmony mode switcher inside a very fine `.praxis-micro-grid` canvas
 * - Drag any of the 3 circular color pickers (Primary, Secondary, Tertiary) to adapt X/Y harmony live
 * - Curated quick-hue carousel + Harmonic Wave chroma slider + brushed metallic Grain Noise knob
 */
export function ColorHarmonyPad({ value, onChange }: ColorHarmonyPadProps) {
  const { colorMode } = usePraxisBehavior();
  const [internal, setInternal] = useState<ColorHarmonyValue>(DEFAULT_HARMONY_VALUE);
  const [paletteOffset, setPaletteOffset] = useState(0);
  const [draggingOrb, setDraggingOrb] = useState<'primary' | 'secondary' | 'tertiary' | null>(null);
  const [copiedRole, setCopiedRole] = useState<string | null>(null);
  const padRef = useRef<HTMLDivElement>(null);

  const state = value ?? internal;
  const resolvedMode: 'light' | 'dark' =
    state.mode === 'auto' ? colorMode : state.mode;

  const secondaryPos = {
    x: clamp(state.primaryPos.x - state.spreadX * 1.15, 0.1, 0.9),
    y: clamp(state.primaryPos.y - state.spreadY * 0.95, 0.25, 0.82),
  };
  const tertiaryPos = {
    x: clamp(state.primaryPos.x + state.spreadX * 0.25, 0.1, 0.9),
    y: clamp(state.primaryPos.y + state.spreadY, 0.25, 0.82),
  };

  const colors: HarmonyColors = {
    primary: coordsToHex(state.primaryPos, state.chroma, resolvedMode),
    secondary: coordsToHex(secondaryPos, Math.max(20, state.chroma - 8), resolvedMode),
    tertiary: coordsToHex(tertiaryPos, Math.min(100, state.chroma + 6), resolvedMode),
  };

  const emit = (next: ColorHarmonyValue) => {
    const modeNow: 'light' | 'dark' = next.mode === 'auto' ? colorMode : next.mode;
    const sec = {
      x: clamp(next.primaryPos.x - next.spreadX * 1.15, 0.1, 0.9),
      y: clamp(next.primaryPos.y - next.spreadY * 0.95, 0.25, 0.82),
    };
    const ter = {
      x: clamp(next.primaryPos.x + next.spreadX * 0.25, 0.1, 0.9),
      y: clamp(next.primaryPos.y + next.spreadY, 0.25, 0.82),
    };
    const nextColors: HarmonyColors = {
      primary: coordsToHex(next.primaryPos, next.chroma, modeNow),
      secondary: coordsToHex(sec, Math.max(20, next.chroma - 8), modeNow),
      tertiary: coordsToHex(ter, Math.min(100, next.chroma + 6), modeNow),
    };
    if (!value) setInternal(next);
    onChange?.(next, nextColors);
  };

  const pointerToCoords = (clientX: number, clientY: number) => {
    const rect = padRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0.5, y: 0.5 };
    return {
      x: clamp((clientX - rect.left) / rect.width, 0.1, 0.9),
      y: clamp((clientY - rect.top) / rect.height, 0.25, 0.82),
    };
  };

  const moveOrb = (clientX: number, clientY: number) => {
    if (!draggingOrb) return;
    const pt = pointerToCoords(clientX, clientY);
    if (draggingOrb === 'primary') {
      emit({ ...state, primaryPos: pt });
    } else if (draggingOrb === 'secondary') {
      const nextSpreadX = clamp((state.primaryPos.x - pt.x) / 1.15, -0.45, 0.45);
      const nextSpreadY = clamp((state.primaryPos.y - pt.y) / 0.95, -0.45, 0.45);
      emit({ ...state, spreadX: nextSpreadX, spreadY: nextSpreadY });
    } else {
      const nextSpreadX = clamp((pt.x - state.primaryPos.x) / 0.25, -0.45, 0.45);
      const nextSpreadY = clamp(pt.y - state.primaryPos.y, -0.45, 0.45);
      emit({ ...state, spreadX: nextSpreadX, spreadY: nextSpreadY });
    }
  };

  const visibleDots = QUICK_PALETTE.slice(paletteOffset, paletteOffset + 7);
  const padForeground = resolvedMode === 'light' ? '#3f3f46' : '#e4e4e7';

  return (
    <div {...stylex.props(styles.root)}>
      <div
        ref={padRef}
        onPointerMove={(e) => {
          if (draggingOrb) moveOrb(e.clientX, e.clientY);
        }}
        onPointerUp={() => setDraggingOrb(null)}
        onPointerCancel={() => setDraggingOrb(null)}
        {...mergeSx(
          stylex.props(styles.padCanvas, resolvedMode === 'light' ? styles.padLight : styles.padDark),
          'praxis-micro-grid',
        )}
      >
        {/* Dynamic noise grain overlay driven by the Noise RotaryKnob */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: (state.noiseLevel / 100) * 0.42,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 140 140' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='hg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 ${resolvedMode === 'light' ? '0.08' : '1'}  0 0 0 0 ${resolvedMode === 'light' ? '0.08' : '1'}  0 0 0 0 ${resolvedMode === 'light' ? '0.1' : '1'}  0.33 0.33 0.33 0 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23hg)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Harmony orbital connector lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <line
            x1={state.primaryPos.x * 100}
            y1={state.primaryPos.y * 100}
            x2={secondaryPos.x * 100}
            y2={secondaryPos.y * 100}
            stroke={padForeground}
            strokeOpacity="0.22"
            strokeWidth="0.6"
            strokeDasharray="1.5 1.5"
          />
          <line
            x1={state.primaryPos.x * 100}
            y1={state.primaryPos.y * 100}
            x2={tertiaryPos.x * 100}
            y2={tertiaryPos.y * 100}
            stroke={padForeground}
            strokeOpacity="0.22"
            strokeWidth="0.6"
            strokeDasharray="1.5 1.5"
          />
        </svg>

        {/* Top Auto | Light | Dark mode bar */}
        <div role="radiogroup" aria-label="Harmony brightness mode" {...stylex.props(styles.topModes)}>
          {(
            [
              { id: 'auto', label: 'Auto mode', icon: Sparkles },
              { id: 'light', label: 'Light harmony', icon: Sun },
              { id: 'dark', label: 'Dark harmony', icon: Moon },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            const active = state.mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={active}
                aria-label={m.label}
                title={m.label}
                onClick={(e) => {
                  e.stopPropagation();
                  emit({ ...state, mode: m.id });
                }}
                {...stylex.props(styles.modeIconBtn)}
                style={{
                  backgroundColor: active
                    ? resolvedMode === 'light'
                      ? 'rgba(255,255,255,0.85)'
                      : 'rgba(255,255,255,0.16)'
                    : 'transparent',
                  color: padForeground,
                  opacity: active ? 1 : 0.6,
                }}
              >
                <Icon size={13} />
              </button>
            );
          })}
        </div>

        {/* Tertiary Harmony Orb */}
        <button
          type="button"
          aria-label={`Tertiary harmony color ${colors.tertiary}`}
          onPointerDown={(e) => {
            e.stopPropagation();
            padRef.current?.setPointerCapture(e.pointerId);
            setDraggingOrb('tertiary');
          }}
          {...stylex.props(styles.orbBtn)}
          style={{
            left: `${tertiaryPos.x * 100}%`,
            top: `${tertiaryPos.y * 100}%`,
            width: 24,
            height: 24,
            backgroundColor: colors.tertiary,
            zIndex: 2,
          }}
        />

        {/* Secondary Harmony Orb */}
        <button
          type="button"
          aria-label={`Secondary harmony color ${colors.secondary}`}
          onPointerDown={(e) => {
            e.stopPropagation();
            padRef.current?.setPointerCapture(e.pointerId);
            setDraggingOrb('secondary');
          }}
          {...stylex.props(styles.orbBtn)}
          style={{
            left: `${secondaryPos.x * 100}%`,
            top: `${secondaryPos.y * 100}%`,
            width: 28,
            height: 28,
            backgroundColor: colors.secondary,
            zIndex: 3,
          }}
        />

        {/* Primary Harmony Orb */}
        <button
          type="button"
          aria-label={`Primary harmony color ${colors.primary}`}
          onPointerDown={(e) => {
            e.stopPropagation();
            padRef.current?.setPointerCapture(e.pointerId);
            setDraggingOrb('primary');
          }}
          {...stylex.props(styles.orbBtn)}
          style={{
            left: `${state.primaryPos.x * 100}%`,
            top: `${state.primaryPos.y * 100}%`,
            width: 44,
            height: 44,
            borderWidth: 4,
            backgroundColor: colors.primary,
            zIndex: 4,
          }}
        />

        {/* Harmonic spread +/- controls */}
        <div {...stylex.props(styles.bottomSpreadControls)}>
          <button
            type="button"
            aria-label="Contract harmony spread"
            onClick={(e) => {
              e.stopPropagation();
              emit({
                ...state,
                spreadX: clamp(state.spreadX * 0.8, -0.45, 0.45),
                spreadY: clamp(state.spreadY * 0.8, -0.45, 0.45),
              });
            }}
            {...stylex.props(styles.spreadBtn)}
            style={{ color: padForeground }}
          >
            <Minus size={15} />
          </button>
          <button
            type="button"
            aria-label="Expand harmony spread"
            onClick={(e) => {
              e.stopPropagation();
              emit({
                ...state,
                spreadX: clamp(state.spreadX * 1.2 || 0.14, -0.45, 0.45),
                spreadY: clamp(state.spreadY * 1.2 || -0.24, -0.45, 0.45),
              });
            }}
            {...stylex.props(styles.spreadBtn)}
            style={{ color: padForeground }}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      {/* Live Primary / Secondary / Tertiary Harmony Output */}
      <div {...stylex.props(styles.harmonyReadout)}>
        {(
          [
            { key: '1°', hex: colors.primary },
            { key: '2°', hex: colors.secondary },
            { key: '3°', hex: colors.tertiary },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(item.hex);
              setCopiedRole(item.key);
              setTimeout(() => setCopiedRole(null), 900);
            }}
            {...stylex.props(styles.harmonyChip)}
            title="Click to copy hex"
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: 99,
                background: item.hex,
                border: '1px solid var(--praxis-border-strong)',
                flexShrink: 0,
              }}
            />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {copiedRole === item.key ? 'Copied' : item.hex}
            </span>
          </button>
        ))}
      </div>

      {/* Scrollbar-free circular palette strip */}
      <div {...stylex.props(styles.swatchStrip)}>
        <button
          type="button"
          aria-label="Previous harmony base hue"
          onClick={() => setPaletteOffset((p) => Math.max(0, p - 1))}
          {...stylex.props(styles.arrowBtn)}
        >
          <ChevronLeft size={15} />
        </button>

        <div {...mergeSx(stylex.props(styles.dotsBank), 'praxis-no-scrollbar')}>
          {visibleDots.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={`Set primary hue near ${hex}`}
              onClick={() => emit({ ...state, primaryPos: hexToCoords(hex) })}
              {...stylex.props(styles.paletteDot)}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next harmony base hue"
          onClick={() => setPaletteOffset((p) => Math.min(QUICK_PALETTE.length - 7, p + 1))}
          {...stylex.props(styles.arrowBtn)}
        >
          <ChevronRight size={15} />
        </button>
      </div>

      {/* Harmonic Wave Chroma Slider + Brushed Metallic Noise Dial */}
      <div {...stylex.props(styles.bottomRow)}>
        <PraxisSlider
          label="Chroma Wave"
          value={state.chroma}
          defaultValue={DEFAULT_HARMONY_VALUE.chroma}
          waveTrack
          onChange={(chroma) => emit({ ...state, chroma })}
        />
        <RotaryKnob
          label="Noise"
          value={state.noiseLevel}
          defaultValue={DEFAULT_HARMONY_VALUE.noiseLevel}
          size={56}
          onChange={(noiseLevel) => emit({ ...state, noiseLevel })}
        />
      </div>
    </div>
  );
}
