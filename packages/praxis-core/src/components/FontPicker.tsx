import React, { useEffect, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { ColorSwatchTrigger } from './ColorPicker.tsx';
import { PraxisSelect } from './PraxisSelect.tsx';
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
    gridTemplateColumns: '1.25fr 0.95fr',
    gap: '8px',
    alignItems: 'end',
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
  /* Seamless Toolcraft InputGroup for [Swatch + #HEX | Opacity %] */
  colorGroup: {
    display: 'flex',
    alignItems: 'center',
    height: '26px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    minWidth: 0,
  },
  hexPart: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    flex: 1,
    minWidth: 0,
    paddingInline: '3px 6px',
  },
  hexInput: {
    width: '100%',
    minWidth: 0,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    outline: 'none',
  },
  groupDivider: {
    width: '1px',
    height: '16px',
    backgroundColor: praxisVars.borderSubtle,
    flexShrink: 0,
  },
  preview: {
    padding: '10px 12px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    minHeight: '48px',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

export interface FontPickerProps {
  value?: FontPickerValue;
  sampleText?: string;
  onChange?: (next: FontPickerValue) => void;
}

/**
 * (NEW) Praxis FontPicker (modeled cleanly on Toolcraft FontPickerControl):
 * - Single-line PraxisSelect dropdowns for Typeface, Weight & Case (no cramped text wrapping)
 * - Atomic ScrubNumberField for Size (px) & embedded Opacity %
 * - Seamless ColorSwatchTrigger + #HEX input bar & live specimen preview
 */
export function FontPicker({
  value,
  sampleText = 'Enacted Behavioral Craft',
  onChange,
}: FontPickerProps) {
  const [internal, setInternal] = useState<FontPickerValue>(DEFAULT_FONT_PICKER_VALUE);
  const current = value ?? internal;

  const [hexDraft, setHexDraft] = useState(current.color);
  const [hexFocused, setHexFocused] = useState(false);

  useEffect(() => {
    if (!hexFocused) setHexDraft(current.color);
  }, [current.color, hexFocused]);

  const update = (patch: Partial<FontPickerValue>) => {
    const next = { ...current, ...patch };
    if (!value) setInternal(next);
    onChange?.(next);
  };

  const commitHex = () => {
    const clean = hexDraft.replace(/^#/, '').trim().toUpperCase();
    if (/^[0-9A-F]{3}$/.test(clean)) {
      const full = `#${clean.split('').map((c) => c + c).join('')}`;
      update({ color: full });
      setHexDraft(full);
    } else if (/^[0-9A-F]{6}$/.test(clean)) {
      const full = `#${clean}`;
      update({ color: full });
      setHexDraft(full);
    } else {
      setHexDraft(current.color);
    }
    setHexFocused(false);
  };

  const fontStack = STUDIO_FONTS.find((f) => f.label === current.family)?.stack ?? current.family;
  const cssTransform = current.textCase === 'original' ? 'none' : current.textCase;

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.row2)}>
        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Typeface</span>
          <PraxisSelect
            size="sm"
            fullWidth
            ariaLabel="Font family"
            value={current.family}
            onChange={(family) => update({ family })}
            options={STUDIO_FONTS.map((f) => ({
              value: f.label,
              label: f.label,
              previewStyle: { fontFamily: f.stack },
            }))}
          />
        </div>

        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Weight</span>
          <PraxisSelect
            size="sm"
            fullWidth
            ariaLabel="Font weight"
            value={current.weight}
            onChange={(weight) => update({ weight })}
            options={[
              { value: '400', label: 'Regular' },
              { value: '500', label: 'Medium' },
              { value: '600', label: 'Semibold' },
              { value: '700', label: 'Bold' },
            ]}
          />
        </div>
      </div>

      <div {...stylex.props(styles.row2)}>
        <div {...stylex.props(styles.fieldCol)}>
          <span {...stylex.props(styles.label)}>Size</span>
          <ScrubNumberField
            size="sm"
            fullWidth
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
          <PraxisSelect<FontTextCase>
            size="sm"
            fullWidth
            ariaLabel="Text case"
            value={current.textCase}
            onChange={(textCase) => update({ textCase })}
            options={[
              { value: 'original', label: 'Original' },
              { value: 'uppercase', label: 'UPPER' },
              { value: 'lowercase', label: 'lower' },
              { value: 'capitalize', label: 'Title Case' },
            ]}
          />
        </div>
      </div>

      <div {...stylex.props(styles.fieldCol)}>
        <span {...stylex.props(styles.label)}>Color &amp; Opacity</span>
        <div {...stylex.props(styles.colorGroup)}>
          <div {...stylex.props(styles.hexPart)}>
            <ColorSwatchTrigger
              value={current.color}
              opacity={current.opacity}
              showLabel={false}
              ariaLabel="Pick text color"
              onChange={(hex, op) => update({ color: hex, opacity: op ?? current.opacity })}
            />
            <input
              type="text"
              size={1}
              aria-label="Font color hex"
              value={hexDraft}
              onFocus={(e) => {
                setHexFocused(true);
                e.currentTarget.select();
              }}
              onBlur={commitHex}
              onChange={(e) => {
                const v = e.target.value.toUpperCase();
                if (/^#?[0-9A-F]{0,6}$/.test(v)) {
                  setHexDraft(v);
                  if (/^#?[0-9A-F]{6}$/.test(v)) {
                    update({ color: v.startsWith('#') ? v : `#${v}` });
                  }
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  commitHex();
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  setHexDraft(current.color);
                  setHexFocused(false);
                  e.currentTarget.blur();
                }
              }}
              {...stylex.props(styles.hexInput)}
            />
          </div>
          <span {...stylex.props(styles.groupDivider)} />
          <ScrubNumberField
            size="sm"
            variant="embedded"
            ariaLabel="Font opacity"
            value={current.opacity}
            defaultValue={100}
            min={0}
            max={100}
            unit="%"
            onChange={(opacity) => update({ opacity })}
          />
        </div>
      </div>

      <div {...stylex.props(styles.preview)}>
        <span
          style={{
            fontFamily: fontStack,
            fontWeight: Number(current.weight),
            fontSize: Math.min(28, current.size),
            lineHeight: 1.25,
            textTransform: cssTransform,
            color: current.color,
            opacity: current.opacity / 100,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {sampleText}
        </span>
      </div>
    </div>
  );
}
