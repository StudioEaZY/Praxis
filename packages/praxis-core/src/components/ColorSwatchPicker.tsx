import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { PraxisSlider } from './PraxisSlider.tsx';
import { ColorSwatchTrigger } from './ColorPicker.tsx';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  mobileStrip: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'space-between',
  },
  arrowBtn: {
    width: '32px',
    height: '32px',
    borderRadius: praxisVars.radiusPill,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  dotsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    overflow: 'hidden',
    paddingBlock: '6px',
    paddingInline: '2px',
    flex: 1,
    minWidth: 0,
  },
  dotBtn: {
    width: '24px',
    height: '24px',
    borderRadius: praxisVars.radiusPill,
    borderWidth: '2px',
    borderStyle: 'solid',
    cursor: 'pointer',
    flexShrink: 0,
    transitionProperty: 'transform, box-shadow',
    transitionDuration: '140ms',
  },
  hexGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '6px',
  },
  hexPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    paddingInline: '8px',
    paddingBlock: '6px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    cursor: 'pointer',
    textAlign: 'left',
  },
  hexPillActive: {
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 0 0 1px var(--praxis-accent-primary)',
  },
  hexChip: {
    width: '14px',
    height: '14px',
    borderRadius: praxisVars.radiusInner,
    flexShrink: 0,
  },
  desktopWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  desktopPreviewRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  },
});

const DEFAULT_SWATCHES = [
  '#F2ECE4',
  '#D99CA7',
  '#8C688C',
  '#C95D5D',
  '#E08A5A',
  '#E8D06B',
  '#8EDB8E',
  '#7FB3D5',
  '#5A6582',
  '#0076FF',
  '#0C8CE9',
  '#7C5CFF',
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full || '0076ff', 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.min(255, Math.max(0, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export interface ColorSwatchPickerProps {
  value: string;
  swatches?: string[];
  onChange: (hex: string) => void;
}

/**
 * Adaptive ColorSwatchPicker:
 * - Mobile: scrollable M3 tonal dot strip with < / > arrows + summonable Color Wheel trigger
 * - Web: 2-column Toolcraft #HEX pill swatches + summonable Color Wheel trigger
 * - Desktop: overhauled custom gradient RGB PraxisSliders (no native <input type="range">!) + summonable Color Wheel trigger
 */
export function ColorSwatchPicker({
  value,
  swatches = DEFAULT_SWATCHES,
  onChange,
}: ColorSwatchPickerProps) {
  const { colorPickerLayout } = usePraxisBehavior();
  const [page, setPage] = useState(0);

  if (colorPickerLayout === 'dot-carousel') {
    const windowSize = 5;
    const maxPage = Math.max(0, swatches.length - windowSize);
    const visible = swatches.slice(page, page + windowSize);
    return (
      <div {...stylex.props(styles.mobileStrip)}>
        <ColorSwatchTrigger value={value} showLabel={false} onChange={(hex) => onChange(hex)} />
        <button
          type="button"
          aria-label="Previous swatches"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          {...stylex.props(styles.arrowBtn)}
        >
          <ChevronLeft size={16} />
        </button>
        <div {...mergeSx(stylex.props(styles.dotsRow), 'praxis-no-scrollbar')}>
          {visible.map((hex) => {
            const active = hex.toLowerCase() === value.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                aria-label={`Select color ${hex}`}
                onClick={() => onChange(hex)}
                {...stylex.props(styles.dotBtn)}
                style={{
                  backgroundColor: hex,
                  borderColor: active ? 'var(--praxis-text-primary)' : 'rgba(0,0,0,0.16)',
                  transform: active ? 'scale(1.16)' : 'scale(1)',
                }}
              />
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Next swatches"
          onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
          {...stylex.props(styles.arrowBtn)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    );
  }

  if (colorPickerLayout === 'hex-pills') {
    const visible = swatches.slice(0, 6);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11.5, color: 'var(--praxis-text-secondary)' }}>Active Color</span>
          <ColorSwatchTrigger value={value} onChange={(hex) => onChange(hex)} />
        </div>
        <div {...stylex.props(styles.hexGrid)}>
          {visible.map((hex) => {
            const active = hex.toLowerCase() === value.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                onClick={() => onChange(hex)}
                {...stylex.props(styles.hexPill, active && styles.hexPillActive)}
              >
                <span {...stylex.props(styles.hexChip)} style={{ backgroundColor: hex }} />
                <span>{hex.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const [r, g, b] = hexToRgb(value);
  return (
    <div {...stylex.props(styles.desktopWrap)}>
      <div {...stylex.props(styles.desktopPreviewRow)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {swatches.slice(0, 5).map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={hex}
              onClick={() => onChange(hex)}
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                border:
                  hex.toLowerCase() === value.toLowerCase()
                    ? '2px solid var(--praxis-accent-primary)'
                    : '1px solid var(--praxis-border-strong)',
                background: hex,
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
        <ColorSwatchTrigger value={value} onChange={(hex) => onChange(hex)} />
      </div>

      <PraxisSlider
        label="Red (R)"
        min={0}
        max={255}
        value={r}
        defaultValue={0}
        unit=""
        trackGradient={`linear-gradient(to right, rgb(0, ${g}, ${b}), rgb(255, ${g}, ${b}))`}
        onChange={(n) => onChange(rgbToHex(n, g, b))}
      />
      <PraxisSlider
        label="Green (G)"
        min={0}
        max={255}
        value={g}
        defaultValue={118}
        unit=""
        trackGradient={`linear-gradient(to right, rgb(${r}, 0, ${b}), rgb(${r}, 255, ${b}))`}
        onChange={(n) => onChange(rgbToHex(r, n, b))}
      />
      <PraxisSlider
        label="Blue (B)"
        min={0}
        max={255}
        value={b}
        defaultValue={255}
        unit=""
        trackGradient={`linear-gradient(to right, rgb(${r}, ${g}, 0), rgb(${r}, ${g}, 255))`}
        onChange={(n) => onChange(rgbToHex(r, g, n))}
      />
    </div>
  );
}
