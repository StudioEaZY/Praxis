import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { ColorSwatchTrigger } from './ColorPicker.tsx';
import { ScrubNumberField } from './ScrubNumberField.tsx';

export type FontTextCase = 'original' | 'uppercase' | 'lowercase' | 'capitalize';

export interface FontPickerValue {
  family: string;
  weight: string;
  size: number;
  textCase: FontTextCase;
  color: string;
  opacity: number;
}

export const DEFAULT_FONT_PICKER_VALUE: FontPickerValue = {
  family: 'Inter',
  weight: '600',
  size: 24,
  textCase: 'original',
  color: '#FAFAFA',
  opacity: 100,
};

const STUDIO_FONTS = [
  { label: 'Inter', stack: 'Inter, system-ui, sans-serif' },
  { label: 'Space Grotesk', stack: '"Space Grotesk", system-ui, sans-serif' },
  { label: 'JetBrains Mono', stack: '"JetBrains Mono", monospace' },
  { label: 'IBM Plex Mono', stack: '"IBM Plex Mono", monospace' },
  { label: 'Instrument Serif', stack: '"Instrument Serif", Georgia, serif' },
  { label: 'System UI', stack: 'system-ui, -apple-system, sans-serif' },
];

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    width: '100%',
  },
  row2: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 0.85fr',
    gap: '8px',
  },
  fieldCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
  },
  label: {
    fontSize: '11px',
    fontWeight: 500,
    color: praxisVars.textMuted,
  },
  select: {
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    paddingInline: '8px',
    outline: 'none',
    width: '100%',
  },
  colorBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    padding: '4px 6px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  preview: {
    padding: '12px 14px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    minHeight: '54px',
    display: 'flex',
    alignItems: 'center',
  },
});

export interface FontPickerProps {
  value?: FontPickerValue;
  sampleText?: string;
  onChange?: (next: FontPickerValue) => void;
}

/**
 * (NEW) Praxis FontPicker (modeled on Toolcraft FontPickerControl):
 * Family, Weight, atomic ScrubNumberField Size (px), Case transform,
 * summonable Color Wheel + Opacity %, and live specimen preview.
 */
export function FontPicker({
  value,
  sampleText = 'Enacted Behavioral Craft',
  onChange,
}: FontPickerProps) {
  const [internal, setInternal] = useState<FontPickerValue>(DEFAULT_FONT_PICKER_VALUE);
  const current = value ?? internal;

  const update = (patch: Partial<FontPickerValue>) => {
    const next = { ...current, ...patch };
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const fontStack = STUDIO_FONTS.find((f) => f.label === current.family)?.stack ?? current.family;
  const cssTransform = current.textCase === 'original' ? 'none' : current.textCase;

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row2)}>
        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Typeface</span>
          <select
            aria-label="Font family"
            value={current.family}
            onChange={(e) => update({ family: e.target.value })}
            {...stylex.props(styles.select)}
          >
            {STUDIO_FONTS.map((f) => (
              <option key={f.label} value={f.label}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Weight</span>
          <select
            aria-label="Font weight"
            value={current.weight}
            onChange={(e) => update({ weight: e.target.value })}
            {...stylex.props(styles.select)}
          >
            <option value="400">Regular 400</option>
            <option value="500">Medium 500</option>
            <option value="600">Semibold 600</option>
            <option value="700">Bold 700</option>
          </select>
        </div>
      </div>

      <div {...stylex.props(styles.row2)}>
        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Size</span>
          <ScrubNumberField
            size="sm"
            ariaLabel="Font size"
            value={current.size}
            defaultValue={24}
            min={8}
            max={96}
            unit="px"
            onChange={(size) => update({ size })}
          />
        </div>

        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Case</span>
          <select
            aria-label="Text case"
            value={current.textCase}
            onChange={(e) => update({ textCase: e.target.value as FontTextCase })}
            {...stylex.props(styles.select)}
          >
            <option value="original">Original</option>
            <option value="uppercase">UPPER</option>
            <option value="lowercase">lower</option>
            <option value="capitalize">Title Case</option>
          </select>
        </div>
      </div>

      <div {...stylex.props(styles.colorBar)}>
        <ColorSwatchTrigger
          value={current.color}
          opacity={current.opacity}
          ariaLabel="Pick text color"
          onChange={(hex, op) => update({ color: hex, opacity: op ?? current.opacity })}
        />
        <ScrubNumberField
          size="sm"
          ariaLabel="Font opacity"
          value={current.opacity}
          defaultValue={100}
          min={0}
          max={100}
          unit="%"
          onChange={(opacity) => update({ opacity })}
        />
      </div>

      <div {...stylex.props(styles.preview)}>
        <span
          style={{
            fontFamily: fontStack,
            fontWeight: Number(current.weight),
            fontSize: Math.min(34, current.size),
            lineHeight: 1.2,
            textTransform: cssTransform,
            color: current.color,
            opacity: current.opacity / 100,
          }}
        >
          {sampleText}
        </span>
      </div>
    </div>
  );
}
