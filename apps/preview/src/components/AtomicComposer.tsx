import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  GripVertical,
  Layers,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  AnchorGrid,
  ColorPalette,
  ColorSwatchTrigger,
  InspectorPanel,
  PraxisButton,
  PraxisSegmented,
  PraxisSelect,
  PraxisSlider,
  PraxisSwitch,
  RangeInput,
  RotaryKnob,
  ScrubNumberField,
  VectorPad,
  type AnchorPoint,
  type AtomicLevel,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';

export type ComposerBlockType =
  | 'ScrubNumberField'
  | 'PraxisSlider'
  | 'RotaryKnob'
  | 'PraxisSwitch'
  | 'PraxisButton'
  | 'PraxisSelect'
  | 'PraxisSegmented'
  | 'AnchorGrid'
  | 'ColorSwatchTrigger'
  | 'RangeInput'
  | 'VectorPad'
  | 'ColorPalette'
  | 'PreviewGradient'
  | 'PreviewMaterialOrb'
  | 'PreviewTransformBox';

export type BindingChannel =
  | 'color'
  | 'accent'
  | 'opacity'
  | 'angle'
  | 'valueA'
  | 'valueB'
  | 'enabled'
  | 'mode'
  | 'vector'
  | 'anchor';

export interface ComposerBlockConfig {
  id: string;
  type: ComposerBlockType;
  label: string;
  bindingKey: BindingChannel;
  unit?: string;
  min?: number;
  max?: number;
}

export interface SavedCustomComposite {
  id: string;
  name: string;
  atomicLevel: Extract<AtomicLevel, 'molecule' | 'organism'>;
  wrapInPanel: boolean;
  blocks: ComposerBlockConfig[];
  createdAt: number;
}

interface PaletteItemMeta {
  type: ComposerBlockType;
  label: string;
  group: 'Atoms' | 'Molecules' | 'Live Previews';
  defaultBinding: BindingChannel;
  defaultUnit?: string;
  min?: number;
  max?: number;
}

const PALETTE_ITEMS: PaletteItemMeta[] = [
  { type: 'ScrubNumberField', label: 'ScrubNumberField', group: 'Atoms', defaultBinding: 'angle', defaultUnit: '°', min: 0, max: 360 },
  { type: 'PraxisSlider', label: 'Slider', group: 'Atoms', defaultBinding: 'opacity', defaultUnit: '%', min: 0, max: 100 },
  { type: 'RotaryKnob', label: 'RotaryKnob', group: 'Atoms', defaultBinding: 'opacity', defaultUnit: '%', min: 0, max: 100 },
  { type: 'PraxisSwitch', label: 'Switch', group: 'Atoms', defaultBinding: 'enabled' },
  { type: 'PraxisSelect', label: 'Select Dropdown', group: 'Atoms', defaultBinding: 'mode' },
  { type: 'PraxisButton', label: 'Button (Reset Action)', group: 'Atoms', defaultBinding: 'enabled' },
  { type: 'PraxisSegmented', label: 'Segmented Tabs', group: 'Atoms', defaultBinding: 'mode' },
  { type: 'AnchorGrid', label: 'AnchorGrid (3×3)', group: 'Atoms', defaultBinding: 'anchor' },

  { type: 'ColorSwatchTrigger', label: 'Color Wheel Swatch', group: 'Molecules', defaultBinding: 'color' },
  { type: 'ColorPalette', label: 'ColorPalette', group: 'Molecules', defaultBinding: 'accent' },
  { type: 'RangeInput', label: 'RangeInput (Pair)', group: 'Molecules', defaultBinding: 'valueA', defaultUnit: 'px', min: 0, max: 200 },
  { type: 'VectorPad', label: 'VectorPad (X/Y)', group: 'Molecules', defaultBinding: 'vector' },

  { type: 'PreviewGradient', label: 'Live Gradient Bar', group: 'Live Previews', defaultBinding: 'angle' },
  { type: 'PreviewMaterialOrb', label: 'Live Material Sphere', group: 'Live Previews', defaultBinding: 'color' },
  { type: 'PreviewTransformBox', label: 'Live Transform Box', group: 'Live Previews', defaultBinding: 'anchor' },
];

const CHANNEL_OPTIONS: Array<{ value: BindingChannel; label: string }> = [
  { value: 'color', label: 'color (Hex #1)' },
  { value: 'accent', label: 'accent (Hex #2)' },
  { value: 'opacity', label: 'opacity (0..100%)' },
  { value: 'angle', label: 'angle (0..360°)' },
  { value: 'valueA', label: 'valueA (num)' },
  { value: 'valueB', label: 'valueB (num)' },
  { value: 'enabled', label: 'enabled (bool)' },
  { value: 'mode', label: 'mode (linear|radial)' },
  { value: 'vector', label: 'vector ({x, y})' },
  { value: 'anchor', label: 'anchor (3×3)' },
];

interface SharedBusState {
  color: string;
  accent: string;
  opacity: number;
  angle: number;
  valueA: number;
  valueB: number;
  enabled: boolean;
  mode: 'linear' | 'radial' | 'conic';
  vector: VectorValue;
  anchor: AnchorPoint;
}

const INITIAL_BUS: SharedBusState = {
  color: '#0C8CE9',
  accent: '#E68484',
  opacity: 85,
  angle: 90,
  valueA: 28,
  valueB: 96,
  enabled: true,
  mode: 'linear',
  vector: { x: 0.2, y: -0.2 },
  anchor: 'center',
};

const RECIPE_GRADIENT: ComposerBlockConfig[] = [
  { id: 'r1', type: 'PreviewGradient', label: 'Gradient Output', bindingKey: 'angle' },
  { id: 'r2', type: 'PraxisSelect', label: 'Type', bindingKey: 'mode' },
  { id: 'r3', type: 'ScrubNumberField', label: 'Angle', bindingKey: 'angle', unit: '°', min: 0, max: 360 },
  { id: 'r4', type: 'ColorSwatchTrigger', label: 'Stop 1 Color', bindingKey: 'color' },
  { id: 'r5', type: 'ColorSwatchTrigger', label: 'Stop 2 Color', bindingKey: 'accent' },
  { id: 'r6', type: 'PraxisSlider', label: 'Blend Stop %', bindingKey: 'opacity', unit: '%', min: 0, max: 100 },
];

const RECIPE_SHADER: ComposerBlockConfig[] = [
  { id: 's1', type: 'PreviewMaterialOrb', label: 'Shader Sphere', bindingKey: 'color' },
  { id: 's2', type: 'PraxisSwitch', label: 'Specular Coat', bindingKey: 'enabled' },
  { id: 's3', type: 'ColorSwatchTrigger', label: 'Albedo Color', bindingKey: 'color' },
  { id: 's4', type: 'RotaryKnob', label: 'Glossiness', bindingKey: 'opacity', unit: '%', min: 0, max: 100 },
  { id: 's5', type: 'VectorPad', label: 'Light Direction', bindingKey: 'vector' },
];

const styles = stylex.create({
  shell: {
    display: 'grid',
    gridTemplateColumns: '230px minmax(0, 1fr) 260px',
    gap: '14px',
    alignItems: 'start',
  },
  colPanel: {
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  groupTitle: {
    fontSize: '10.5px',
    fontWeight: 700,
    fontFamily: praxisVars.fontMono,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: praxisVars.textMuted,
    marginTop: '4px',
  },
  paletteBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    padding: '6px 8px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    cursor: 'grab',
    textAlign: 'left',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  canvasDrop: {
    minHeight: '360px',
    padding: '16px',
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceStage,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  canvasDropOver: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
  },
  blockRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '10px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
  },
  blockRowActive: {
    borderColor: praxisVars.accentPrimary,
    boxShadow: '0 0 0 1px var(--praxis-accent-primary)',
  },
  blockChrome: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  miniBtn: {
    width: '22px',
    height: '22px',
    borderRadius: '4px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  textInput: {
    height: '28px',
    width: '100%',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
    paddingInline: '8px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  fieldLabel: {
    fontSize: '11px',
    color: praxisVars.textMuted,
    fontWeight: 500,
  },
});

function renderWiredBlock(
  block: ComposerBlockConfig,
  bus: SharedBusState,
  setBus: React.Dispatch<React.SetStateAction<SharedBusState>>,
) {
  const numVal =
    block.bindingKey === 'angle'
      ? bus.angle
      : block.bindingKey === 'valueA'
        ? bus.valueA
        : block.bindingKey === 'valueB'
          ? bus.valueB
          : bus.opacity;

  const setNumVal = (n: number) => {
    setBus((prev) => ({
      ...prev,
      [block.bindingKey === 'angle' || block.bindingKey === 'valueA' || block.bindingKey === 'valueB'
        ? block.bindingKey
        : 'opacity']: n,
    }));
  };

  switch (block.type) {
    case 'ScrubNumberField':
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>{block.label}</span>
          <ScrubNumberField
            axis={block.label.slice(0, 1).toUpperCase()}
            value={numVal}
            defaultValue={INITIAL_BUS[block.bindingKey === 'angle' || block.bindingKey === 'valueA' || block.bindingKey === 'valueB' ? block.bindingKey : 'opacity']}
            min={block.min ?? 0}
            max={block.max ?? 100}
            unit={block.unit ?? ''}
            onChange={setNumVal}
          />
        </div>
      );

    case 'PraxisSlider':
      return (
        <PraxisSlider
          label={block.label}
          value={numVal}
          defaultValue={85}
          min={block.min ?? 0}
          max={block.max ?? 100}
          unit={block.unit ?? '%'}
          onChange={setNumVal}
        />
      );

    case 'RotaryKnob':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <RotaryKnob
            label={block.label}
            value={numVal}
            defaultValue={85}
            min={block.min ?? 0}
            max={block.max ?? 100}
            unit={block.unit ?? '%'}
            onChange={setNumVal}
          />
        </div>
      );

    case 'PraxisSwitch':
      return (
        <PraxisSwitch
          label={block.label}
          checked={bus.enabled}
          onChange={(enabled) => setBus((p) => ({ ...p, enabled }))}
        />
      );

    case 'PraxisButton':
      return (
        <PraxisButton
          label={block.label}
          variant="secondary"
          onClick={() => setBus(INITIAL_BUS)}
        />
      );

    case 'PraxisSelect':
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>{block.label}</span>
          <PraxisSelect<'linear' | 'radial' | 'conic'>
            size="sm"
            value={bus.mode}
            onChange={(mode) => setBus((p) => ({ ...p, mode }))}
            options={[
              { value: 'linear', label: 'Linear' },
              { value: 'radial', label: 'Radial' },
              { value: 'conic', label: 'Conic' },
            ]}
          />
        </div>
      );

    case 'PraxisSegmented':
      return (
        <PraxisSegmented<'linear' | 'radial' | 'conic'>
          value={bus.mode}
          onChange={(mode) => setBus((p) => ({ ...p, mode }))}
          options={[
            { value: 'linear', label: 'Linear' },
            { value: 'radial', label: 'Radial' },
            { value: 'conic', label: 'Conic' },
          ]}
        />
      );

    case 'AnchorGrid':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AnchorGrid
            label={block.label}
            value={bus.anchor}
            onChange={(anchor) => setBus((p) => ({ ...p, anchor }))}
          />
        </div>
      );

    case 'ColorSwatchTrigger': {
      const hex = block.bindingKey === 'accent' ? bus.accent : bus.color;
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>{block.label}</span>
          <ColorSwatchTrigger
            value={hex}
            opacity={bus.opacity}
            onChange={(nextHex, nextOp) =>
              setBus((p) => ({
                ...p,
                [block.bindingKey === 'accent' ? 'accent' : 'color']: nextHex,
                opacity: nextOp ?? p.opacity,
              }))
            }
          />
        </div>
      );
    }

    case 'ColorPalette':
      return (
        <ColorPalette
          value={block.bindingKey === 'accent' ? bus.accent : bus.color}
          onChange={(hex) =>
            setBus((p) => ({
              ...p,
              [block.bindingKey === 'accent' ? 'accent' : 'color']: hex,
            }))
          }
        />
      );

    case 'RangeInput':
      return (
        <RangeInput
          label={block.label}
          value={[bus.valueA, bus.valueB]}
          min={0}
          max={200}
          unit={block.unit ?? 'px'}
          onChange={([valueA, valueB]) => setBus((p) => ({ ...p, valueA, valueB }))}
        />
      );

    case 'VectorPad':
      return (
        <VectorPad
          value={bus.vector}
          onChange={(vector) => setBus((p) => ({ ...p, vector }))}
        />
      );

    case 'PreviewGradient': {
      const bg =
        bus.mode === 'radial'
          ? `radial-gradient(circle, ${bus.color} 0%, ${bus.accent} ${bus.opacity}%)`
          : bus.mode === 'conic'
            ? `conic-gradient(from ${bus.angle}deg, ${bus.color}, ${bus.accent}, ${bus.color})`
            : `linear-gradient(${bus.angle}deg, ${bus.color} 0%, ${bus.accent} ${bus.opacity}%)`;
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div
            className="praxis-checkerboard"
            style={{
              height: 44,
              borderRadius: 'var(--praxis-radius-control)',
              border: '1px solid var(--praxis-border-strong)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', inset: 0, background: bg }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
            <span>{bus.mode} · {bus.angle}°</span>
            <span>{bus.color} → {bus.accent}</span>
          </div>
        </div>
      );
    }

    case 'PreviewMaterialOrb': {
      const lx = Math.round(35 + bus.vector.x * 28);
      const ly = Math.round(30 - bus.vector.y * 28);
      return (
        <div
          className="praxis-checkerboard"
          style={{
            height: 92,
            borderRadius: 'var(--praxis-radius-control)',
            border: '1px solid var(--praxis-border-subtle)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: '9999px',
              opacity: bus.opacity / 100,
              background: bus.enabled
                ? `radial-gradient(circle at ${lx}% ${ly}%, #ffffffdd, ${bus.color} 58%, #090d16 100%)`
                : `radial-gradient(circle at ${lx}% ${ly}%, ${bus.color}, #11141c 100%)`,
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            }}
          />
        </div>
      );
    }

    case 'PreviewTransformBox':
      return (
        <div
          style={{
            height: 76,
            borderRadius: 'var(--praxis-radius-control)',
            border: '1px solid var(--praxis-border-subtle)',
            background: 'var(--praxis-surface-inset)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            style={{
              width: 48,
              height: 36,
              borderRadius: 6,
              background: bus.color,
              transform: `rotate(${bus.angle * 0.25}deg)`,
              transformOrigin: bus.anchor.replace('-', ' '),
              opacity: bus.opacity / 100,
              transition: 'transform 120ms',
            }}
          />
        </div>
      );
  }
}

/**
 * Renders a previously saved user-created Molecule or Organism inside ComponentsPage.
 */
export function SavedCompositeStage({ composite }: { composite: SavedCustomComposite }) {
  const [bus, setBus] = useState<SharedBusState>(INITIAL_BUS);

  const inner = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {composite.blocks.map((block) => (
        <div key={block.id}>{renderWiredBlock(block, bus, setBus)}</div>
      ))}
    </div>
  );

  if (composite.wrapInPanel) {
    return (
      <InspectorPanel
        title={composite.name}
        subtitle={`Custom ${composite.atomicLevel}`}
        onReset={() => setBus(INITIAL_BUS)}
      >
        {inner}
      </InspectorPanel>
    );
  }

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 'var(--praxis-radius-panel)',
        background: 'var(--praxis-surface-panel)',
        border: '1px solid var(--praxis-border-subtle)',
      }}
    >
      {inner}
    </div>
  );
}

export interface AtomicComposerProps {
  onSaveComposite: (composite: SavedCustomComposite) => void;
}

/**
 * Interactive Drag-and-Drop Atomic Composer:
 * Build functional Molecules & Organisms from lower-level Atoms wired to shared reactive channels.
 */
export function AtomicComposer({ onSaveComposite }: AtomicComposerProps) {
  const [blocks, setBlocks] = useState<ComposerBlockConfig[]>(RECIPE_GRADIENT);
  const [selectedBlockId, setSelectedBlockId] = useState<string>('r3');
  const [bus, setBus] = useState<SharedBusState>(INITIAL_BUS);
  const [dragOverCanvas, setDragOverCanvas] = useState(false);

  const [componentName, setComponentName] = useState('CustomGradientStudio');
  const [targetLevel, setTargetLevel] = useState<'molecule' | 'organism'>('organism');
  const [wrapInPanel, setWrapInPanel] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId) ?? blocks[0];

  const addBlockFromMeta = (meta: PaletteItemMeta) => {
    const id = `blk-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const next: ComposerBlockConfig = {
      id,
      type: meta.type,
      label: meta.label,
      bindingKey: meta.defaultBinding,
      unit: meta.defaultUnit,
      min: meta.min,
      max: meta.max,
    };
    setBlocks((prev) => [...prev, next]);
    setSelectedBlockId(id);
  };

  const moveBlock = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= blocks.length) return;
    const copy = [...blocks];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    setBlocks(copy);
  };

  const handleSave = () => {
    const cleanName = componentName.trim().replace(/\s+/g, '') || 'CustomComposite';
    const record: SavedCustomComposite = {
      id: `custom-${cleanName.toLowerCase()}-${Date.now()}`,
      name: cleanName,
      atomicLevel: targetLevel,
      wrapInPanel,
      blocks,
      createdAt: Date.now(),
    };
    onSaveComposite(record);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const jsxSnippet = `<${wrapInPanel ? 'InspectorPanel title="' + componentName + '"' : 'div'}>\n${blocks
    .map((b) => `  <${b.type} label="${b.label}" /* bound -> ${b.bindingKey} */ />`)
    .join('\n')}\n</${wrapInPanel ? 'InspectorPanel' : 'div'}>`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top toolbar: starter recipes & save to Atomic catalog */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '12px 14px',
          borderRadius: 'var(--praxis-radius-panel)',
          background: 'var(--praxis-surface-panel)',
          border: '1px solid var(--praxis-border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Sparkles size={14} color="var(--praxis-accent-primary)" />
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>Atomic Composer</span>
          <PraxisButton
            label="Gradient Studio Recipe"
            variant="secondary"
            onClick={() => {
              setBlocks(RECIPE_GRADIENT);
              setSelectedBlockId('r3');
              setComponentName('CustomGradientStudio');
              setTargetLevel('organism');
            }}
          />
          <PraxisButton
            label="3D Material Recipe"
            variant="secondary"
            onClick={() => {
              setBlocks(RECIPE_SHADER);
              setSelectedBlockId('s4');
              setComponentName('MaterialShaderPanel');
              setTargetLevel('organism');
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <PraxisButton
            label={copiedCode ? 'JSX Copied' : 'Copy JSX'}
            variant="ghost"
            icon={copiedCode ? <Check size={13} /> : <Copy size={13} />}
            onClick={() => {
              navigator.clipboard?.writeText(jsxSnippet);
              setCopiedCode(true);
              setTimeout(() => setCopiedCode(false), 1200);
            }}
          />
          <PraxisButton
            label={savedNotice ? `Saved to ${targetLevel}s!` : 'Save to Catalog'}
            variant="primary"
            icon={savedNotice ? <Check size={13} /> : <Save size={13} />}
            onClick={handleSave}
          />
        </div>
      </div>

      <div {...stylex.props(styles.shell)}>
        {/* Left Palette: Drag or click + to add */}
        <div {...stylex.props(styles.colPanel)}>
          <div style={{ fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={13} />
            <span>Building Blocks</span>
          </div>

          {(['Atoms', 'Molecules', 'Live Previews'] as const).map((grp) => (
            <React.Fragment key={grp}>
              <div {...stylex.props(styles.groupTitle)}>{grp}</div>
              {PALETTE_ITEMS.filter((p) => p.group === grp).map((item) => (
                <div
                  key={item.type}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('application/praxis-block', item.type);
                  }}
                  onClick={() => addBlockFromMeta(item)}
                  {...stylex.props(styles.paletteBtn)}
                  title="Drag onto canvas or click to add"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <GripVertical size={12} color="var(--praxis-text-muted)" />
                    <span>{item.label}</span>
                  </span>
                  <Plus size={12} color="var(--praxis-accent-primary)" />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Center Drop Canvas (Live Interactive Wired Stage) */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverCanvas(true);
          }}
          onDragLeave={() => setDragOverCanvas(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverCanvas(false);
            const blockType = e.dataTransfer.getData('application/praxis-block') as ComposerBlockType;
            const meta = PALETTE_ITEMS.find((p) => p.type === blockType);
            if (meta) addBlockFromMeta(meta);
          }}
          {...stylex.props(styles.canvasDrop, dragOverCanvas && styles.canvasDropOver)}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
            <span>LIVE WIRED CANVAS ({blocks.length} blocks)</span>
            <span>Drag blocks here · Click a block to edit wiring</span>
          </div>

          <div
            style={{
              padding: wrapInPanel ? 0 : 12,
              borderRadius: 'var(--praxis-radius-panel)',
              background: wrapInPanel ? 'transparent' : 'var(--praxis-surface-panel)',
              border: wrapInPanel ? 'none' : '1px solid var(--praxis-border-subtle)',
            }}
          >
            {wrapInPanel ? (
              <InspectorPanel
                title={componentName || 'CustomComposite'}
                subtitle={`Custom ${targetLevel}`}
                onReset={() => setBus(INITIAL_BUS)}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {blocks.map((block, idx) => (
                    <div
                      key={block.id}
                      onClick={() => setSelectedBlockId(block.id)}
                      {...stylex.props(styles.blockRow, selectedBlock?.id === block.id && styles.blockRowActive)}
                    >
                      <div {...stylex.props(styles.blockChrome)}>
                        <span>
                          {block.type} → <strong>{block.bindingKey}</strong>
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                          <button
                            type="button"
                            aria-label="Move up"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(idx, -1);
                            }}
                            {...stylex.props(styles.miniBtn)}
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            aria-label="Move down"
                            onClick={(e) => {
                              e.stopPropagation();
                              moveBlock(idx, 1);
                            }}
                            {...stylex.props(styles.miniBtn)}
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            type="button"
                            aria-label="Remove block"
                            onClick={(e) => {
                              e.stopPropagation();
                              setBlocks((prev) => prev.filter((b) => b.id !== block.id));
                            }}
                            {...stylex.props(styles.miniBtn)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </span>
                      </div>
                      {renderWiredBlock(block, bus, setBus)}
                    </div>
                  ))}
                </div>
              </InspectorPanel>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {blocks.map((block, idx) => (
                  <div
                    key={block.id}
                    onClick={() => setSelectedBlockId(block.id)}
                    {...stylex.props(styles.blockRow, selectedBlock?.id === block.id && styles.blockRowActive)}
                  >
                    <div {...stylex.props(styles.blockChrome)}>
                      <span>
                        {block.type} → <strong>{block.bindingKey}</strong>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                        <button
                          type="button"
                          aria-label="Move up"
                          onClick={(e) => {
                            e.stopPropagation();
                            moveBlock(idx, -1);
                          }}
                          {...stylex.props(styles.miniBtn)}
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label="Move down"
                          onClick={(e) => {
                            e.stopPropagation();
                            moveBlock(idx, 1);
                          }}
                          {...stylex.props(styles.miniBtn)}
                        >
                          <ArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label="Remove block"
                          onClick={(e) => {
                            e.stopPropagation();
                            setBlocks((prev) => prev.filter((b) => b.id !== block.id));
                          }}
                          {...stylex.props(styles.miniBtn)}
                        >
                          <Trash2 size={12} />
                        </button>
                      </span>
                    </div>
                    {renderWiredBlock(block, bus, setBus)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Inspector: Wiring + Export Target */}
        <div {...stylex.props(styles.colPanel)}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Composite Settings</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span {...stylex.props(styles.fieldLabel)}>Component Name</span>
            <input
              type="text"
              aria-label="Composite component name"
              value={componentName}
              onChange={(e) => setComponentName(e.target.value)}
              {...stylex.props(styles.textInput)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span {...stylex.props(styles.fieldLabel)}>Target Atomic Tier</span>
            <PraxisSelect<'molecule' | 'organism'>
              size="sm"
              fullWidth
              value={targetLevel}
              onChange={setTargetLevel}
              options={[
                { value: 'molecule', label: 'Molecule' },
                { value: 'organism', label: 'Organism' },
              ]}
            />
          </div>

          <PraxisSwitch label="Wrap in InspectorPanel" checked={wrapInPanel} onChange={setWrapInPanel} />

          <div style={{ height: 1, background: 'var(--praxis-border-subtle)', marginBlock: 2 }} />

          {selectedBlock ? (
            <>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Block Wiring: {selectedBlock.type}</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span {...stylex.props(styles.fieldLabel)}>Block Label</span>
                <input
                  type="text"
                  aria-label="Selected block label"
                  value={selectedBlock.label}
                  onChange={(e) =>
                    setBlocks((prev) =>
                      prev.map((b) => (b.id === selectedBlock.id ? { ...b, label: e.target.value } : b)),
                    )
                  }
                  {...stylex.props(styles.textInput)}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span {...stylex.props(styles.fieldLabel)}>Bind to Reactive Channel</span>
                <PraxisSelect<BindingChannel>
                  size="sm"
                  fullWidth
                  monospace
                  value={selectedBlock.bindingKey}
                  onChange={(nextKey) =>
                    setBlocks((prev) =>
                      prev.map((b) => (b.id === selectedBlock.id ? { ...b, bindingKey: nextKey } : b)),
                    )
                  }
                  options={CHANNEL_OPTIONS}
                />
              </div>

              {(selectedBlock.type === 'ScrubNumberField' ||
                selectedBlock.type === 'PraxisSlider' ||
                selectedBlock.type === 'RotaryKnob') && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <ScrubNumberField
                    size="sm"
                    fullWidth
                    axis="Min"
                    value={selectedBlock.min ?? 0}
                    defaultValue={0}
                    min={-999}
                    max={999}
                    onChange={(min) =>
                      setBlocks((prev) =>
                        prev.map((b) => (b.id === selectedBlock.id ? { ...b, min } : b)),
                      )
                    }
                  />
                  <ScrubNumberField
                    size="sm"
                    fullWidth
                    axis="Max"
                    value={selectedBlock.max ?? 100}
                    defaultValue={100}
                    min={-999}
                    max={999}
                    onChange={(max) =>
                      setBlocks((prev) =>
                        prev.map((b) => (b.id === selectedBlock.id ? { ...b, max } : b)),
                      )
                    }
                  />
                </div>
              )}
            </>
          ) : (
            <span style={{ fontSize: 12, color: 'var(--praxis-text-muted)' }}>
              Add or click a block on the canvas to configure its reactive wiring.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
