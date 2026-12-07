import React, { useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Copy, Layers, Plus, Sparkles, Trash2 } from 'lucide-react';
import { PLATFORM_PROFILES, type PraxisPlatform } from '@praxis/themes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import {
  BUILT_IN_PLATFORMS,
  ColorPicker,
  PraxisButton,
  PraxisProvider,
  PraxisSelect,
  PraxisSlider,
  PraxisSwitch,
  RotaryKnob,
  SAMPLE_CUSTOM_PLATFORM_PRESETS,
  ScrubNumberField,
  definePraxisPlatform,
  mergeSx,
  usePraxisBehavior,
  type PraxisBehaviorTraits,
  type PraxisBuiltInPlatform,
  type PraxisButtonStyle,
  type PraxisColorPickerLayout,
  type PraxisCommandPresentation,
  type PraxisDensity,
  type PraxisDialogPresentation,
  type PraxisFineScrubModifier,
  type PraxisPlatformDefinition,
  type PraxisPlatformId,
  type PraxisResetGesture,
  type PraxisSliderStyle,
  type PraxisSwitchStyle,
} from '@praxis/core';

const styles = stylex.create({
  page: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '24px 20px 64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  header: {
    padding: '20px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  compareGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
  },
  themeCard: {
    borderRadius: praxisVars.radiusPanel,
    padding: '16px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    boxShadow: praxisVars.panelShadow,
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  studioSection: {
    borderRadius: praxisVars.radiusPanel,
    padding: '20px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  studioGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
    gap: '18px',
    alignItems: 'start',
  },
  traitGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
    gap: '10px',
  },
  fieldBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  fieldLabel: {
    fontSize: '11px',
    fontWeight: 600,
    color: praxisVars.textMuted,
    fontFamily: praxisVars.fontMono,
  },
  textInput: {
    height: '30px',
    paddingInline: '9px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    fontFamily: praxisVars.fontUi,
    outline: 'none',
  },
  presetRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  presetBtn: {
    height: '28px',
    paddingInline: '10px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      color: praxisVars.textPrimary,
    },
  },
  previewBox: {
    borderRadius: praxisVars.radiusPanel,
    padding: '16px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceStage,
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  codeBox: {
    margin: 0,
    padding: '12px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    lineHeight: 1.5,
    color: praxisVars.textPrimary,
    overflowX: 'auto',
  },
  textureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
  },
  textureTile: {
    height: '116px',
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceStage,
    padding: '12px',
    display: 'flex',
    alignItems: 'flex-end',
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
  },
  matrixTable: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '12.5px',
  },
});

export interface ThemesPageProps {
  customPlatforms?: Record<string, PraxisPlatformDefinition>;
  onSaveCustomPlatform?: (def: PraxisPlatformDefinition, activate?: boolean) => void;
  onDeleteCustomPlatform?: (id: string) => void;
  onActivatePlatform?: (id: PraxisPlatformId) => void;
  behaviorOverrides?: Partial<PraxisBehaviorTraits>;
  onBehaviorOverridesChange?: (next: Partial<PraxisBehaviorTraits>) => void;
}

const ACCENT_OPTIONS = [
  { value: '', label: 'Inherit Base Accent' },
  { value: '#0f6cbd', label: 'Fluent Cobalt (#0f6cbd)' },
  { value: '#0a84ff', label: 'Apple Studio Blue (#0a84ff)' },
  { value: '#3daee9', label: 'KDE Breeze Cyan (#3daee9)' },
  { value: '#1a9fff', label: 'Steam Deck Blue (#1a9fff)' },
  { value: '#6750a4', label: 'Material Violet (#6750a4)' },
  { value: '#10b981', label: 'Emerald Studio (#10b981)' },
  { value: '#f59e0b', label: 'Amber Signal (#f59e0b)' },
];

const RADIUS_OPTIONS = [
  { value: '', label: 'Inherit Base Radius' },
  { value: '2px', label: '2px (Razor Flat)' },
  { value: '4px', label: '4px (Fluent 2)' },
  { value: '8px', label: '8px (Toolcraft / Web)' },
  { value: '12px', label: '12px (Liquid Glass)' },
  { value: '9999px', label: '9999px (M3 Pill)' },
];

export function ThemesPage({
  customPlatforms = {},
  onSaveCustomPlatform,
  onDeleteCustomPlatform,
  onActivatePlatform,
}: ThemesPageProps) {
  const { colorMode, platform: activePlatformId } = usePraxisBehavior();
  const [val, setVal] = useState(60);
  const [steps, setSteps] = useState(60);
  const [knob, setKnob] = useState(50);
  const [scrubX, setScrubX] = useState(42);
  const [previewColor, setPreviewColor] = useState('#3daee9');
  const [enabled, setEnabled] = useState(true);

  const [draft, setDraft] = useState<PraxisPlatformDefinition>(() => ({
    ...SAMPLE_CUSTOM_PLATFORM_PRESETS[1], // Start ready with macOS Studio hybrid
  }));
  const [copiedCode, setCopiedCode] = useState(false);

  const platforms: PraxisPlatform[] = ['desktop', 'mobile', 'web'];
  const savedCustomList = Object.values(customPlatforms);

  const updateTrait = <K extends keyof PraxisBehaviorTraits>(key: K, value: PraxisBehaviorTraits[K]) => {
    setDraft((prev) => ({
      ...prev,
      behaviors: {
        ...prev.behaviors,
        [key]: value,
      },
    }));
  };

  const applyBaseClone = (base: PraxisBuiltInPlatform) => {
    const template = BUILT_IN_PLATFORMS[base];
    setDraft(
      definePraxisPlatform({
        id: `${base}-variant`,
        label: `${template.label} Custom`,
        designLanguage: `Custom (${template.designLanguage})`,
        extends: base,
        behaviors: { ...template.behaviors },
        tokenOverrides: {},
      }),
    );
  };

  const loadPresetIntoDraft = (preset: PraxisPlatformDefinition) => {
    setDraft({
      ...preset,
      behaviors: { ...preset.behaviors },
      tokenOverrides: preset.tokenOverrides ? { ...preset.tokenOverrides } : {},
    });
  };

  const handleLoadAll4Presets = () => {
    if (!onSaveCustomPlatform) return;
    SAMPLE_CUSTOM_PLATFORM_PRESETS.forEach((p, idx) => {
      onSaveCustomPlatform(p, idx === 0);
    });
  };

  const generatedCode = useMemo(() => {
    const cleanOverrides = Object.fromEntries(
      Object.entries(draft.tokenOverrides ?? {}).filter(([, v]) => Boolean(v)),
    );
    return `import { definePraxisPlatform, PraxisProvider } from '@praxis/core';

export const ${draft.id.replace(/[^a-zA-Z0-9]/g, '_')}Platform = definePraxisPlatform({
  id: '${draft.id}',
  label: '${draft.label}',
  designLanguage: '${draft.designLanguage}',
  extends: '${draft.extends}',
  behaviors: ${JSON.stringify(draft.behaviors, null, 4).replace(/\n/g, '\n  ')},${
    Object.keys(cleanOverrides).length > 0
      ? `\n  tokenOverrides: ${JSON.stringify(cleanOverrides, null, 4).replace(/\n/g, '\n  ')},`
      : ''
  }
});

// Register once on <PraxisProvider customPlatforms={{ [${draft.id}.id]: ${draft.id}Platform }} platform="${draft.id}">`;
  }, [draft]);

  const copyCode = () => {
    navigator.clipboard?.writeText(generatedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  };

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.header)}>
        <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700 }}>
          Open Behavioral Themes &amp; Custom Platform Studio
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--praxis-text-secondary)', lineHeight: 1.55 }}>
          Desktop pairs <strong>Windows Fluent 2 × Apple Liquid Glass</strong>, Mobile embodies{' '}
          <strong>Material Design 3 Expressive</strong>, and Web unifies <strong>Toolcraft × shadcn/ui</strong> — and
          every behavioral trait can be mixed, matched, or saved as unlimited custom OS targets (Windows 11, macOS
          Studio, Linux KDE, SteamOS, etc.).
        </p>
      </div>

      {/* 1. Open Behavioral Logic & Custom Platform Builder */}
      <section {...stylex.props(styles.studioSection)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={16} color="var(--praxis-accent-primary)" />
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
                Mix-and-Match Behavioral Platform Builder
              </h2>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
              Compose any number of OS variants by mixing visual chrome with independent interaction traits, then save
              directly into the TopBar platform switcher.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {onSaveCustomPlatform && (
              <button type="button" onClick={handleLoadAll4Presets} {...stylex.props(styles.presetBtn)}>
                <Layers size={13} />
                <span>Seed All 4 Desktop/OS Presets</span>
              </button>
            )}
            <PraxisButton
              label="Save & Activate Platform"
              variant="primary"
              onClick={() => onSaveCustomPlatform?.(definePraxisPlatform({
                id: draft.id,
                label: draft.label,
                tagline: draft.tagline,
                designLanguage: draft.designLanguage,
                extends: draft.extends,
                behaviors: draft.behaviors,
                tokenOverrides: draft.tokenOverrides,
              }), true)}
            />
          </div>
        </div>

        <div {...stylex.props(styles.presetRow)}>
          <span style={{ fontSize: 11.5, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
            Load OS Preset:
          </span>
          {SAMPLE_CUSTOM_PLATFORM_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => loadPresetIntoDraft(preset)}
              {...stylex.props(styles.presetBtn)}
            >
              {preset.label}
            </button>
          ))}
          <span style={{ fontSize: 11.5, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)', marginLeft: 4 }}>
            Clone Base:
          </span>
          {platforms.map((b) => (
            <button key={b} type="button" onClick={() => applyBaseClone(b)} {...stylex.props(styles.presetBtn)}>
              <Plus size={11} />
              <span>{BUILT_IN_PLATFORMS[b].label}</span>
            </button>
          ))}
        </div>

        <div {...stylex.props(styles.studioGrid)}>
          {/* Left: Identity + Every Trait Control */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div {...stylex.props(styles.traitGrid)}>
              <label {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Platform Label</span>
                <input
                  value={draft.label}
                  onChange={(e) => setDraft((prev) => ({ ...prev, label: e.target.value }))}
                  placeholder="macOS Studio"
                  {...stylex.props(styles.textInput)}
                />
              </label>

              <label {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Platform ID (slug)</span>
                <input
                  value={draft.id}
                  onChange={(e) => setDraft((prev) => ({ ...prev, id: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') }))}
                  placeholder="macos-studio"
                  {...stylex.props(styles.textInput)}
                />
              </label>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Base StyleX Theme (extends)</span>
                <PraxisSelect<PraxisBuiltInPlatform>
                  fullWidth
                  size="sm"
                  ariaLabel="Base Theme"
                  value={draft.extends}
                  options={[
                    { value: 'desktop', label: 'Desktop (Fluent × Glass)' },
                    { value: 'mobile', label: 'Mobile (M3 Expressive)' },
                    { value: 'web', label: 'Web (Toolcraft × shadcn)' },
                  ]}
                  onChange={(next) => setDraft((prev) => ({ ...prev, extends: next }))}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Button Style Trait</span>
                <PraxisSelect<PraxisButtonStyle>
                  fullWidth
                  size="sm"
                  ariaLabel="Button Style"
                  value={draft.behaviors.buttonStyle}
                  options={[
                    { value: 'fluent-flat', label: 'fluent-flat' },
                    { value: 'monochrome-studio', label: 'monochrome-studio' },
                    { value: 'm3-pill', label: 'm3-pill' },
                  ]}
                  onChange={(v) => updateTrait('buttonStyle', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Switch Style Trait</span>
                <PraxisSelect<PraxisSwitchStyle>
                  fullWidth
                  size="sm"
                  ariaLabel="Switch Style"
                  value={draft.behaviors.switchStyle}
                  options={[
                    { value: 'rectangular', label: 'rectangular (Desktop)' },
                    { value: 'capsule', label: 'capsule (Web)' },
                    { value: 'm3-expressive', label: 'm3-expressive (Mobile)' },
                  ]}
                  onChange={(v) => updateTrait('switchStyle', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Slider Style Trait</span>
                <PraxisSelect<PraxisSliderStyle>
                  fullWidth
                  size="sm"
                  ariaLabel="Slider Style"
                  value={draft.behaviors.sliderStyle}
                  options={[
                    { value: 'fluent-circle', label: 'fluent-circle' },
                    { value: 'toolcraft-bar', label: 'toolcraft-bar' },
                    { value: 'm3-thick', label: 'm3-thick' },
                    { value: 'wave', label: 'wave (expressive)' },
                  ]}
                  onChange={(v) => updateTrait('sliderStyle', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Color Picker Layout</span>
                <PraxisSelect<PraxisColorPickerLayout>
                  fullWidth
                  size="sm"
                  ariaLabel="Color Picker Layout"
                  value={draft.behaviors.colorPickerLayout}
                  options={[
                    { value: 'inspector-sliders', label: 'inspector-sliders' },
                    { value: 'dot-carousel', label: 'dot-carousel' },
                    { value: 'hex-pills', label: 'hex-pills' },
                  ]}
                  onChange={(v) => updateTrait('colorPickerLayout', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Command Surface</span>
                <PraxisSelect<PraxisCommandPresentation>
                  fullWidth
                  size="sm"
                  ariaLabel="Command Surface"
                  value={draft.behaviors.commandPresentation}
                  options={[
                    { value: 'docked-script', label: 'docked-script' },
                    { value: 'ai-quarter-sheet', label: 'ai-quarter-sheet' },
                    { value: 'split-foldable', label: 'split-foldable' },
                  ]}
                  onChange={(v) => updateTrait('commandPresentation', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Dialog Presentation</span>
                <PraxisSelect<PraxisDialogPresentation>
                  fullWidth
                  size="sm"
                  ariaLabel="Dialog Presentation"
                  value={draft.behaviors.dialogPresentation}
                  options={[
                    { value: 'modal', label: 'modal (Centered)' },
                    { value: 'bottom-sheet', label: 'bottom-sheet (Swipe)' },
                  ]}
                  onChange={(v) => updateTrait('dialogPresentation', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Control Density</span>
                <PraxisSelect<PraxisDensity>
                  fullWidth
                  size="sm"
                  ariaLabel="Control Density"
                  value={draft.behaviors.density}
                  options={[
                    { value: 'compact', label: 'compact (Desktop)' },
                    { value: 'comfortable', label: 'comfortable (Web)' },
                    { value: 'spacious', label: 'spacious (Touch)' },
                  ]}
                  onChange={(v) => updateTrait('density', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Fine Scrub Modifier</span>
                <PraxisSelect<PraxisFineScrubModifier>
                  fullWidth
                  size="sm"
                  ariaLabel="Fine Scrub Modifier"
                  value={draft.behaviors.fineScrubModifier}
                  options={[
                    { value: 'Shift', label: 'Shift (0.1× precision)' },
                    { value: 'Alt', label: 'Alt / Option' },
                    { value: 'Meta', label: 'Cmd / Super' },
                    { value: 'None', label: 'None (Touch)' },
                  ]}
                  onChange={(v) => updateTrait('fineScrubModifier', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Reset Gesture</span>
                <PraxisSelect<PraxisResetGesture>
                  fullWidth
                  size="sm"
                  ariaLabel="Reset Gesture"
                  value={draft.behaviors.resetGesture}
                  options={[
                    { value: 'both', label: 'Double-click + Alt+Click' },
                    { value: 'double-click', label: 'Double-click only' },
                    { value: 'double-tap', label: 'Double-tap (Touch)' },
                    { value: 'alt-click', label: 'Alt+Click only' },
                    { value: 'none', label: 'Disabled' },
                  ]}
                  onChange={(v) => updateTrait('resetGesture', v)}
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Accent Token Override</span>
                <PraxisSelect
                  fullWidth
                  size="sm"
                  ariaLabel="Accent Override"
                  value={draft.tokenOverrides?.accentPrimary ?? ''}
                  options={ACCENT_OPTIONS}
                  onChange={(v) =>
                    setDraft((prev) => ({
                      ...prev,
                      tokenOverrides: {
                        ...prev.tokenOverrides,
                        accentPrimary: v || undefined,
                        buttonPrimaryBg: v || undefined,
                      },
                    }))
                  }
                />
              </div>

              <div {...stylex.props(styles.fieldBox)}>
                <span {...stylex.props(styles.fieldLabel)}>Corner Radius Override</span>
                <PraxisSelect
                  fullWidth
                  size="sm"
                  ariaLabel="Radius Override"
                  value={draft.tokenOverrides?.radiusControl ?? ''}
                  options={RADIUS_OPTIONS}
                  onChange={(v) =>
                    setDraft((prev) => ({
                      ...prev,
                      tokenOverrides: {
                        ...prev.tokenOverrides,
                        radiusControl: v || undefined,
                      },
                    }))
                  }
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
              <PraxisSwitch
                label="Show Keyboard Hints"
                checked={draft.behaviors.showKeyboardHints}
                onChange={(v) => updateTrait('showKeyboardHints', v)}
              />
              <div style={{ flex: 1, minWidth: 190 }}>
                <PraxisSlider
                  label="Noise Texture Scale"
                  min={0}
                  max={1.5}
                  step={0.05}
                  value={draft.behaviors.noiseIntensity}
                  defaultValue={0.9}
                  onChange={(v) => updateTrait('noiseIntensity', Number(v.toFixed(2)))}
                />
              </div>
            </div>
          </div>

          {/* Right: Isolated Live Behavioral Preview + Codegen */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <PraxisProvider
              platform={draft.id}
              colorMode={colorMode}
              customPlatforms={{ [draft.id]: draft }}
            >
              <div {...mergeSx(stylex.props(styles.previewBox), 'praxis-noise-subtle')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{draft.label || draft.id} Live Stage</div>
                    <div style={{ fontSize: 11, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
                      extends {draft.extends} · {draft.behaviors.buttonStyle} · {draft.behaviors.switchStyle} · {draft.behaviors.sliderStyle}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 10.5,
                      padding: '3px 8px',
                      borderRadius: 9999,
                      background: 'var(--praxis-accent-soft)',
                      color: 'var(--praxis-accent-primary)',
                      fontFamily: 'var(--praxis-font-mono)',
                    }}
                  >
                    {draft.behaviors.density}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <PraxisButton label="Primary Action" variant="primary" shortcut={['mod', 's']} touchHint="Tap" />
                  <PraxisButton label="Secondary" variant="secondary" />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <PraxisSwitch label="Tactile Switch" checked={enabled} onChange={setEnabled} />
                  <div style={{ width: 150 }}>
                    <ScrubNumberField axis="X" unit="cm" value={scrubX} defaultValue={42} onChange={setScrubX} />
                  </div>
                  <RotaryKnob label="Drive" value={knob} defaultValue={50} size={46} onChange={setKnob} />
                </div>

                <PraxisSlider label="Contrast" value={val} defaultValue={60} onChange={setVal} />
                <ColorPicker value={previewColor} onChange={setPreviewColor} />
              </div>
            </PraxisProvider>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                  Composable Platform Code
                </span>
                <button type="button" onClick={copyCode} {...stylex.props(styles.presetBtn)}>
                  {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedCode ? 'Copied' : 'Copy definePraxisPlatform()'}</span>
                </button>
              </div>
              <pre {...stylex.props(styles.codeBox)}>{generatedCode}</pre>
            </div>
          </div>
        </div>

        {/* Saved Custom Platforms Shelf */}
        {savedCustomList.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 700 }}>
              Saved Custom Platforms ({savedCustomList.length})
            </h3>
            <div {...stylex.props(styles.compareGrid)}>
              {savedCustomList.map((cp) => {
                const isActive = activePlatformId === cp.id;
                return (
                  <div key={cp.id} {...stylex.props(styles.themeCard)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <div>
                        <div style={{ fontSize: 14.5, fontWeight: 700 }}>{cp.label}</div>
                        <div style={{ fontSize: 11, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
                          {cp.id} · extends {cp.extends}
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: 10.5,
                          padding: '2px 8px',
                          borderRadius: 9999,
                          background: isActive ? 'var(--praxis-accent-primary)' : 'var(--praxis-accent-soft)',
                          color: isActive ? '#ffffff' : 'var(--praxis-accent-primary)',
                          fontFamily: 'var(--praxis-font-mono)',
                          fontWeight: 600,
                        }}
                      >
                        {isActive ? 'ACTIVE' : cp.behaviors.density}
                      </span>
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--praxis-text-secondary)', fontFamily: 'var(--praxis-font-mono)' }}>
                      {cp.behaviors.buttonStyle} · {cp.behaviors.switchStyle} · {cp.behaviors.sliderStyle} ·{' '}
                      {cp.behaviors.fineScrubModifier}
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <PraxisButton
                        label={isActive ? 'Active Globally' : 'Activate'}
                        variant={isActive ? 'secondary' : 'primary'}
                        onClick={() => onActivatePlatform?.(cp.id)}
                      />
                      <PraxisButton label="Edit" variant="secondary" onClick={() => loadPresetIntoDraft(cp)} />
                      {onDeleteCustomPlatform && (
                        <button
                          type="button"
                          aria-label={`Delete ${cp.label}`}
                          onClick={() => onDeleteCustomPlatform(cp.id)}
                          {...stylex.props(styles.presetBtn)}
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 2. Built-in Platform Side-by-Side Comparison */}
      <div {...stylex.props(styles.compareGrid)}>
        {platforms.map((p) => {
          const meta = PLATFORM_PROFILES[p];
          return (
            <PraxisProvider key={p} platform={p} colorMode={colorMode}>
              <div {...mergeSx(stylex.props(styles.themeCard), p === 'mobile' ? 'praxis-noise-subtle' : undefined)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{meta.label} Theme</div>
                    <div style={{ fontSize: 11.5, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
                      {meta.designLanguage}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontFamily: 'var(--praxis-font-mono)',
                      padding: '3px 8px',
                      borderRadius: 9999,
                      background: 'var(--praxis-accent-soft)',
                      color: 'var(--praxis-accent-primary)',
                    }}
                  >
                    {meta.controlHeightPx}px
                  </span>
                </div>

                <PraxisSlider label="Contrast" value={val} defaultValue={60} onChange={setVal} />
                <PraxisSlider label="Steps" variant="discrete" ticks={6} step={20} value={steps} defaultValue={60} onChange={setSteps} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <PraxisSwitch label="Tactile Mode" checked={enabled} onChange={setEnabled} />
                  <RotaryKnob label="Grain" value={knob} defaultValue={50} size={48} onChange={setKnob} />
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <PraxisButton label="Primary Action" variant="primary" shortcut={['mod', 's']} touchHint="Tap" />
                  <PraxisButton label="Secondary" variant="secondary" />
                </div>

                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: 'var(--praxis-text-secondary)', lineHeight: 1.55 }}>
                  {meta.inputHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </PraxisProvider>
          );
        })}
      </div>

      {/* 3. Subtle Tactile Texture Layers */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>Built-in Tactile Texture Layers (CSS + SVG)</h2>
        <div {...stylex.props(styles.textureGrid)}>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-noise-subtle')}>
            .praxis-noise-subtle (calibrated fractalNoise)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-noise-metallic')}>
            .praxis-noise-metallic (Dial surface)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-dot-matrix')}>
            .praxis-dot-matrix (Vector &amp; Orb pads)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-grid-pattern')}>
            .praxis-grid-pattern (3D Viewport)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-checkerboard')}>
            .praxis-checkerboard (Material preview)
          </div>
        </div>
      </section>

      {/* 4. Behavioral Matrix */}
      <section
        style={{
          padding: 18,
          borderRadius: 12,
          background: 'var(--praxis-surface-panel)',
          border: '1px solid var(--praxis-border-subtle)',
          overflowX: 'auto',
        }}
      >
        <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 700 }}>Cross-Platform Behavioral Matrix</h2>
        <table {...stylex.props(styles.matrixTable)}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--praxis-border-subtle)' }}>
              <th style={{ padding: '8px 10px' }}>Capability</th>
              <th style={{ padding: '8px 10px' }}>Desktop</th>
              <th style={{ padding: '8px 10px' }}>Mobile</th>
              <th style={{ padding: '8px 10px' }}>Web (Inherited)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Script Editor', 'Docked full editor + AI copilot', 'Abstracted drawer + 1/4 AI bar', 'Desktop on wide; AI bar on compact'],
              ['Fine Scrubbing', 'Shift + Drag (configurable modifier)', 'Multi-touch pointer capture', 'Both Shift & touch supported'],
              ['Reset Gesture', 'Double-click or Alt+Click (configurable)', 'Double-tap (<300ms)', 'Double-click / Double-tap / Alt+Click'],
              ['Overlays', 'Centered Dialog modal', 'BottomSheet with drag handle', 'Modal on wide; BottomSheet on narrow'],
              ['Foldable Posture', 'Multi-pane studio split', 'Dual-pane hinge split', 'Adapts to viewport hinge'],
            ].map((row) => (
              <tr key={row[0]} style={{ borderBottom: '1px solid var(--praxis-border-subtle)' }}>
                <td style={{ padding: '8px 10px', fontWeight: 600 }}>{row[0]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[1]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[2]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
