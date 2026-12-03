import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Box, Layers, Sliders, Play, Sparkles, Plus, Minus } from 'lucide-react';
import {
  AdaptiveCommandSurface,
  AnchorGrid,
  ChannelMixer,
  ColorPalette,
  ColorPicker,
  ColorSwatchPicker,
  ColorSwatchTrigger,
  CurveEditor,
  DEFAULT_CURVES_VALUE,
  DEFAULT_GRADIENT_VALUE,
  FileDrop,
  FontPicker,
  GradientPicker,
  InspectorPanel,
  PraxisAdaptiveDialog,
  PraxisButton,
  PraxisSegmented,
  PraxisSlider,
  PraxisSwitch,
  RangeInput,
  RotaryKnob,
  ScrubNumberField,
  VectorPad,
  mergeSx,
  usePraxisBehavior,
  type AnchorPoint,
  type CurveInterpolation,
  type CurvesValue,
  type GradientValue,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { DeviceFrame } from '../components/DeviceFrame.tsx';

type TemplateId = 'studio-3d' | 'generative-controls' | 'adaptive-shell';

const styles = stylex.create({
  page: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '22px 20px 64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  headerBar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '14px 18px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  studioGrid: {
    display: 'grid',
    gridTemplateColumns: '1.45fr 1fr',
    gap: '12px',
  },
  studioStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  viewport: {
    position: 'relative',
    minHeight: '240px',
    borderRadius: '8px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    display: 'grid',
    placeItems: 'center',
  },
  genGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '12px',
  },
  leaderRow: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '12px',
    color: praxisVars.textSecondary,
  },
});

export function TemplatesPage() {
  const { platform, colorMode, posture, touchCapable } = usePraxisBehavior();
  const [template, setTemplate] = useState<TemplateId>('studio-3d');

  // 3D Studio state
  const [selectedObj, setSelectedObj] = useState('Cube1');
  const [attrTab, setAttrTab] = useState('color');
  const [matColor, setMatColor] = useState('#0076FF');
  const [brightness, setBrightness] = useState(100);
  const [roughness, setRoughness] = useState(35);
  const [frame, setFrame] = useState(32);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);
  const [rotH, setRotH] = useState(24);
  const [subdiv, setSubdiv] = useState(1);

  // Generative Controls state
  const [vec, setVec] = useState<VectorValue>({ x: 0, y: 0 });
  const [gradient, setGradient] = useState<GradientValue>(DEFAULT_GRADIENT_VALUE);
  const [curves, setCurves] = useState<CurvesValue>(DEFAULT_CURVES_VALUE);
  const [curveInterp, setCurveInterp] = useState<CurveInterpolation>('smooth');
  const [paletteHex, setPaletteHex] = useState('#DF9D38');
  const [anchor, setAnchor] = useState<AnchorPoint>('center');
  const [opacity, setOpacity] = useState(75);
  const [threshold, setThreshold] = useState(70);
  const [inputRange, setInputRange] = useState<[number, number]>([25, 50]);
  const [bandPass, setBandPass] = useState<[number, number]>([20, 80]);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [knobGrain, setKnobGrain] = useState(62);
  const [waveProgress, setWaveProgress] = useState(48);
  const [orbScale, setOrbScale] = useState(1);
  const [sheetOpen, setSheetOpen] = useState(false);

  const isCompact = platform === 'mobile' && posture !== 'foldable';

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.headerBar)}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Live Behavioral Templates</h1>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Switch Desktop, Mobile, Web, Foldable, and Light/Dark in the top bar to see the same template morph.
          </div>
        </div>
        <PraxisSegmented
          value={template}
          onChange={setTemplate}
          options={[
            { value: 'studio-3d', label: '3D Creative Studio', icon: <Box size={13} /> },
            { value: 'generative-controls', label: 'Generative Controls', icon: <Sliders size={13} /> },
            { value: 'adaptive-shell', label: 'Adaptive Shell', icon: <Layers size={13} /> },
          ]}
        />
      </div>

      <DeviceFrame
        platform={platform}
        colorMode={colorMode}
        posture={posture}
        touchCapable={touchCapable}
        title={`Template · ${template}`}
      >
        {template === 'studio-3d' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div {...stylex.props(isCompact ? styles.studioStack : styles.studioGrid)}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div {...mergeSx(stylex.props(styles.viewport), 'praxis-grid-pattern')}>
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 10,
                      fontSize: 11,
                      fontFamily: 'var(--praxis-font-mono)',
                      padding: '2px 7px',
                      borderRadius: 5,
                      background: 'var(--praxis-surface-panel)',
                      border: '1px solid var(--praxis-border-subtle)',
                    }}
                  >
                    Perspective · {selectedObj}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      right: 10,
                      fontSize: 10.5,
                      fontFamily: 'var(--praxis-font-mono)',
                      color: 'var(--praxis-text-muted)',
                    }}
                  >
                    Grid: 100cm · Subdiv {subdiv}
                  </div>

                  {/* Interactive 3D-projected cube responding to ScrubNumberField & ColorSwatchPicker */}
                  <svg width="210" height="170" viewBox="-105 -85 210 170">
                    <line x1="-90" y1="35" x2="90" y2="-35" stroke="#ef4444" strokeOpacity="0.6" strokeWidth="1.2" />
                    <line x1="-90" y1="-30" x2="90" y2="30" stroke="#3b82f6" strokeOpacity="0.6" strokeWidth="1.2" />
                    <line x1="0" y1="-75" x2="0" y2="75" stroke="#22c55e" strokeOpacity="0.6" strokeWidth="1.2" />
                    <g transform={`translate(${posX * 1.4}, ${-posY * 1.4}) rotate(${(rotH - 24) * 0.6})`}>
                      <polygon
                        points="0,-38 38,-18 38,24 0,44 -38,24 -38,-18"
                        fill={matColor}
                        fillOpacity={Math.max(0.25, (brightness / 100) * (1 - roughness / 220))}
                        stroke="#f59e0b"
                        strokeWidth="2"
                      />
                      <polyline points="-38,-18 0,2 38,-18" fill="none" stroke="#ffffff" strokeOpacity="0.45" />
                      <line x1="0" y1="2" x2="0" y2="44" stroke="#ffffff" strokeOpacity="0.45" />
                    </g>
                  </svg>
                </div>

                {/* Timeline scrubber + Transform ScrubNumberFields */}
                <InspectorPanel title="Timeline & Transform" subtitle={`${frame}F / 90F`} pattern="none">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <PraxisSlider label="Timeline Frame" value={frame} defaultValue={32} min={0} max={90} formatValue={(v) => `${v}F`} onChange={setFrame} />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <ScrubNumberField axis="X" value={posX} defaultValue={0} unit="cm" onChange={setPosX} />
                      <ScrubNumberField axis="Y" value={posY} defaultValue={0} unit="cm" onChange={setPosY} />
                      <ScrubNumberField axis="H" value={rotH} defaultValue={24} unit="°" onChange={setRotH} />
                    </div>
                  </div>
                </InspectorPanel>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <InspectorPanel
                  title="Attributes"
                  subtitle="Mat.2"
                  onReset={() => {
                    setMatColor('#0076FF');
                    setBrightness(100);
                    setRoughness(35);
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {['Cube1', 'Cube2', 'Cube3'].map((obj) => (
                        <PraxisButton
                          key={obj}
                          label={obj}
                          variant={selectedObj === obj ? 'primary' : 'secondary'}
                          onClick={() => setSelectedObj(obj)}
                        />
                      ))}
                    </div>

                    <PraxisSegmented
                      value={attrTab}
                      onChange={setAttrTab}
                      options={[
                        { value: 'basic', label: 'Basic' },
                        { value: 'color', label: 'Color' },
                        { value: 'reflect', label: 'Reflect' },
                      ]}
                    />

                    {/* Material sphere preview over checkerboard — click swatch to summon Color Wheel */}
                    <div
                      className="praxis-checkerboard"
                      style={{
                        height: 82,
                        borderRadius: 'var(--praxis-radius-control)',
                        border: '1px solid var(--praxis-border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingInline: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 54,
                          height: 54,
                          borderRadius: '9999px',
                          background: `radial-gradient(circle at 32% 28%, #ffffffcc, ${matColor} 58%, #090d16 100%)`,
                          boxShadow: '0 8px 18px rgba(0,0,0,0.45)',
                        }}
                      />
                      <ColorSwatchTrigger
                        value={matColor}
                        ariaLabel="Summon Material Color Wheel"
                        onChange={(hex) => setMatColor(hex)}
                      />
                    </div>

                    <ColorSwatchPicker value={matColor} onChange={setMatColor} />

                    <div {...stylex.props(styles.leaderRow)}>
                      <span>Model</span>
                      <span className="praxis-leader-dots" />
                      <span style={{ fontFamily: 'var(--praxis-font-mono)' }}>Lambertian</span>
                    </div>
                    <PraxisSlider label="Brightness" value={brightness} defaultValue={100} onChange={setBrightness} />
                    <PraxisSlider label="Roughness" value={roughness} defaultValue={35} onChange={setRoughness} />
                  </div>
                </InspectorPanel>
              </div>
            </div>

            <AdaptiveCommandSurface
              onApplyCommand={(eff) => {
                if (typeof eff.roughness === 'number') setRoughness(eff.roughness);
                if (typeof eff.subdiv === 'number') setSubdiv(eff.subdiv);
                if (eff.accent) setMatColor(eff.accent);
              }}
            />
          </div>
        )}

        {template === 'generative-controls' && (
          <div {...stylex.props(styles.genGrid)}>
            {/* Gradient Picker (Toolcraft + Image 2) */}
            <InspectorPanel
              title="Gradient"
              pattern="noise"
              onReset={() => setGradient(DEFAULT_GRADIENT_VALUE)}
            >
              <GradientPicker value={gradient} onChange={setGradient} />
            </InspectorPanel>

            {/* Vector Pad + Anchor Grid (Toolcraft + Image 2) */}
            <InspectorPanel
              title="Vector & Anchor"
              onReset={() => {
                setVec({ x: 0, y: 0 });
                setAnchor('center');
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <VectorPad value={vec} onChange={setVec} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>Origin Anchor</span>
                  <AnchorGrid value={anchor} onChange={setAnchor} />
                </div>
              </div>
            </InspectorPanel>

            {/* Curves Editor with Smooth / Linear toggle (Toolcraft + Image 2) */}
            <InspectorPanel
              title="Curves"
              subtitle={curveInterp}
              pattern="noise"
              onReset={() => {
                setCurves(DEFAULT_CURVES_VALUE);
                setCurveInterp('smooth');
              }}
            >
              <CurveEditor
                value={curves}
                interpolation={curveInterp}
                onChange={setCurves}
                onInterpolationChange={setCurveInterp}
              />
            </InspectorPanel>

            {/* Studio Sliders Pack — all 5 Toolcraft variants */}
            <InspectorPanel
              title="Sliders"
              pattern="noise"
              onReset={() => {
                setOpacity(75);
                setThreshold(70);
                setInputRange([25, 50]);
                setBandPass([20, 80]);
                setLetterSpacing(0);
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PraxisSlider label="Opacity" value={opacity} defaultValue={75} onChange={setOpacity} />
                <PraxisSlider label="Threshold" variant="discrete" ticks={11} step={10} value={threshold} defaultValue={70} onChange={setThreshold} />
                <PraxisSlider label="Input range" value={inputRange} defaultValue={[25, 50]} onChange={setInputRange} />
                <PraxisSlider label="Band pass" variant="discrete" ticks={11} step={10} value={bandPass} defaultValue={[20, 80]} onChange={setBandPass} />
                <PraxisSlider
                  label="Letter spacing"
                  min={-50}
                  max={50}
                  baseValue={0}
                  bipolar
                  unit="px"
                  value={letterSpacing}
                  defaultValue={0}
                  formatValue={(v) => (v === 0 ? 'Normal' : `${Number(v) > 0 ? '+' : ''}${v}px`)}
                  onChange={setLetterSpacing}
                />
              </div>
            </InspectorPanel>

            {/* Color Palette + Full Color Picker (Toolcraft + Image 2) */}
            <InspectorPanel
              title="Color Palette"
              pattern="noise"
              onReset={() => setPaletteHex('#DF9D38')}
            >
              <ColorPalette value={paletteHex} onChange={setPaletteHex} />
            </InspectorPanel>

            <InspectorPanel
              title="Color Picker"
              pattern="noise"
              headerExtra={<ColorSwatchTrigger value={matColor} showLabel={false} onChange={(h) => setMatColor(h)} />}
              onReset={() => setMatColor('#0C8CE9')}
            >
              <ColorPicker value={matColor} defaultView="wheel" onChange={(hex) => setMatColor(hex)} />
            </InspectorPanel>

            {/* Tactile Mobile Card (Image 1) */}
            <InspectorPanel
              title="Orbital Tactile Pad"
              subtitle="Noise + Wave + Knob"
              pattern="noise"
              onReset={() => {
                setOrbScale(1);
                setWaveProgress(48);
                setKnobGrain(62);
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div
                  className="praxis-dot-matrix"
                  style={{
                    height: 150,
                    borderRadius: 14,
                    backgroundColor: 'var(--praxis-surface-inset)',
                    border: '1px solid var(--praxis-border-subtle)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: '26%',
                      top: '22%',
                      width: 24 * orbScale,
                      height: 24 * orbScale,
                      borderRadius: '9999px',
                      background: '#f9a8d4',
                      border: '3px solid #ffffff',
                      boxShadow: '0 3px 10px rgba(0,0,0,0.18)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      right: '20%',
                      top: '46%',
                      width: 42 * orbScale,
                      height: 42 * orbScale,
                      borderRadius: '9999px',
                      background: '#f472b6',
                      border: '4px solid #ffffff',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      gap: 10,
                    }}
                  >
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => setOrbScale((s) => Math.max(0.7, Number((s - 0.1).toFixed(1))))}
                      style={{ border: 'none', background: 'transparent', color: 'var(--praxis-text-secondary)', cursor: 'pointer' }}
                    >
                      <Minus size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setOrbScale((s) => Math.min(1.3, Number((s + 0.1).toFixed(1))))}
                      style={{ border: 'none', background: 'transparent', color: 'var(--praxis-text-secondary)', cursor: 'pointer' }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <ColorSwatchPicker value={matColor} onChange={setMatColor} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'center' }}>
                    <PraxisSlider
                      label="Harmonic Wave"
                      value={waveProgress}
                      defaultValue={48}
                      waveTrack
                      onChange={setWaveProgress}
                    />
                    <RotaryKnob label="Dial" value={knobGrain} defaultValue={62} size={56} onChange={setKnobGrain} />
                  </div>
                </div>
              </div>
            </InspectorPanel>

            {/* Channel Mixer & Range Input (Toolcraft Studio Controls) */}
            <InspectorPanel title="Channel Mixer" pattern="none">
              <ChannelMixer />
            </InspectorPanel>

            <InspectorPanel title="Typography & Range" pattern="none">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <RangeInput label="Output bounds" layout="compact" />
                <FontPicker />
              </div>
            </InspectorPanel>

            <InspectorPanel title="Texture Asset Drop" pattern="none">
              <FileDrop />
            </InspectorPanel>
          </div>
        )}

        {template === 'adaptive-shell' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <InspectorPanel title="Adaptive Workspace Shell" subtitle={`${platform} · ${posture}`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontSize: 13, color: 'var(--praxis-text-secondary)', lineHeight: 1.55 }}>
                  Demonstrates how Praxis re-architects dialogs, toggles, and command surfaces without changing
                  application code. Toggle <strong>Foldable</strong> or <strong>Mobile</strong> in the header and
                  open the adaptive surface below:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                  <PraxisSwitch label="Auto-Sync Material Nodes" checked={subdiv > 1} onChange={(c) => setSubdiv(c ? 2 : 1)} />
                  <PraxisButton
                    label="Launch Adaptive Inspector Sheet"
                    variant="primary"
                    icon={<Sparkles size={14} />}
                    shortcut={['mod', 'i']}
                    touchHint="Sheet"
                    onClick={() => setSheetOpen(true)}
                  />
                </div>
              </div>
            </InspectorPanel>

            <AdaptiveCommandSurface />

            <PraxisAdaptiveDialog
              isOpen={sheetOpen}
              onOpenChange={setSheetOpen}
              title="Adaptive Render Queue"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PraxisSlider label="Denoise Strength" value={threshold} defaultValue={70} onChange={setThreshold} />
                <PraxisButton label="Queue Frame 0–90" variant="primary" icon={<Play size={13} />} onClick={() => setSheetOpen(false)} />
              </div>
            </PraxisAdaptiveDialog>
          </div>
        )}
      </DeviceFrame>
    </div>
  );
}
