import React, { useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Copy, Search, Sparkles } from 'lucide-react';
import * as AstryxCore from '@praxis/core';
import {
  AdaptiveCommandSurface,
  AnchorGrid,
  ColorPalette,
  ColorPicker,
  ColorSwatchPicker,
  CurveEditor,
  GradientPicker,
  InspectorPanel,
  PRAXIS_COMPONENT_REGISTRY,
  PraxisAdaptiveDialog,
  PraxisButton,
  PraxisKbd,
  PraxisSegmented,
  PraxisSlider,
  PraxisSwitch,
  RotaryKnob,
  ScrubNumberField,
  VectorPad,
  getComponentStats,
  usePraxisBehavior,
  type AnchorPoint,
  type PraxisComponentRecord,
  type PraxisReadinessStatus,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { DeviceFrame } from '../components/DeviceFrame.tsx';
import { ErrorBoundary } from '../components/ErrorBoundary.tsx';
import { RelationshipGraph } from '../components/RelationshipGraph.tsx';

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
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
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
    gridTemplateColumns: '300px minmax(0, 1fr)',
    gap: '18px',
    alignItems: 'start',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '12px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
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
    height: '34px',
    borderRadius: '8px',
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
    borderRadius: '6px',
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
    gap: '3px',
    paddingRight: '4px',
  },
  listItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '9px',
    paddingBlock: '7px',
    borderRadius: '7px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    textAlign: 'left',
    cursor: 'pointer',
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
    paddingInline: '6px',
    paddingBlock: '2px',
    borderRadius: '9999px',
  },
  workbench: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  metaHeader: {
    padding: '18px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  behaviorGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '10px',
  },
  behaviorBox: {
    padding: '12px',
    borderRadius: '10px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '12.5px',
    lineHeight: 1.5,
  },
  codeBox: {
    padding: '12px 14px',
    borderRadius: '10px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
});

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

function ComponentLiveDemo({ record }: { record: PraxisComponentRecord }) {
  const [sliderVal, setSliderVal] = useState(75);
  const [thresholdVal, setThresholdVal] = useState(70);
  const [rangeVal, setRangeVal] = useState<[number, number]>([25, 50]);
  const [bandPassVal, setBandPassVal] = useState<[number, number]>([20, 80]);
  const [bipolarVal, setBipolarVal] = useState(0);
  const [knobVal, setKnobVal] = useState(55);
  const [vecVal, setVecVal] = useState<VectorValue>({ x: 0.2, y: -0.25 });
  const [numVal, setNumVal] = useState(12);
  const [colorVal, setColorVal] = useState('#0076FF');
  const [paletteVal, setPaletteVal] = useState('#DF9D38');
  const [anchorVal, setAnchorVal] = useState<AnchorPoint>('center');
  const [switchVal, setSwitchVal] = useState(true);
  const [segVal, setSegVal] = useState('color');
  const [dialogOpen, setDialogOpen] = useState(false);

  switch (record.name) {
    case 'Button':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <PraxisButton label="Apply Material" variant="primary" shortcut={['mod', 'enter']} touchHint="Tap" />
          <PraxisButton label="Duplicate" variant="secondary" shortcut={['mod', 'd']} />
          <PraxisButton label="Reset" variant="ghost" />
        </div>
      );
    case 'Slider':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <PraxisSlider label="Opacity (Continuous)" value={sliderVal} defaultValue={75} onChange={setSliderVal} />
          <PraxisSlider label="Threshold (Discrete)" variant="discrete" ticks={11} step={10} value={thresholdVal} defaultValue={70} onChange={setThresholdVal} />
          <PraxisSlider label="Input range (Dual)" value={rangeVal} defaultValue={[25, 50]} onChange={setRangeVal} />
          <PraxisSlider label="Band pass (Discrete Dual)" variant="discrete" ticks={11} step={10} value={bandPassVal} defaultValue={[20, 80]} onChange={setBandPassVal} />
          <PraxisSlider
            label="Letter spacing (Bipolar)"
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
        </div>
      );
    case 'CurveEditor':
      return (
        <div style={{ maxWidth: 320, marginInline: 'auto' }}>
          <CurveEditor />
        </div>
      );
    case 'GradientPicker':
      return (
        <div style={{ maxWidth: 340, marginInline: 'auto' }}>
          <GradientPicker />
        </div>
      );
    case 'ColorPicker':
      return (
        <div style={{ maxWidth: 320, marginInline: 'auto' }}>
          <ColorPicker value={colorVal} onChange={(hex) => setColorVal(hex)} />
        </div>
      );
    case 'ColorPalette':
      return (
        <div style={{ maxWidth: 320, marginInline: 'auto' }}>
          <ColorPalette value={paletteVal} onChange={setPaletteVal} />
        </div>
      );
    case 'AnchorGrid':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AnchorGrid value={anchorVal} onChange={setAnchorVal} />
        </div>
      );
    case 'RotaryKnob':
      return (
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          <RotaryKnob label="Grain" value={knobVal} defaultValue={55} onChange={setKnobVal} />
          <RotaryKnob label="Intensity" value={sliderVal} defaultValue={65} onChange={setSliderVal} />
        </div>
      );
    case 'VectorPad':
      return (
        <div style={{ maxWidth: 260, marginInline: 'auto' }}>
          <VectorPad value={vecVal} onChange={setVecVal} />
        </div>
      );
    case 'ScrubNumberField':
    case 'NumberInput':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <ScrubNumberField axis="X" value={numVal} defaultValue={12} unit="cm" onChange={setNumVal} />
          <ScrubNumberField axis="Y" value={0} defaultValue={0} unit="cm" onChange={() => {}} />
          <ScrubNumberField axis="H" value={45} defaultValue={45} unit="°" onChange={() => {}} />
        </div>
      );
    case 'ColorSwatchPicker':
      return <ColorSwatchPicker value={colorVal} onChange={setColorVal} />;
    case 'Switch':
      return <PraxisSwitch label="Subdivision Surface" checked={switchVal} onChange={setSwitchVal} />;
    case 'SegmentedControl':
      return (
        <PraxisSegmented
          value={segVal}
          onChange={setSegVal}
          options={[
            { value: 'basic', label: 'Basic' },
            { value: 'color', label: 'Color' },
            { value: 'reflect', label: 'Reflectence' },
          ]}
        />
      );
    case 'Kbd':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <PraxisKbd keys="mod+k" touchFallback="Double-tap" hideOnMobile={false} />
          <PraxisKbd keys="shift" touchFallback="Touch hold" hideOnMobile={false} />
        </div>
      );
    case 'Dialog':
    case 'BottomSheet':
      return (
        <div>
          <PraxisButton
            label="Open Adaptive Dialog / BottomSheet"
            variant="primary"
            onClick={() => setDialogOpen(true)}
          />
          <PraxisAdaptiveDialog
            isOpen={dialogOpen}
            onOpenChange={setDialogOpen}
            title="Adaptive Export Settings"
          >
            <p style={{ margin: '0 0 12px' }}>
              Notice how this surface renders as a centered floating window on Desktop and automatically morphs into a
              thumb-reachable BottomSheet on Mobile.
            </p>
            <PraxisButton label="Done" variant="primary" onClick={() => setDialogOpen(false)} />
          </PraxisAdaptiveDialog>
        </div>
      );
    case 'InspectorPanel':
    case 'Card':
      return (
        <InspectorPanel title="Shader Inspector" subtitle="Mat.2" pattern="dots" onReset={() => setSliderVal(65)}>
          <PraxisSlider label="Brightness" value={sliderVal} defaultValue={65} onChange={setSliderVal} />
        </InspectorPanel>
      );
    case 'AdaptiveCommandSurface':
    case 'CommandPalette':
    case 'ChatLayout':
      return <AdaptiveCommandSurface />;
    default:
      break;
  }

  // Safe live preview for standalone Astryx Base components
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
        borderRadius: 10,
        border: '1px dashed var(--praxis-border-strong)',
        background: 'var(--praxis-surface-inset)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600 }}>
        <Sparkles size={14} />
        <span>Imported Astryx Base Component: {record.name}</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
        Available from <code>{record.importPath}</code> and re-exported via <code>@praxis/core/astryx-all</code>.
        Compound or context-bound primitives render inside their parent pattern templates and inspect their full props via:
      </div>
      <code style={{ fontSize: 12, color: 'var(--praxis-accent-primary)' }}>
        pnpm exec astryx component {record.name} --detail full
      </code>
    </div>
  );
}

export function ComponentsPage() {
  const { platform, colorMode, posture, touchCapable } = usePraxisBehavior();
  const stats = getComponentStats();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PraxisReadinessStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedName, setSelectedName] = useState<string>('AdaptiveCommandSurface');
  const [copied, setCopied] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(PRAXIS_COMPONENT_REGISTRY.map((c) => c.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRAXIS_COMPONENT_REGISTRY.filter((c) => {
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.summary.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, statusFilter, categoryFilter]);

  const selected = useMemo(
    () =>
      PRAXIS_COMPONENT_REGISTRY.find((c) => c.name === selectedName) ??
      filtered[0] ??
      PRAXIS_COMPONENT_REGISTRY[0],
    [selectedName, filtered],
  );

  const codeSnippet =
    selected.status === 'base'
      ? `import { ${selected.name} } from '${selected.importPath}';\n// Or via unified Praxis barrel:\nimport { ${selected.name} } from '@praxis/core/astryx-all';`
      : `import { ${selected.status === 'ready' ? selected.name : selected.name}, PraxisProvider } from '@praxis/core';\n\n// Automatically adapts across Desktop, Mobile, Web & Foldable\n<PraxisProvider platform="${platform}" colorMode="${colorMode}">\n  {/* ${selected.name} */}\n</PraxisProvider>`;

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.progressCard)}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>
            Praxis Component Catalog ({stats.total} components)
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            All {stats.astryxTotal} Astryx components imported + {stats.newCount} new Praxis studio primitives. Visual
            cues track progressive behavioral migration.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 12, fontFamily: 'var(--praxis-font-mono)' }}>
          <span style={{ color: '#22c55e', fontWeight: 700 }}>● {stats.ready} Praxis Ready</span>
          <span style={{ color: 'var(--praxis-accent-primary)', fontWeight: 700 }}>● {stats.newCount} NEW</span>
          <span style={{ color: 'var(--praxis-text-muted)' }}>● {stats.base} Astryx Base</span>
        </div>
      </div>

      <div {...stylex.props(styles.layout)}>
        <aside {...stylex.props(styles.sidebar)}>
          <div {...stylex.props(styles.searchBox)}>
            <Search size={13} color="var(--praxis-text-muted)" />
            <input
              type="search"
              value={query}
              placeholder={`Search ${stats.total} components...`}
              onChange={(e) => setQuery(e.target.value)}
              {...stylex.props(styles.searchInput)}
            />
          </div>

          <div {...stylex.props(styles.filterRow)}>
            {(
              [
                { id: 'all', label: `All (${stats.total})` },
                { id: 'ready', label: `Ready (${stats.ready})` },
                { id: 'new', label: `New (${stats.newCount})` },
                { id: 'base', label: `Base (${stats.base})` },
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

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              height: 30,
              borderRadius: 7,
              border: '1px solid var(--praxis-border-subtle)',
              background: 'var(--praxis-surface-inset)',
              color: 'var(--praxis-text-primary)',
              fontSize: 12,
              paddingInline: 8,
            }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div {...stylex.props(styles.listScroll)}>
            {filtered.map((item) => {
              const active = item.name === selected.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelectedName(item.name)}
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
                    {item.status === 'new' ? 'NEW' : item.status === 'ready' ? 'RDY' : 'BASE'}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <main {...stylex.props(styles.workbench)}>
          <div {...stylex.props(styles.metaHeader)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>{selected.name}</h1>
                <StatusPill status={selected.status} />
              </div>
              <span style={{ fontSize: 11.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                {selected.category} · {selected.importPath}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--praxis-text-secondary)' }}>
              {selected.summary}
            </p>
          </div>

          <DeviceFrame
            platform={platform}
            colorMode={colorMode}
            posture={posture}
            touchCapable={touchCapable}
            title={`Live Preview · ${selected.name}`}
          >
            <ErrorBoundary resetKey={`${selected.name}-${platform}-${colorMode}`}>
              <ComponentLiveDemo record={selected} />
            </ErrorBoundary>
          </DeviceFrame>

          <div {...stylex.props(styles.behaviorGrid)}>
            <div {...stylex.props(styles.behaviorBox)}>
              <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Desktop Behavior</div>
              <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.desktop}</div>
            </div>
            <div {...stylex.props(styles.behaviorBox)}>
              <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Mobile Behavior</div>
              <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.mobile}</div>
            </div>
            <div {...stylex.props(styles.behaviorBox)}>
              <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 12 }}>Web Inheritance</div>
              <div style={{ color: 'var(--praxis-text-secondary)' }}>{selected.behavioralNotes.web}</div>
            </div>
          </div>

          <RelationshipGraph
            component={selected}
            onSelectComponent={(targetName) => {
              const found = PRAXIS_COMPONENT_REGISTRY.find((c) => c.name === targetName);
              if (found) setSelectedName(found.name);
            }}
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
                  borderRadius: 6,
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
        </main>
      </div>
    </div>
  );
}
