import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { PraxisSegmented } from './PraxisSegmented.tsx';
import { PraxisSlider } from './PraxisSlider.tsx';

export type ChannelKey = 'r' | 'g' | 'b';

export interface ChannelMixerChannel {
  r: number;
  g: number;
  b: number;
}

export interface ChannelMixerValue {
  r: ChannelMixerChannel;
  g: ChannelMixerChannel;
  b: ChannelMixerChannel;
}

export const DEFAULT_CHANNEL_MIXER_VALUE: ChannelMixerValue = {
  r: { r: 100, g: 0, b: 0 },
  g: { r: 0, g: 100, b: 0 },
  b: { r: 0, g: 0, b: 100 },
};

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  sliders: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  previewStrip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '8px 10px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
  },
  swatchPair: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  chip: {
    width: '16px',
    height: '16px',
    borderRadius: '4px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
  },
});

export interface ChannelMixerProps {
  value?: ChannelMixerValue;
  onChange?: (next: ChannelMixerValue) => void;
}

/**
 * (NEW) Praxis ChannelMixer (modeled on Toolcraft ChannelMixerControl):
 * R | G | B output channel tabs controlling three bipolar -200%..200% source sliders
 * with identity default resets (100% on active channel, 0% on cross-channels).
 */
export function ChannelMixer({ value, onChange }: ChannelMixerProps) {
  const [internal, setInternal] = useState<ChannelMixerValue>(DEFAULT_CHANNEL_MIXER_VALUE);
  const [activeChannel, setActiveChannel] = useState<ChannelKey>('r');

  const matrix = value ?? internal;
  const current = matrix[activeChannel];
  const baseDefaults = DEFAULT_CHANNEL_MIXER_VALUE[activeChannel];

  const updateChannel = (patch: Partial<ChannelMixerChannel>) => {
    const next: ChannelMixerValue = {
      ...matrix,
      [activeChannel]: { ...current, ...patch },
    };
    if (!value) setInternal(next);
    onChange?.(next);
  };

  // Sample input #E07A42 -> compute mixed preview color
  const clampByte = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const sr = 224;
  const sg = 122;
  const sb = 66;
  const outR = clampByte((sr * matrix.r.r + sg * matrix.r.g + sb * matrix.r.b) / 100);
  const outG = clampByte((sr * matrix.g.r + sg * matrix.g.g + sb * matrix.g.b) / 100);
  const outB = clampByte((sr * matrix.b.r + sg * matrix.b.g + sb * matrix.b.b) / 100);

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.headerRow)}>
        <PraxisSegmented<ChannelKey>
          value={activeChannel}
          onChange={setActiveChannel}
          options={[
            { value: 'r', label: 'Red (R)' },
            { value: 'g', label: 'Green (G)' },
            { value: 'b', label: 'Blue (B)' },
          ]}
        />
      </div>

      <div {...stylex.props(styles.sliders)}>
        <PraxisSlider
          label="Red source"
          min={-200}
          max={200}
          step={1}
          bipolar
          baseValue={baseDefaults.r}
          defaultValue={baseDefaults.r}
          unit="%"
          trackGradient="linear-gradient(to right, #00d4ff 0%, rgba(128, 128, 138, 0.35) 50%, #ff3b30 100%)"
          value={current.r}
          onChange={(r) => updateChannel({ r })}
        />
        <PraxisSlider
          label="Green source"
          min={-200}
          max={200}
          step={1}
          bipolar
          baseValue={baseDefaults.g}
          defaultValue={baseDefaults.g}
          unit="%"
          trackGradient="linear-gradient(to right, #ff2d92 0%, rgba(128, 128, 138, 0.35) 50%, #30d158 100%)"
          value={current.g}
          onChange={(g) => updateChannel({ g })}
        />
        <PraxisSlider
          label="Blue source"
          min={-200}
          max={200}
          step={1}
          bipolar
          baseValue={baseDefaults.b}
          defaultValue={baseDefaults.b}
          unit="%"
          trackGradient="linear-gradient(to right, #ffd60a 0%, rgba(128, 128, 138, 0.35) 50%, #0a84ff 100%)"
          value={current.b}
          onChange={(b) => updateChannel({ b })}
        />
      </div>

      <div {...stylex.props(styles.previewStrip)}>
        <span>Matrix {activeChannel.toUpperCase()}</span>
        <span {...stylex.props(styles.swatchPair)}>
          <span {...stylex.props(styles.chip)} style={{ backgroundColor: `rgb(${sr}, ${sg}, ${sb})` }} />
          <span>→</span>
          <span {...stylex.props(styles.chip)} style={{ backgroundColor: `rgb(${outR}, ${outG}, ${outB})` }} />
        </span>
      </div>
    </div>
  );
}
