import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';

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
    borderRadius: '9999px',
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
    gap: '7px',
    overflowX: 'auto',
    paddingBlock: '4px',
  },
  dotBtn: {
    width: '24px',
    height: '24px',
    borderRadius: '9999px',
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
    gap: '8px',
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
    borderRadius: '4px',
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
  desktopSwatch: {
    width: '44px',
    height: '22px',
    borderRadius: '4px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
  },
  hexReadout: {
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    paddingInline: '7px',
    paddingBlock: '3px',
    borderRadius: '4px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textPrimary,
  },
  channelRow: {
    display: 'grid',
    gridTemplateColumns: '16px 36px 1fr',
    alignItems: 'center',
    gap: '6px',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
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
  '#C1FF00',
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
 * (NEW) Praxis ColorSwatchPicker:
 * Morphs presentation and interaction per platform:
 * - Mobile: scrollable pastel dot strip with < / > arrows (Image 1)
 * - Web: 2-column #HEX pill swatches (Image 2)
 * - Desktop: compact RGB channel sliders + hex inspector (Images 3 & 4)
 */
export function ColorSwatchPicker({
  value,
  swatches = DEFAULT_SWATCHES,
  onChange,
}: ColorSwatchPickerProps) {
  const { colorPickerLayout } = usePraxisBehavior();
  const [page, setPage] = useState(0);

  if (colorPickerLayout === 'dot-carousel') {
    const windowSize = 9;
    const maxPage = Math.max(0, swatches.length - windowSize);
    const visible = swatches.slice(page, page + windowSize);
    return (
      <div {...stylex.props(styles.mobileStrip)}>
        <button
          type="button"
          aria-label="Previous swatches"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          {...stylex.props(styles.arrowBtn)}
        >
          <ChevronLeft size={16} />
        </button>
        <div {...stylex.props(styles.dotsRow)}>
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
    );
  }

  const [r, g, b] = hexToRgb(value);
  return (
    <div {...stylex.props(styles.desktopWrap)}>
      <div {...stylex.props(styles.desktopPreviewRow)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div {...stylex.props(styles.desktopSwatch)} style={{ backgroundColor: value }} />
          <div style={{ display: 'flex', gap: 3 }}>
            {swatches.slice(0, 5).map((hex) => (
              <button
                key={hex}
                type="button"
                aria-label={hex}
                onClick={() => onChange(hex)}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 3,
                  border: '1px solid var(--praxis-border-strong)',
                  background: hex,
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>
        <span {...stylex.props(styles.hexReadout)}>{value.toUpperCase()}</span>
      </div>
      {[
        { label: 'R', val: r, color: '#ef4444', update: (n: number) => onChange(rgbToHex(n, g, b)) },
        { label: 'G', val: g, color: '#22c55e', update: (n: number) => onChange(rgbToHex(r, n, b)) },
        { label: 'B', val: b, color: '#3b82f6', update: (n: number) => onChange(rgbToHex(r, g, n)) },
      ].map((ch) => (
        <label key={ch.label} {...stylex.props(styles.channelRow)}>
          <span>{ch.label}</span>
          <span>{ch.val}</span>
          <input
            type="range"
            min={0}
            max={255}
            value={ch.val}
            onChange={(e) => ch.update(Number(e.target.value))}
            style={{ accentColor: ch.color, width: '100%', cursor: 'ew-resize' }}
          />
        </label>
      ))}
    </div>
  );
}
