import React, { useEffect, useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  Atom,
  Blocks,
  Boxes,
  Check,
  Columns3,
  Copy,
  ExternalLink,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  PanelTop,
  Search,
  Trash2,
  Wand2,
} from 'lucide-react';
import * as AstryxCore from '@praxis/core';
import {
  AdaptiveCommandSurface,
  AnchorGrid,
  ChannelMixer,
  ColorHarmonyPad,
  ColorPalette,
  ColorPicker,
  ColorSwatchPicker,
  ColorSwatchTrigger,
  CurveEditor,
  FileDrop,
  FontPicker,
  GradientPicker,
  InspectorPanel,
  PRAXIS_COMPONENT_REGISTRY,
  PraxisAdaptiveDialog,
  PraxisButton,
  PraxisKbd,
  PraxisSegmented,
  PraxisSelect,
  PraxisSlider,
  PraxisSurface,
  PraxisSwitch,
  RangeInput,
  RotaryKnob,
  ScrubNumberField,
  VectorPad,
  getAtomicStats,
  getComponentStats,
  usePraxisBehavior,
  type AnchorPoint,
  type AtomicLevel,
  type ColorPickerView,
  type CurveInterpolation,
  type GradientType,
  type PraxisComponentRecord,
  type PraxisReadinessStatus,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import {
  AtomicComposer,
  SavedCompositeStage,
  type SavedCustomComposite,
} from '../components/AtomicComposer.tsx';
import {
  AtomInteractivePreview,
  AtomReviewMatrix,
  BATCH_1_ATOM_NAMES,
  BATCH_2_ATOM_NAMES,
  BATCH_3_ATOM_NAMES,
} from '../components/AtomReviewMatrix.tsx';
import { DeviceFrame } from '../components/DeviceFrame.tsx';
import { ErrorBoundary } from '../components/ErrorBoundary.tsx';
import { RelationshipGraph } from '../components/RelationshipGraph.tsx';
import type { PreviewRoute } from '../components/TopBar.tsx';

const styles = stylex.create({
  page: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '20px 20px 64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  progressCard: {
    padding: '14px 16px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '280px minmax(0, 1fr)',
    gap: '20px',
    alignItems: 'start',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    maxHeight: 'calc(100vh - 140px)',
    position: 'sticky',
    top: '72px',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    paddingInline: '10px',
    height: '32px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontSize: '12.5px',
  },
  filterRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
  },
  filterPill: {
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  filterPillActive: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  listScroll: {
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    paddingRight: '4px',
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '9px',
    paddingBlock: '6px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    textAlign: 'left',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  listItemActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
  dotReady: {
    width: '7px',
    height: '7px',
    borderRadius: '9999px',
    backgroundColor: '#22c55e',
    flexShrink: 0,
  },
  dotNew: {
    width: '7px',
    height: '7px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
    flexShrink: 0,
  },
  dotBase: {
    width: '7px',
    height: '7px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.borderStrong,
    flexShrink: 0,
  },
  statusBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 700,
    paddingInline: '7px',
    paddingBlock: '2px',
    borderRadius: praxisVars.radiusPill,
  },
  workbench: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  libraryHeader: {
    textAlign: 'center',
    paddingBlock: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  libraryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
    gap: '14px',
  },
  libraryTile: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    textAlign: 'left',
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
    cursor: 'pointer',
  },
  libraryPreview: {
    height: '132px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'grid',
    placeItems: 'center',
    padding: '14px',
    overflow: 'hidden',
    transitionProperty: 'border-color, transform',
    transitionDuration: '140ms',
    ':hover': {
      borderColor: praxisVars.accentPrimary,
    },
  },
  toolcraftStage: {
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceStage,
    overflow: 'hidden',
  },
  variantTabBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '14px',
    paddingInline: '16px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    overflowX: 'auto',
  },
  variantTabsLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  variantTab: {
    position: 'relative',
    paddingBlock: '10px',
    borderWidth: 0,
    borderBottomWidth: '2px',
    borderBottomStyle: 'solid',
    borderBottomColor: 'transparent',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    fontWeight: 500,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  variantTabActive: {
    color: praxisVars.textPrimary,
    borderBottomColor: praxisVars.accentPrimary,
  },
  shellToggle: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    marginBlock: '6px',
  },
  shellToggleActive: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  behaviorGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '10px',
  },
  behaviorBox: {
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '12.5px',
    lineHeight: 1.5,
  },
  codeBox: {
    padding: '12px 14px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  atomicStrip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
    padding: '6px 8px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  atomicTabs: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flexWrap: 'wrap',
  },
  atomicTab: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    height: '32px',
    paddingInline: '12px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    fontWeight: 600,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  atomicTabActive: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.borderStrong,
    color: praxisVars.textPrimary,
  },
  atomicTabCompose: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  atomicCount: {
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '6px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textMuted,
  },
  progressionCard: {
    padding: '12px 14px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap',
  },
  tierChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    cursor: 'pointer',
    ':hover': {
      borderColor: praxisVars.accentPrimary,
      color: praxisVars.textPrimary,
    },
  },
});

const CUSTOM_COMPOSITES_KEY = 'praxis-custom-composites-v1';

interface CatalogListEntry {
  key: string;
  record: PraxisComponentRecord;
  customComposite?: SavedCustomComposite;
}

function loadCustomComposites(): SavedCustomComposite[] {
  try {
    const raw = localStorage.getItem(CUSTOM_COMPOSITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedCustomComposite[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function buildCompositeSnippet(comp: SavedCustomComposite): string {
  const inner = comp.blocks
    .map((b) => `  <${b.type} label="${b.label}" /* channel: ${b.bindingKey} */ />`)
    .join('\n');
  if (comp.wrapInPanel) {
    return `<InspectorPanel title="${comp.name}" subtitle="Custom ${comp.atomicLevel}">\n${inner}\n</InspectorPanel>`;
  }
  return `<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>\n${inner}\n</div>`;
}

function StatusPill({ status }: { status: PraxisReadinessStatus }) {
  const styleMap: Record<PraxisReadinessStatus, React.CSSProperties> = {
    ready: { background: 'rgba(34, 197, 94, 0.16)', color: '#22c55e' },
    new: { background: 'var(--praxis-accent-soft)', color: 'var(--praxis-accent-primary)' },
    base: { background: 'var(--praxis-surface-inset)', color: 'var(--praxis-text-muted)' },
  };
  const labelMap: Record<PraxisReadinessStatus, string> = {
    ready: 'Praxis Ready',
    new: 'NEW',
    base: 'Astryx Base',
  };
  return (
    <span {...stylex.props(styles.statusBadge)} style={styleMap[status]}>
      {labelMap[status]}
    </span>
  );
}

const COMPONENT_VARIANTS: Record<string, string[]> = {
  Slider: ['Default', 'Discrete', 'Input range', 'Band pass', 'Bipolar', 'Wave'],
  Spinner: ['Ring', 'Path Trace'],
  ColorPicker: ['Color Wheel', 'SV Square'],
  CurveEditor: ['RGB Smooth', 'RGB Linear', 'Single'],
  GradientPicker: ['Linear', 'Radial', 'Conic'],
  RangeInput: ['Compact', 'Full width'],
  Button: ['All Variants', 'With Shortcuts'],
  TextInput: ['Default', 'Invalid'],
};

const PANEL_CONTROLLABLE = new Set([
  'Slider',
  'CurveEditor',
  'GradientPicker',
  'ColorPicker',
  'ColorPalette',
  'ColorSwatchPicker',
  'AnchorGrid',
  'VectorPad',
  'ChannelMixer',
  'RangeInput',
  'FontPicker',
  'FileDrop',
  'ColorHarmonyPad',
  'ScrubNumberField',
  'NumberInput',
  'TextInput',
  'TextArea',
  'CheckboxListItem',
  'RadioListItem',
  'SelectorOption',
  'RotaryKnob',
]);

function ComponentLiveDemo({
  record,
  variantTab,
  wrapInPanel,
  onNavigate,
}: {
  record: PraxisComponentRecord;
  variantTab: string;
  wrapInPanel: boolean;
  onNavigate?: (route: PreviewRoute) => void;
}) {
  const [sliderVal, setSliderVal] = useState(75);
  const [thresholdVal, setThresholdVal] = useState(70);
  const [rangeVal, setRangeVal] = useState<[number, number]>([25, 50]);
  const [bandPassVal, setBandPassVal] = useState<[number, number]>([20, 80]);
  const [bipolarVal, setBipolarVal] = useState(0);
  const [knobVal, setKnobVal] = useState(55);
  const [vecVal, setVecVal] = useState<VectorValue>({ x: 0.2, y: -0.25 });
  const [numVal, setNumVal] = useState(12);
  const [numYVal, setNumYVal] = useState(0);
  const [rotVal, setRotVal] = useState(45);
  const [colorVal, setColorVal] = useState('#0C8CE9');
  const [colorOpacity, setColorOpacity] = useState(100);
  const [paletteVal, setPaletteVal] = useState('#DF9D38');
  const [anchorVal, setAnchorVal] = useState<AnchorPoint>('center');
  const [rangePair, setRangePair] = useState<[number, number]>([24, 180]);
  const [switchVal, setSwitchVal] = useState(true);
  const [segVal, setSegVal] = useState('color');
  const [selectVal, setSelectVal] = useState('linear');
  const [dialogOpen, setDialogOpen] = useState(false);

  const maybeWrap = (node: React.ReactNode, width = 320, onReset?: () => void) => {
    if (!wrapInPanel) {
      if (PANEL_CONTROLLABLE.has(record.name)) {
        return (
          <PraxisSurface style={{ maxWidth: width, width: '100%', marginInline: 'auto' }}>
            {node}
          </PraxisSurface>
        );
      }
      return (
        <div
          style={{
            maxWidth: width,
            width: '100%',
            marginInline: 'auto',
          }}
        >
          {node}
        </div>
      );
    }
    return (
      <div style={{ maxWidth: width, marginInline: 'auto' }}>
        <InspectorPanel title={record.name} onReset={onReset}>
          {node}
        </InspectorPanel>
      </div>
    );
  };

  switch (record.name) {
    case 'Button':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
          <PraxisButton
            label="Primary"
            variant="primary"
            shortcut={variantTab === 'With Shortcuts' ? ['mod', 'enter'] : undefined}
            touchHint="Tap"
          />
          <PraxisButton
            label="Secondary"
            variant="secondary"
            shortcut={variantTab === 'With Shortcuts' ? ['mod', 'd'] : undefined}
          />
          <PraxisButton label="Ghost" variant="ghost" />
        </div>
      );

    case 'Slider':
      return maybeWrap(
        variantTab === 'Discrete' ? (
          <PraxisSlider
            label="Threshold"
            variant="discrete"
            ticks={11}
            step={10}
            value={thresholdVal}
            defaultValue={70}
            onChange={setThresholdVal}
          />
        ) : variantTab === 'Input range' ? (
          <PraxisSlider
            label="Input range"
            value={rangeVal}
            defaultValue={[25, 50]}
            onChange={setRangeVal}
          />
        ) : variantTab === 'Band pass' ? (
          <PraxisSlider
            label="Band pass"
            variant="discrete"
            ticks={11}
            step={10}
            value={bandPassVal}
            defaultValue={[20, 80]}
            onChange={setBandPassVal}
          />
        ) : variantTab === 'Bipolar' ? (
          <PraxisSlider
            label="Letter spacing"
            min={-50}
            max={50}
            baseValue={0}
            bipolar
            unit="px"
            value={bipolarVal}
            defaultValue={0}
            formatValue={(v) => (v === 0 ? 'Normal' : `${Number(v) > 0 ? '+' : ''}${v}px`)}
            onChange={setBipolarVal}
          />
        ) : variantTab === 'Wave' ? (
          <PraxisSlider
            label="Harmonic Wave"
            value={sliderVal}
            defaultValue={75}
            waveTrack
            onChange={setSliderVal}
          />
        ) : (
          <PraxisSlider label="Opacity" value={sliderVal} defaultValue={75} onChange={setSliderVal} />
        ),
        320,
        () => {
          setSliderVal(75);
          setThresholdVal(70);
          setRangeVal([25, 50]);
          setBandPassVal([20, 80]);
          setBipolarVal(0);
        },
      );

    case 'CurveEditor': {
      const interp: CurveInterpolation = variantTab === 'RGB Linear' ? 'linear' : 'smooth';
      const cVar = variantTab === 'Single' ? 'single' : 'rgb';
      return maybeWrap(<CurveEditor interpolation={interp} variant={cVar} />, 320);
    }

    case 'GradientPicker': {
      const gType: GradientType =
        variantTab === 'Radial' ? 'radial' : variantTab === 'Conic' ? 'conic' : 'linear';
      return maybeWrap(
        <GradientPicker
          value={{
            type: gType,
            angle: 90,
            stops: [
              { color: '#FFFFFF', position: 0, opacity: 0 },
              { color: '#E68484', position: 32, opacity: 100 },
              { color: '#111111', position: 52, opacity: 100 },
              { color: '#111111', position: 100, opacity: 100 },
            ],
          }}
        />,
        350,
      );
    }

    case 'ColorPicker': {
      const view: ColorPickerView = variantTab === 'SV Square' ? 'square' : 'wheel';
      return maybeWrap(
        <ColorPicker
          value={colorVal}
          opacity={colorOpacity}
          defaultView={view}
          onChange={(hex, op) => {
            setColorVal(hex);
            if (typeof op === 'number') setColorOpacity(op);
          }}
        />,
        304,
        () => {
          setColorVal('#0C8CE9');
          setColorOpacity(100);
        },
      );
    }

    case 'ColorPalette':
      return maybeWrap(
        <ColorPalette value={paletteVal} onChange={setPaletteVal} />,
        310,
        () => setPaletteVal('#DF9D38'),
      );

    case 'ColorSwatchPicker':
      return maybeWrap(
        <ColorSwatchPicker value={colorVal} onChange={setColorVal} />,
        320,
        () => setColorVal('#0C8CE9'),
      );

    case 'AnchorGrid':
      return maybeWrap(
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AnchorGrid value={anchorVal} onChange={setAnchorVal} />
        </div>,
        280,
        () => setAnchorVal('center'),
      );

    case 'ChannelMixer':
      return maybeWrap(<ChannelMixer />, 320);

    case 'RangeInput':
      return maybeWrap(
        <RangeInput
          label="Viewport bounds"
          layout={variantTab === 'Full width' ? 'full' : 'compact'}
          value={rangePair}
          defaultValue={[24, 180]}
          min={0}
          max={512}
          unit="px"
          onChange={setRangePair}
        />,
        340,
        () => setRangePair([24, 180]),
      );

    case 'FontPicker':
      return maybeWrap(<FontPicker />, 330);

    case 'FileDrop':
      return maybeWrap(<FileDrop />, 330);

    case 'ColorHarmonyPad':
      return maybeWrap(<ColorHarmonyPad />, 320);

    case 'Select':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <PraxisSelect
            ariaLabel="Blend mode"
            value={selectVal}
            onChange={setSelectVal}
            options={[
              { value: 'linear', label: 'LinearDodge' },
              { value: 'screen', label: 'Screen' },
              { value: 'overlay', label: 'Overlay' },
              { value: 'multiply', label: 'Multiply' },
            ]}
          />
        </div>
      );

    case 'RotaryKnob':
      return maybeWrap(
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          <RotaryKnob label="Grain" value={knobVal} defaultValue={55} onChange={setKnobVal} />
          <RotaryKnob label="Intensity" value={sliderVal} defaultValue={75} onChange={setSliderVal} />
        </div>,
        280,
        () => {
          setKnobVal(55);
          setSliderVal(75);
        },
      );

    case 'VectorPad':
      return maybeWrap(
        <VectorPad value={vecVal} onChange={setVecVal} />,
        260,
        () => setVecVal({ x: 0, y: 0 }),
      );

    case 'ScrubNumberField':
    case 'NumberInput':
      return maybeWrap(
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            <ScrubNumberField axis="X" value={numVal} defaultValue={12} unit="cm" onChange={setNumVal} />
            <ScrubNumberField axis="Y" value={numYVal} defaultValue={0} unit="cm" onChange={setNumYVal} />
            <ScrubNumberField axis="H" value={rotVal} defaultValue={45} unit="°" onChange={setRotVal} />
          </div>
          <div style={{ fontSize: 11, color: 'var(--praxis-text-muted)', textAlign: 'center' }}>
            Drag body left/right (2×-click resets) · Drag unit cap up/down (no reset) · 1×-click body to type
          </div>
        </div>,
        340,
        () => {
          setNumVal(12);
          setNumYVal(0);
          setRotVal(45);
        },
      );

    case 'Switch':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PraxisSwitch label="Subdivision Surface" checked={switchVal} onChange={setSwitchVal} />
        </div>
      );

    case 'SegmentedControl':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PraxisSegmented
            value={segVal}
            onChange={setSegVal}
            options={[
              { value: 'basic', label: 'Basic' },
              { value: 'color', label: 'Color' },
              { value: 'reflect', label: 'Reflectence' },
            ]}
          />
        </div>
      );

    case 'Kbd':
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <PraxisKbd keys="mod+k" touchFallback="Double-tap" hideOnMobile={false} />
          <PraxisKbd keys="shift" touchFallback="Touch hold" hideOnMobile={false} />
        </div>
      );

    case 'Dialog':
    case 'BottomSheet':
      return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <PraxisButton
            label="Open Adaptive Dialog / BottomSheet"
            variant="primary"
            onClick={() => setDialogOpen(true)}
          />
          <ColorSwatchTrigger value={colorVal} onChange={(h) => setColorVal(h)} />
          <PraxisAdaptiveDialog
            isOpen={dialogOpen}
            onOpenChange={setDialogOpen}
            title="Adaptive Export Settings"
          >
            <p style={{ margin: '0 0 12px' }}>
              Renders as a floating window on Desktop/Web and morphs into a thumb-reachable BottomSheet on Mobile.
            </p>
            <PraxisButton label="Done" variant="primary" onClick={() => setDialogOpen(false)} />
          </PraxisAdaptiveDialog>
        </div>
      );

    case 'InspectorPanel':
    case 'Card':
      return (
        <div style={{ maxWidth: 320, marginInline: 'auto' }}>
          <InspectorPanel title="Shader Inspector" subtitle="Mat.2" onReset={() => setSliderVal(75)}>
            <PraxisSlider label="Brightness" value={sliderVal} defaultValue={75} onChange={setSliderVal} />
          </InspectorPanel>
        </div>
      );

    case 'AdaptiveCommandSurface':
    case 'CommandPalette':
    case 'ChatLayout':
      return <AdaptiveCommandSurface />;

    case 'Studio3DTemplate':
    case 'GenerativeControlsTemplate':
    case 'AdaptiveShellTemplate': {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <InspectorPanel title={record.name} subtitle="Template Preview" onReset={() => setKnobVal(55)}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
              <PraxisSlider label="Primary Value" value={sliderVal} defaultValue={75} onChange={setSliderVal} />
              <RotaryKnob label="Dial Gain" value={knobVal} defaultValue={55} size={44} onChange={setKnobVal} />
            </div>
            <ColorSwatchTrigger ariaLabel="Material Tint" value={colorVal} onChange={setColorVal} />
          </InspectorPanel>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>
              Full interactive composition lives on the Templates stage.
            </span>
            {onNavigate && (
              <PraxisButton
                label="Open Templates Page"
                variant="primary"
                icon={<ExternalLink size={13} />}
                onClick={() => onNavigate('templates')}
              />
            )}
          </div>
        </div>
      );
    }

    case 'HomePage':
    case 'DocsPage':
    case 'ComponentsWorkbenchPage':
    case 'ThemesStudioPage': {
      const targetRoute: PreviewRoute =
        record.name === 'HomePage'
          ? 'home'
          : record.name === 'DocsPage'
            ? 'docs'
            : record.name === 'ThemesStudioPage'
              ? 'themes'
              : 'components';
      return (
        <div
          style={{
            padding: 16,
            borderRadius: 'var(--praxis-radius-control)',
            border: '1px solid var(--praxis-border-subtle)',
            background: 'var(--praxis-surface-inset)',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{record.name} (Atomic Page)</div>
              <div style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>{record.summary}</div>
            </div>
            {onNavigate && record.name !== 'ComponentsWorkbenchPage' && (
              <PraxisButton
                label={`Launch ${record.name}`}
                variant="primary"
                icon={<ExternalLink size={13} />}
                onClick={() => onNavigate(targetRoute)}
              />
            )}
          </div>
          <div style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
            Composed of: {(record.relationships.composedOf ?? []).join(' · ') || 'Base UI'}
          </div>
        </div>
      );
    }

    default:
      if (
        BATCH_1_ATOM_NAMES.has(record.name) ||
        BATCH_2_ATOM_NAMES.has(record.name) ||
        BATCH_3_ATOM_NAMES.has(record.name)
      ) {
        return maybeWrap(<AtomInteractivePreview record={record} variantTab={variantTab} />, 360);
      }
      break;
  }

  const Exported = (AstryxCore as Record<string, unknown>)[record.name];
  if (typeof Exported === 'function') {
    const Comp = Exported as React.ComponentType<Record<string, unknown>>;
    if (record.name === 'Badge') return <Comp label="12" variant="blue" />;
    if (record.name === 'Token') return <Comp label={record.name} />;
    if (record.name === 'Spinner') return <Comp />;
    if (record.name === 'Divider') return <Comp />;
    if (record.name === 'Heading') return <Comp level={3}>Astryx {record.name}</Comp>;
    if (record.name === 'Text') return <Comp>Rendered directly from @astryxdesign/core/Text</Comp>;
    if (record.name === 'ProgressBar') return <Comp value={64} label="Syncing catalog" />;
    if (record.name === 'Banner') return <Comp title="Astryx Base Component" description="Themed via Praxis tokens" />;
    if (record.name === 'StatusDot') return <Comp status="success" label="Active" />;
  }

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 'var(--praxis-radius-control)',
        border: '1px dashed var(--praxis-border-strong)',
        background: 'var(--praxis-surface-inset)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
        <Boxes size={14} />
        <span>Imported Astryx Base Component: {record.name}</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
        Available from <code>{record.importPath}</code> and re-exported via <code>@praxis/core/astryx-all</code>.
      </div>
      <code style={{ fontSize: 12, color: 'var(--praxis-accent-primary)' }}>
        pnpm exec astryx component {record.name} --detail full
      </code>
    </div>
  );
}

export function ComponentsPage({ onNavigate }: { onNavigate?: (route: PreviewRoute) => void }) {
  const { platform, colorMode, posture, touchCapable } = usePraxisBehavior();
  const stats = getComponentStats();
  const atomicStats = getAtomicStats();

  const [activeAtomicTab, setActiveAtomicTab] = useState<AtomicLevel | 'compose'>('atom');
  const [savedComposites, setSavedComposites] = useState<SavedCustomComposite[]>(() =>
    loadCustomComposites(),
  );
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PraxisReadinessStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'workbench' | 'library' | 'review'>('workbench');
  const [compareAllPlatforms, setCompareAllPlatforms] = useState<boolean>(false);
  const [selectedKey, setSelectedKey] = useState<string>('IconButton');
  const [variantTab, setVariantTab] = useState<string>('Preview');
  const [wrapInPanel, setWrapInPanel] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_COMPOSITES_KEY, JSON.stringify(savedComposites));
    } catch {
      // ignore storage errors
    }
  }, [savedComposites]);

  // Convert saved custom composites into catalog entries for their chosen atomic tier
  const customEntries = useMemo<CatalogListEntry[]>(
    () =>
      savedComposites.map((sc) => ({
        key: `custom:${sc.id}`,
        customComposite: sc,
        record: {
          name: sc.name,
          category: 'Praxis Studio & Tactile',
          status: 'new',
          atomicLevel: sc.atomicLevel,
          importPath: '@praxis/core',
          praxisImportPath: '@praxis/core',
          summary: `Saved custom ${sc.atomicLevel} (${sc.blocks.length} wired blocks: ${Array.from(
            new Set(sc.blocks.map((b) => b.type)),
          ).join(', ')}).`,
          behavioralNotes: {
            desktop: 'Shares reactive state bus across controls with Shift fine-scrub and double-click reset.',
            mobile: 'Adapts stacking spacing and M3 touch targets cleanly.',
            web: 'Unified interactive composite scoped to the active PraxisProvider.',
          },
          relationships: {
            composedOf: Array.from(new Set(sc.blocks.map((b) => b.type))),
            usedIn: [],
          },
        },
      })),
    [savedComposites],
  );

  // Scope catalog items to the active Atomic tier (`Atoms`, `Molecules`, `Organisms`, `Templates`, `Pages`)
  const tierEntries = useMemo<CatalogListEntry[]>(() => {
    if (activeAtomicTab === 'compose') return [];
    const customForTier = customEntries.filter((e) => e.record.atomicLevel === activeAtomicTab);
    const builtInForTier: CatalogListEntry[] = PRAXIS_COMPONENT_REGISTRY.filter(
      (c) => c.atomicLevel === activeAtomicTab,
    ).map((record) => ({
      key: record.name,
      record,
    }));
    return [...customForTier, ...builtInForTier];
  }, [activeAtomicTab, customEntries]);

  const tierStats = useMemo(() => {
    let ready = 0;
    let newCount = 0;
    let base = 0;
    for (const { record } of tierEntries) {
      if (record.status === 'ready') ready += 1;
      else if (record.status === 'new') newCount += 1;
      else base += 1;
    }
    return { total: tierEntries.length, ready, newCount, base };
  }, [tierEntries]);

  const categories = useMemo(() => {
    const set = new Set(tierEntries.map((c) => c.record.category));
    return ['All', ...Array.from(set)];
  }, [tierEntries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tierEntries.filter(({ record }) => {
      if (statusFilter !== 'all' && record.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && record.category !== categoryFilter) return false;
      if (
        q &&
        !record.name.toLowerCase().includes(q) &&
        !record.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tierEntries, query, statusFilter, categoryFilter]);

  const allEntries = useMemo<CatalogListEntry[]>(
    () => [
      ...customEntries,
      ...PRAXIS_COMPONENT_REGISTRY.map((record) => ({ key: record.name, record })),
    ],
    [customEntries],
  );

  const selectedEntry = useMemo(
    () =>
      tierEntries.find((c) => c.key === selectedKey) ??
      filtered[0] ??
      tierEntries[0] ??
      allEntries[0],
    [selectedKey, tierEntries, filtered, allEntries],
  );

  const selected = selectedEntry.record;
  const selectedCustom = selectedEntry.customComposite;

  const tabsForSelected = selectedCustom
    ? ['Interactive Composite']
    : COMPONENT_VARIANTS[selected.name] ?? ['Preview'];
  const activeTab = tabsForSelected.includes(variantTab) ? variantTab : tabsForSelected[0];

  const switchAtomicTab = (next: AtomicLevel | 'compose') => {
    setActiveAtomicTab(next);
    setCategoryFilter('All');
    setStatusFilter('all');
    setQuery('');
    if (viewMode === 'review' && next !== 'atom') {
      setViewMode('workbench');
    }
    if (next !== 'compose') {
      const firstCustom = customEntries.find((c) => c.record.atomicLevel === next);
      const firstBuiltIn = PRAXIS_COMPONENT_REGISTRY.find((c) => c.atomicLevel === next);
      const nextKey = firstCustom?.key ?? firstBuiltIn?.name ?? '';
      if (nextKey) {
        setSelectedKey(nextKey);
        setVariantTab((COMPONENT_VARIANTS[firstBuiltIn?.name ?? ''] ?? ['Preview'])[0]);
      }
    }
  };

  const selectEntry = (entryKey: string, switchTierIfNeeded = false) => {
    if (switchTierIfNeeded) {
      const target = allEntries.find((e) => e.key === entryKey || e.record.name === entryKey);
      if (target) {
        setActiveAtomicTab(target.record.atomicLevel);
        setSelectedKey(target.key);
        setCategoryFilter('All');
        setVariantTab((COMPONENT_VARIANTS[target.record.name] ?? ['Preview'])[0]);
        setViewMode('workbench');
        return;
      }
    }
    setSelectedKey(entryKey);
    setVariantTab((COMPONENT_VARIANTS[entryKey] ?? ['Preview'])[0]);
    setViewMode('workbench');
  };

  const handleSaveComposite = (comp: SavedCustomComposite) => {
    setSavedComposites((prev) => [comp, ...prev.filter((item) => item.id !== comp.id)]);
    setActiveAtomicTab(comp.atomicLevel);
    setCategoryFilter('All');
    setStatusFilter('all');
    setQuery('');
    setSelectedKey(`custom:${comp.id}`);
    setViewMode('workbench');
  };

  const handleDeleteComposite = (id: string) => {
    setSavedComposites((prev) => prev.filter((item) => item.id !== id));
    const fallback = PRAXIS_COMPONENT_REGISTRY.find((c) => c.atomicLevel === activeAtomicTab);
    if (fallback) setSelectedKey(fallback.name);
  };

  const libraryItems = useMemo(
    () => filtered.slice(0, 36),
    [filtered],
  );

  const codeSnippet = selectedCustom
    ? buildCompositeSnippet(selectedCustom)
    : selected.status === 'base'
      ? `import { ${selected.name} } from '${selected.importPath}';\n// Or via unified Praxis barrel:\nimport { ${selected.name} } from '@praxis/core/astryx-all';`
      : `import { ${selected.name}, PraxisProvider } from '@praxis/core';\n\n// Renders standalone (no header/panel required)\n<PraxisProvider platform="${platform}" colorMode="${colorMode}">\n  {/* <${selected.name} /> */}\n</PraxisProvider>`;

  const showPanelToggle = !selectedCustom && PANEL_CONTROLLABLE.has(selected.name);

  const customMoleculesCount = savedComposites.filter((c) => c.atomicLevel === 'molecule').length;
  const customOrganismsCount = savedComposites.filter((c) => c.atomicLevel === 'organism').length;

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.progressCard)}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>
            Praxis Atomic Component System ({stats.total + savedComposites.length} items)
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Organized by Atomic Design (Atoms → Molecules → Organisms → Templates → Pages) across {stats.astryxTotal} Astryx
            imports + {stats.newCount} studio primitives + custom saved composites.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', fontSize: 12, fontFamily: 'var(--praxis-font-mono)' }}>
          <span style={{ color: '#22c55e', fontWeight: 700 }}>● {stats.ready} Ready</span>
          <span style={{ color: 'var(--praxis-accent-primary)', fontWeight: 700 }}>● {stats.newCount} NEW</span>
          <span style={{ color: 'var(--praxis-text-muted)' }}>● {stats.base} Base</span>
          {activeAtomicTab !== 'compose' && (
            <>
              <PraxisButton
                label="3-Platform Review (Atoms)"
                variant={viewMode === 'review' ? 'primary' : 'secondary'}
                icon={<Columns3 size={13} />}
                onClick={() => {
                  setActiveAtomicTab('atom');
                  setViewMode((v) => (v === 'review' ? 'workbench' : 'review'));
                }}
              />
              <PraxisButton
                label={viewMode === 'library' ? 'Workbench View' : 'Browse Tier Grid'}
                variant="secondary"
                icon={<LayoutGrid size={13} />}
                onClick={() => setViewMode((v) => (v === 'library' ? 'workbench' : 'library'))}
              />
            </>
          )}
        </div>
      </div>

      {/* Atomic Design Hierarchy Mode Strip */}
      <div {...stylex.props(styles.atomicStrip)}>
        <div role="tablist" aria-label="Atomic Design Hierarchy" {...stylex.props(styles.atomicTabs)}>
          {(
            [
              { id: 'atom', label: 'Atoms', count: atomicStats.atom, Icon: Atom },
              {
                id: 'molecule',
                label: 'Molecules',
                count: atomicStats.molecule + customMoleculesCount,
                Icon: Blocks,
              },
              {
                id: 'organism',
                label: 'Organisms',
                count: atomicStats.organism + customOrganismsCount,
                Icon: Boxes,
              },
              { id: 'template', label: 'Templates', count: atomicStats.template, Icon: Layers },
              { id: 'page', label: 'Pages', count: atomicStats.page, Icon: LayoutTemplate },
            ] as const
          ).map(({ id, label, count, Icon }) => {
            const active = activeAtomicTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchAtomicTab(id)}
                {...stylex.props(styles.atomicTab, active && styles.atomicTabActive)}
              >
                <Icon size={13} />
                <span>{label}</span>
                <span {...stylex.props(styles.atomicCount)}>{count}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          role="tab"
          aria-selected={activeAtomicTab === 'compose'}
          onClick={() => switchAtomicTab('compose')}
          {...stylex.props(
            styles.atomicTab,
            activeAtomicTab === 'compose' && styles.atomicTabCompose,
          )}
        >
          <Wand2 size={13} />
          <span>Compose (Builder)</span>
        </button>
      </div>

      {activeAtomicTab === 'compose' ? (
        <AtomicComposer onSaveComposite={handleSaveComposite} />
      ) : viewMode === 'review' ? (
        <AtomReviewMatrix
          onInspectInWorkbench={(name) => selectEntry(name, true)}
        />
      ) : (
        <div {...stylex.props(styles.layout)}>
          <aside {...stylex.props(styles.sidebar)}>
            <div {...stylex.props(styles.searchBox)}>
              <Search size={13} color="var(--praxis-text-muted)" />
              <input
                type="search"
                value={query}
                placeholder={`Search ${tierStats.total} ${activeAtomicTab}s...`}
                onChange={(e) => setQuery(e.target.value)}
                {...stylex.props(styles.searchInput)}
              />
            </div>

            <div {...stylex.props(styles.filterRow)}>
              {(
                [
                  { id: 'all', label: `All (${tierStats.total})` },
                  { id: 'ready', label: `Ready (${tierStats.ready})` },
                  { id: 'new', label: `New (${tierStats.newCount})` },
                  { id: 'base', label: `Base (${tierStats.base})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  {...stylex.props(styles.filterPill, statusFilter === f.id && styles.filterPillActive)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <PraxisSelect
              size="sm"
              fullWidth
              ariaLabel="Filter by category"
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={categories.map((cat) => ({ value: cat, label: cat }))}
            />

            <div {...stylex.props(styles.listScroll)}>
              {filtered.map((entry) => {
                const active = viewMode === 'workbench' && entry.key === selectedEntry.key;
                const item = entry.record;
                return (
                  <button
                    key={entry.key}
                    type="button"
                    onClick={() => selectEntry(entry.key)}
                    {...stylex.props(styles.listItem, active && styles.listItemActive)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                      <span
                        {...stylex.props(
                          item.status === 'ready'
                            ? styles.dotReady
                            : item.status === 'new'
                              ? styles.dotNew
                              : styles.dotBase,
                        )}
                      />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.name}
                      </span>
                    </span>
                    <span style={{ fontSize: 10, fontFamily: 'var(--praxis-font-mono)', opacity: 0.7 }}>
                      {entry.customComposite
                        ? 'CUSTOM'
                        : item.status === 'new'
                          ? 'NEW'
                          : item.status === 'ready'
                            ? 'RDY'
                            : 'BASE'}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <main {...stylex.props(styles.workbench)}>
            {viewMode === 'library' ? (
              <>
                <div {...stylex.props(styles.libraryHeader)}>
                  <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700, letterSpacing: '-0.025em', textTransform: 'capitalize' }}>
                    {activeAtomicTab}s Library ({filtered.length})
                  </h1>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--praxis-text-secondary)' }}>
                    Scoped strictly to the {activeAtomicTab} tier. Click any tile to inspect variants, atomic
                    progression, and behavioral logic.
                  </p>
                </div>

                <div {...stylex.props(styles.libraryGrid)}>
                  {libraryItems.map(({ key, record: item, customComposite }) => (
                    <div
                      key={key}
                      role="button"
                      tabIndex={0}
                      onClick={() => selectEntry(key)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectEntry(key);
                        }
                      }}
                      {...stylex.props(styles.libraryTile)}
                    >
                      <div {...stylex.props(styles.libraryPreview)}>
                        <div style={{ width: '100%', pointerEvents: 'none' }}>
                          {customComposite && (
                            <div style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', textAlign: 'center', color: 'var(--praxis-text-secondary)' }}>
                              {customComposite.blocks.map((b) => b.type).join(' + ')}
                            </div>
                          )}
                        {item.name === 'Button' && (
                          <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                            <PraxisButton label="Primary" variant="primary" />
                            <PraxisButton label="Secondary" variant="secondary" />
                          </div>
                        )}
                        {item.name === 'Slider' && (
                          <PraxisSlider label="Opacity" value={75} onChange={() => {}} />
                        )}
                        {item.name === 'RotaryKnob' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <RotaryKnob label="Dial" value={64} size={46} onChange={() => {}} />
                          </div>
                        )}
                        {item.name === 'AnchorGrid' && (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 24px)', gap: 4, justifyContent: 'center' }}>
                            {Array.from({ length: 9 }).map((_, idx) => (
                              <span
                                key={idx}
                                style={{
                                  height: 24,
                                  borderRadius: 5,
                                  background: idx === 4 ? 'var(--praxis-surface-elevated)' : 'var(--praxis-surface-inset)',
                                  border: `1px solid ${idx === 4 ? 'var(--praxis-text-primary)' : 'var(--praxis-border-subtle)'}`,
                                  display: 'grid',
                                  placeItems: 'center',
                                }}
                              >
                                <span style={{ width: idx === 4 ? 6 : 4, height: idx === 4 ? 6 : 4, borderRadius: 99, background: idx === 4 ? 'var(--praxis-text-primary)' : 'var(--praxis-text-muted)' }} />
                              </span>
                            ))}
                          </div>
                        )}
                        {item.name === 'Switch' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <PraxisSwitch label="Active" checked onChange={() => {}} />
                          </div>
                        )}
                        {item.name === 'SegmentedControl' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <PraxisSegmented
                              value="a"
                              onChange={() => {}}
                              options={[
                                { value: 'a', label: 'Smooth' },
                                { value: 'b', label: 'Linear' },
                              ]}
                            />
                          </div>
                        )}
                        {item.name === 'VectorPad' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div
                              className="praxis-dot-matrix"
                              style={{
                                width: 84,
                                height: 84,
                                borderRadius: 6,
                                border: '1px solid var(--praxis-border-strong)',
                                position: 'relative',
                                backgroundColor: 'var(--praxis-surface-inset)',
                              }}
                            >
                              <div style={{ position: 'absolute', left: '50%', top: '50%', width: 10, height: 10, borderRadius: 99, background: 'var(--praxis-accent-primary)', transform: 'translate(-50%,-50%)' }} />
                            </div>
                          </div>
                        )}
                        {item.name === 'CurveEditor' && (
                          <svg viewBox="0 0 120 74" style={{ width: '100%', height: 74 }}>
                            <rect x="8" y="6" width="104" height="62" rx="4" fill="var(--praxis-surface-inset)" stroke="var(--praxis-border-subtle)" />
                            <path d="M 12 64 C 42 64, 78 10, 108 10" fill="none" stroke="var(--praxis-text-primary)" strokeWidth="2" />
                            <circle cx="60" cy="37" r="3.5" fill="var(--praxis-accent-primary)" />
                          </svg>
                        )}
                        {item.name === 'GradientPicker' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <div style={{ height: 22, borderRadius: 6, border: '1px solid var(--praxis-border-strong)', background: 'linear-gradient(90deg, #fff 0%, #E68484 40%, #111 100%)' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-secondary)' }}>
                              <span>Linear 90°</span>
                              <span>4 stops</span>
                            </div>
                          </div>
                        )}
                        {item.name === 'ColorPicker' && (
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                            <div
                              style={{
                                width: 58,
                                height: 58,
                                borderRadius: 99,
                                border: '1px solid var(--praxis-border-strong)',
                                backgroundImage: 'radial-gradient(circle, #fff 0%, transparent 70%), conic-gradient(red, yellow, lime, cyan, blue, magenta, red)',
                              }}
                            />
                            <span style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)' }}>#0C8CE9</span>
                          </div>
                        )}
                        {item.name === 'ColorPalette' && (
                          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 18px)', gap: 5 }}>
                              {['#D9534F', '#DF9D38', '#86C94F', '#57AEC2', '#6C64E8', '#DA64E0'].map((c) => (
                                <span key={c} style={{ width: 18, height: 18, borderRadius: 99, background: c }} />
                              ))}
                            </div>
                            <span style={{ width: 10, height: 46, borderRadius: 3, background: 'linear-gradient(to bottom, #fde68a, #DF9D38, #451a03)' }} />
                          </div>
                        )}
                        {item.name === 'ChannelMixer' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingInline: 8 }}>
                            <div style={{ height: 4, borderRadius: 99, background: '#ef4444', width: '80%' }} />
                            <div style={{ height: 4, borderRadius: 99, background: '#22c55e', width: '55%' }} />
                            <div style={{ height: 4, borderRadius: 99, background: '#3b82f6', width: '68%' }} />
                          </div>
                        )}
                        {item.name === 'RangeInput' && (
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                            <ScrubNumberField size="sm" axis="Min" value={24} unit="px" onChange={() => {}} />
                            <ScrubNumberField size="sm" axis="Max" value={180} unit="px" onChange={() => {}} />
                          </div>
                        )}
                        {item.name === 'FontPicker' && (
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--praxis-text-primary)' }}>Aa Bb</div>
                            <div style={{ fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>Inter · 600 · 24px</div>
                          </div>
                        )}
                        {item.name === 'FileDrop' && (
                          <div style={{ padding: '12px', borderRadius: 8, border: '1px dashed var(--praxis-border-strong)', background: 'var(--praxis-surface-inset)', fontSize: 11, textAlign: 'center', color: 'var(--praxis-text-secondary)' }}>
                            Drop texture / image
                          </div>
                        )}
                        {item.name === 'ColorHarmonyPad' && (
                          <div className="praxis-micro-grid" style={{ height: 82, borderRadius: 12, background: 'var(--praxis-surface-inset)', border: '1px solid var(--praxis-border-subtle)', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '65%', top: '55%', width: 24, height: 24, borderRadius: 99, background: '#f472b6', border: '2px solid #fff', transform: 'translate(-50%,-50%)' }} />
                            <span style={{ position: 'absolute', left: '52%', top: '34%', width: 14, height: 14, borderRadius: 99, background: '#a78bfa', border: '2px solid #fff', transform: 'translate(-50%,-50%)' }} />
                            <span style={{ position: 'absolute', left: '70%', top: '28%', width: 12, height: 12, borderRadius: 99, background: '#fb7185', border: '2px solid #fff', transform: 'translate(-50%,-50%)' }} />
                          </div>
                        )}
                        {item.name === 'Select' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid var(--praxis-border-strong)', background: 'var(--praxis-surface-inset)', fontSize: 11.5 }}>
                              Linear ▾
                            </div>
                          </div>
                        )}
                        {(item.name === 'ScrubNumberField' || item.name === 'NumberInput') && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <ScrubNumberField axis="X" value={12} unit="cm" onChange={() => {}} />
                          </div>
                        )}
                        {item.name === 'ColorSwatchPicker' && (
                          <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                            {['#F2ECE4', '#E68484', '#0C8CE9', '#7C5CFF'].map((c) => (
                              <span key={c} style={{ width: 20, height: 20, borderRadius: 6, background: c, border: '1px solid var(--praxis-border-strong)' }} />
                            ))}
                          </div>
                        )}
                        {(item.name === 'InspectorPanel' || item.name === 'Card') && (
                          <div style={{ padding: '8px 10px', borderRadius: 8, background: 'var(--praxis-surface-inset)', border: '1px solid var(--praxis-border-subtle)', fontSize: 11 }}>
                            <div style={{ fontWeight: 600, marginBottom: 4 }}>Shader Inspector</div>
                            <div style={{ height: 4, borderRadius: 99, background: 'var(--praxis-accent-primary)', width: '70%' }} />
                          </div>
                        )}
                        {item.name === 'Kbd' && (
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <PraxisKbd keys="mod+k" hideOnMobile={false} />
                          </div>
                        )}
                        {(item.name === 'AdaptiveCommandSurface' ||
                          item.name === 'CommandPalette' ||
                          item.name === 'ChatLayout') && (
                          <div style={{ padding: '8px 10px', borderRadius: 8, background: 'var(--praxis-surface-inset)', border: '1px solid var(--praxis-border-subtle)', fontSize: 11, fontFamily: 'var(--praxis-font-mono)' }}>
                            {'>_ Script ↔ AI Copilot'}
                          </div>
                        )}
                        {(item.name === 'Dialog' || item.name === 'BottomSheet') && (
                          <div style={{ padding: '8px 12px', borderRadius: 8, background: 'var(--praxis-surface-elevated)', border: '1px solid var(--praxis-border-strong)', fontSize: 11, textAlign: 'center' }}>
                            Modal ↔ BottomSheet
                          </div>
                        )}
                        {!customComposite &&
                          (BATCH_1_ATOM_NAMES.has(item.name) ||
                            BATCH_2_ATOM_NAMES.has(item.name) ||
                            BATCH_3_ATOM_NAMES.has(item.name)) && (
                          <AtomInteractivePreview record={item} />
                        )}
                        {!customComposite && item.status === 'base' && (
                          <div style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)', textAlign: 'center', color: 'var(--praxis-text-muted)' }}>
                            {item.atomicLevel.toUpperCase()} · {item.category}
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--praxis-text-primary)' }}>
                        {item.name}
                      </span>
                      <StatusPill status={item.status} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>
                      {selected.name}
                    </h1>
                    <StatusPill status={selected.status} />
                    <span
                      style={{
                        fontSize: 10.5,
                        fontFamily: 'var(--praxis-font-mono)',
                        padding: '2px 7px',
                        borderRadius: 9999,
                        border: '1px solid var(--praxis-border-subtle)',
                        color: 'var(--praxis-text-secondary)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {selected.atomicLevel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                      {selected.category} · {selected.importPath}
                    </span>
                    {selectedCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComposite(selectedCustom.id)}
                        title="Delete saved composite"
                        {...stylex.props(styles.tierChip)}
                      >
                        <Trash2 size={12} />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--praxis-text-secondary)' }}>
                  {selected.summary}
                </p>
              </div>

              <div {...stylex.props(styles.toolcraftStage)}>
                <div {...stylex.props(styles.variantTabBar)}>
                  <div role="tablist" aria-label={`${selected.name} variants`} {...stylex.props(styles.variantTabsLeft)}>
                    {tabsForSelected.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => setVariantTab(tab)}
                        {...stylex.props(styles.variantTab, activeTab === tab && styles.variantTabActive)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      aria-pressed={compareAllPlatforms}
                      onClick={() => setCompareAllPlatforms((c) => !c)}
                      {...stylex.props(styles.shellToggle, compareAllPlatforms && styles.shellToggleActive)}
                      title="Compare Desktop, Mobile, and Web side-by-side"
                    >
                      <Columns3 size={12} />
                      <span>{compareAllPlatforms ? '3-Platform Split' : 'Compare 3 Platforms'}</span>
                    </button>

                    {showPanelToggle && (
                      <button
                        type="button"
                        aria-pressed={wrapInPanel}
                        onClick={() => setWrapInPanel((w) => !w)}
                        {...stylex.props(styles.shellToggle, wrapInPanel && styles.shellToggleActive)}
                        title="Toggle optional InspectorPanel header wrapper"
                      >
                        <PanelTop size={12} />
                        <span>{wrapInPanel ? 'Wrapped in InspectorPanel' : 'Standalone (Headerless)'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {compareAllPlatforms ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                    {(['desktop', 'mobile', 'web'] as const).map((plat) => (
                      <DeviceFrame
                        key={plat}
                        platform={plat}
                        colorMode={colorMode}
                        posture={posture}
                        touchCapable={plat === 'mobile'}
                        title={`${selected.name} · ${plat}`}
                      >
                        <ErrorBoundary resetKey={`${selectedEntry.key}-${activeTab}-${plat}-${colorMode}-${wrapInPanel}`}>
                          {selectedCustom ? (
                            <SavedCompositeStage composite={selectedCustom} />
                          ) : (
                            <ComponentLiveDemo
                              record={selected}
                              variantTab={activeTab}
                              wrapInPanel={wrapInPanel}
                              onNavigate={onNavigate}
                            />
                          )}
                        </ErrorBoundary>
                      </DeviceFrame>
                    ))}
                  </div>
                ) : (
                  <DeviceFrame
                    platform={platform}
                    colorMode={colorMode}
                    posture={posture}
                    touchCapable={touchCapable}
                    title={`${selected.name} · ${activeTab}`}
                  >
                    <ErrorBoundary resetKey={`${selectedEntry.key}-${activeTab}-${platform}-${colorMode}-${wrapInPanel}`}>
                      {selectedCustom ? (
                        <div style={{ maxWidth: 420, marginInline: 'auto' }}>
                          <SavedCompositeStage composite={selectedCustom} />
                        </div>
                      ) : (
                        <ComponentLiveDemo
                          record={selected}
                          variantTab={activeTab}
                          wrapInPanel={wrapInPanel}
                          onNavigate={onNavigate}
                        />
                      )}
                    </ErrorBoundary>
                  </DeviceFrame>
                )}
              </div>

              {/* Atomic Hierarchy Progression Strip */}
              <div {...stylex.props(styles.progressionCard)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                    ATOMIC FLOW:
                  </span>
                  {selected.relationships.composedOf && selected.relationships.composedOf.length > 0 ? (
                    selected.relationships.composedOf.slice(0, 4).map((dep) => (
                      <button
                        key={dep}
                        type="button"
                        onClick={() => selectEntry(dep, true)}
                        {...stylex.props(styles.tierChip)}
                      >
                        <span>{dep}</span>
                      </button>
                    ))
                  ) : (
                    <span style={{ fontSize: 11.5, color: 'var(--praxis-text-muted)' }}>Base Primitive</span>
                  )}
                  <span style={{ color: 'var(--praxis-text-muted)', fontSize: 12 }}>→</span>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 700,
                      paddingInline: 8,
                      paddingBlock: 4,
                      borderRadius: 6,
                      background: 'var(--praxis-accent-soft)',
                      color: 'var(--praxis-accent-primary)',
                      fontFamily: 'var(--praxis-font-mono)',
                    }}
                  >
                    {selected.name} ({selected.atomicLevel})
                  </span>
                  {selected.relationships.usedIn && selected.relationships.usedIn.length > 0 && (
                    <>
                      <span style={{ color: 'var(--praxis-text-muted)', fontSize: 12 }}>→</span>
                      {selected.relationships.usedIn.slice(0, 4).map((parent) => (
                        <button
                          key={parent}
                          type="button"
                          onClick={() => selectEntry(parent, true)}
                          {...stylex.props(styles.tierChip)}
                        >
                          <span>{parent}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => switchAtomicTab('compose')}
                  {...stylex.props(styles.tierChip)}
                >
                  <Wand2 size={12} />
                  <span>Compose in Builder</span>
                </button>
              </div>

              <div {...stylex.props(styles.behaviorGrid)}>
                <div {...stylex.props(styles.behaviorBox)}>
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Desktop (Fluent 2 × Glass)</div>
                  <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.desktop}</div>
                </div>
                <div {...stylex.props(styles.behaviorBox)}>
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Mobile (M3 Expressive)</div>
                  <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.mobile}</div>
                </div>
                <div {...stylex.props(styles.behaviorBox)}>
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Web (Toolcraft × shadcn)</div>
                  <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.web}</div>
                </div>
              </div>

              <RelationshipGraph
                component={selected}
                onSelectComponent={(targetName) => selectEntry(targetName, true)}
              />

              <div {...stylex.props(styles.codeBox)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>Import &amp; Usage</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(codeSnippet);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1200);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      border: '1px solid var(--praxis-border-subtle)',
                      background: 'var(--praxis-surface-inset)',
                      color: 'var(--praxis-text-primary)',
                      borderRadius: 'var(--praxis-radius-inner, 4px)',
                      padding: '4px 8px',
                      fontSize: 11.5,
                      cursor: 'pointer',
                    }}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre style={{ margin: 0, fontSize: 12, lineHeight: 1.5, overflowX: 'auto' }}>{codeSnippet}</pre>
              </div>
            </>
          )}
        </main>
      </div>
      )}
    </div>
  );
}
