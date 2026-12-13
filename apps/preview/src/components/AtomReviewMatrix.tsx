import { useEffect, useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  ArrowUpRight,
  Check,
  Copy,
  CopyPlus,
  Flag,
  FolderOpen,
  Grid3x3,
  Home,
  Layers,
  Palette,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  AnchorGrid,
  PRAXIS_COMPONENT_REGISTRY,
  PraxisAspectRatio,
  PraxisAvatar,
  PraxisAvatarStatusDot,
  PraxisBadge,
  PraxisBlockquote,
  PraxisBreadcrumbItem,
  PraxisButton,
  PraxisCenter,
  PraxisCheckboxInput,
  PraxisCheckboxListItem,
  PraxisCitation,
  PraxisCode,
  PraxisDialogHeader,
  PraxisDivider,
  PraxisDrawerHeader,
  PraxisDropdownMenuCheckboxItem,
  PraxisDropdownMenuDivider,
  PraxisDropdownMenuItem,
  PraxisDropdownMenuRadioItem,
  PraxisFieldLabel,
  PraxisFieldStatus,
  PraxisHeading,
  PraxisIcon,
  PraxisIconButton,
  PraxisInfoTip,
  PraxisInputGroupText,
  PraxisItem,
  PraxisKbd,
  PraxisLink,
  PraxisNavIcon,
  PraxisProvider,
  PraxisRadioListItem,
  PraxisSegmentedControlItem,
  PraxisSelect,
  PraxisSelectorOption,
  PraxisSkeleton,
  PraxisSlider,
  PraxisSpinner,
  PraxisStatusDot,
  PraxisStep,
  PraxisSwitch,
  PraxisTab,
  PraxisText,
  PraxisTextArea,
  PraxisTextInput,
  PraxisThumbnail,
  PraxisTimer,
  PraxisTimestamp,
  PraxisToggleButton,
  PraxisToken,
  PraxisVisuallyHidden,
  RotaryKnob,
  ScrubNumberField,
  usePraxisBehavior,
  type AnchorPoint,
  type PraxisComponentRecord,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { ErrorBoundary } from './ErrorBoundary.tsx';

export const BATCH_1_ATOM_NAMES = new Set<string>([
  'IconButton',
  'ToggleButton',
  'TextInput',
  'TextArea',
  'FieldLabel',
  'FieldStatus',
  'InputGroupText',
  'CheckboxInput',
  'CheckboxListItem',
  'RadioListItem',
  'SelectorOption',
  'Link',
  'Tab',
  'BreadcrumbItem',
  'SegmentedControlItem',
]);

export const BATCH_2_ATOM_NAMES = new Set<string>([
  'DialogHeader',
  'DrawerHeader',
  'DropdownMenuItem',
  'DropdownMenuCheckboxItem',
  'DropdownMenuRadioItem',
  'DropdownMenuDivider',
  'Avatar',
  'AvatarStatusDot',
  'Badge',
  'StatusDot',
  'Spinner',
  'Skeleton',
  'Token',
  'InfoTip',
  'Thumbnail',
]);

export const BATCH_3_ATOM_NAMES = new Set<string>([
  'Heading',
  'Text',
  'Code',
  'Blockquote',
  'Citation',
  'Icon',
  'NavIcon',
  'Item',
  'Step',
  'Timer',
  'Timestamp',
  'Divider',
  'AspectRatio',
  'Center',
  'VisuallyHidden',
]);

export const CORE_ATOM_NAMES = new Set<string>([
  'Button',
  'Slider',
  'Switch',
  'Kbd',
  'NumberInput',
  'ScrubNumberField',
  'Select',
  'RotaryKnob',
  'AnchorGrid',
]);

type ReviewVerdict = 'unreviewed' | 'approved' | 'flagged';
type ReviewBucket = 'batch3' | 'batch2' | 'batch1' | 'core' | 'all';

interface AtomReviewEntry {
  verdict: ReviewVerdict;
  note?: string;
}

const REVIEW_STORAGE_KEY = 'praxis-atom-review-v1';

const styles = stylex.create({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  toolbar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '12px 14px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  tabsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    alignItems: 'center',
  },
  tabPill: {
    height: '30px',
    paddingInline: '11px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      color: praxisVars.textPrimary,
    },
  },
  tabPillActive: {
    backgroundColor: praxisVars.accentSoft,
    borderColor: praxisVars.accentPrimary,
    color: praxisVars.accentPrimary,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
  },
  card: {
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backgroundImage: praxisVars.panelGradient,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'visible',
    display: 'flex',
    flexDirection: 'column',
  },
  cardApproved: {
    borderColor: 'rgba(34, 197, 94, 0.45)',
  },
  cardFlagged: {
    borderColor: 'rgba(245, 158, 11, 0.55)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '12px 16px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceStage,
    borderTopLeftRadius: praxisVars.radiusPanel,
    borderTopRightRadius: praxisVars.radiusPanel,
  },
  verdictBtn: {
    height: '26px',
    paddingInline: '9px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    cursor: 'pointer',
  },
  verdictApproved: {
    backgroundColor: 'rgba(34, 197, 94, 0.16)',
    borderColor: 'rgba(34, 197, 94, 0.5)',
    color: '#22c55e',
  },
  verdictFlagged: {
    backgroundColor: 'rgba(245, 158, 11, 0.16)',
    borderColor: 'rgba(245, 158, 11, 0.55)',
    color: '#f59e0b',
  },
  compareGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '12px',
    padding: '14px',
    '@media (max-width: 1020px)': {
      gridTemplateColumns: '1fr',
    },
  },
  platformCell: {
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceStage,
    backgroundImage: praxisVars.panelGradient,
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: 0,
  },
  platformHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    paddingBottom: '7px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
  },
  noteInput: {
    height: '28px',
    flex: 1,
    minWidth: '200px',
    paddingInline: '10px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontSize: '12px',
  },
});

function KbdReviewDemo() {
  const { showKeyboardHints } = usePraxisBehavior();
  if (!showKeyboardHints) {
    return (
      <span style={{ fontSize: 12, color: 'var(--praxis-text-muted)', fontStyle: 'italic' }}>
        Hidden on Mobile (keyboard-only atom — not forced on touch)
      </span>
    );
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <PraxisKbd keys={['mod', 'k']} />
      <PraxisKbd keys={['shift', 'drag']} />
    </div>
  );
}

/**
 * Interactive stateful demo for every Ready/NEW Atom (Batch 1 + Batch 2 + Core 9) and clean Base fallback.
 * Used both inside 3-Platform Review Matrix and inside ComponentsPage Workbench.
 */
export function AtomInteractivePreview({
  record,
  variantTab,
}: {
  record: PraxisComponentRecord;
  variantTab?: string;
}) {
  const [textVal, setTextVal] = useState('Shader Layer 01');
  const [areaVal, setAreaVal] = useState('Cube.roughness = 0.25');
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);
  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [radioIdx, setRadioIdx] = useState(0);
  const [selectorIdx, setSelectorIdx] = useState(1);
  const [tabIdx, setTabIdx] = useState(0);
  const [segIdx, setSegIdx] = useState(0);
  const [crumbIdx, setCrumbIdx] = useState(2);
  const [sliderVal, setSliderVal] = useState(68);
  const [knobVal, setKnobVal] = useState(55);
  const [numVal, setNumVal] = useState(24);
  const [selectVal, setSelectVal] = useState('linear');
  const [anchorVal, setAnchorVal] = useState<AnchorPoint>('center');
  const [tokens, setTokens] = useState(['PBR', 'Roughness', 'Metal']);
  const [dialogStatus, setDialogStatus] = useState('Open');
  const [thumbRemoved, setThumbRemoved] = useState(false);
  const [appliedCount, setAppliedCount] = useState(0);

  switch (record.name) {
    // --- BATCH 1: Actions ---
    case 'IconButton':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <PraxisIconButton
            icon={<Plus size={15} />}
            ariaLabel="Add layer"
            variant="primary"
            shortcut={['mod', 'n']}
            onClick={() => setAppliedCount((c) => c + 1)}
          />
          <PraxisIconButton
            icon={<SlidersHorizontal size={15} />}
            ariaLabel="Properties"
            variant="secondary"
            shortcut="P"
            onClick={() => setAppliedCount((c) => c + 1)}
          />
          <PraxisIconButton
            icon={<Trash2 size={15} />}
            ariaLabel="Delete"
            variant="ghost"
            size="sm"
            onClick={() => setAppliedCount((c) => c + 1)}
          />
          {appliedCount > 0 && (
            <span style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
              {appliedCount}×
            </span>
          )}
        </div>
      );

    case 'ToggleButton':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <PraxisToggleButton
            label="Snap Grid"
            icon={<Grid3x3 size={13} />}
            pressed={toggleA}
            shortcut={['mod', 'g']}
            onChange={setToggleA}
          />
          <PraxisToggleButton
            label="Wireframe"
            icon={<Layers size={13} />}
            pressed={toggleB}
            onChange={setToggleB}
          />
        </div>
      );

    // --- BATCH 1: Inputs ---
    case 'TextInput':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <PraxisTextInput
            type="search"
            value={textVal}
            onChange={setTextVal}
            leadingIcon={<Search size={13} />}
            shortcut={['mod', 'k']}
            isInvalid={variantTab === 'Invalid'}
            placeholder="Search layers (clearable)..."
            ariaLabel="Layer name"
          />
          <PraxisTextInput
            value={textVal}
            onChange={setTextVal}
            onEnter={(v) => setTextVal(v.trim())}
            placeholder="Narrow field (no forced clear ×)"
            ariaLabel="Compact field"
          />
        </div>
      );

    case 'TextArea':
      return (
        <PraxisTextArea
          rows={2}
          value={areaVal}
          showCount
          onChange={setAreaVal}
          onSubmit={() => setAppliedCount((c) => c + 1)}
          placeholder="Unlimited Markdown notes by default..."
          ariaLabel="Shader snippet"
        />
      );

    case 'FieldLabel':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <PraxisFieldLabel
            label="Specular Intensity"
            inputID="specular-demo"
            isRequired
            labelIcon={<SlidersHorizontal size={12} />}
            labelTooltip="Controls physically-based dielectric highlight reflection."
            description="Clamped cleanly between 0% and 100% per shader pass."
            hint="0..100%"
          />
          <PraxisFieldLabel label="Material Tag" isOptional hint="ASCII" />
        </div>
      );

    case 'FieldStatus':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <PraxisFieldStatus tone="success" message="Contrast ratio AA/AAA passes (7.4:1)" />
          <PraxisFieldStatus tone="error" message="Token slug must be lowercase" />
        </div>
      );

    case 'InputGroupText':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <PraxisInputGroupText>https://</PraxisInputGroupText>
          <PraxisTextInput
            value={textVal}
            onChange={setTextVal}
            clearable={false}
            ariaLabel="Domain slug"
          />
          <PraxisInputGroupText>.ui</PraxisInputGroupText>
        </div>
      );

    // --- BATCH 1: Choices ---
    case 'CheckboxInput':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <PraxisCheckboxInput label="Double-click reset" checked={checkA} onChange={setCheckA} />
          <PraxisCheckboxInput
            label="Indeterminate batch"
            checked={checkB}
            indeterminate={!checkB}
            onChange={setCheckB}
          />
        </div>
      );

    case 'CheckboxListItem':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <PraxisCheckboxListItem
            label="Shift 10× Fine Scrub"
            description="Sub-pixel precision drag"
            checked={checkA}
            shortcut={['shift']}
            onChange={setCheckA}
          />
          <PraxisCheckboxListItem
            label="Subtle Grain Overlay"
            description="Applies .praxis-noise-subtle"
            checked={checkB}
            onChange={setCheckB}
          />
        </div>
      );

    case 'RadioListItem':
      return (
        <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <PraxisRadioListItem
            label="Perspective Camera"
            description="35mm lens viewport"
            badge="3D"
            checked={radioIdx === 0}
            onSelect={() => setRadioIdx(0)}
          />
          <PraxisRadioListItem
            label="Orthographic UV"
            description="Flat grid alignment"
            badge="2D"
            checked={radioIdx === 1}
            onSelect={() => setRadioIdx(1)}
          />
        </div>
      );

    case 'SelectorOption':
      return (
        <div role="listbox" style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[
            { label: 'Linear Ramp', desc: 'Uniform step rate', key: '1' },
            { label: 'Cubic Ease-In-Out', desc: 'Smooth studio curve', key: '2' },
            { label: 'M3 Expressive Spring', desc: 'Overshoot physics', key: '3' },
          ].map((opt, idx) => (
            <PraxisSelectorOption
              key={opt.label}
              label={opt.label}
              description={opt.desc}
              shortcut={['mod', opt.key]}
              isSelected={selectorIdx === idx}
              onSelect={() => setSelectorIdx(idx)}
            />
          ))}
        </div>
      );

    // --- BATCH 1: Navigation ---
    case 'Link':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <PraxisLink href="#docs">Astryx Tokens</PraxisLink>
          <PraxisLink href="https://github.com/facebook/astryx" external underline="always">
            Meta Upstream
          </PraxisLink>
        </div>
      );

    case 'Tab':
      return (
        <div
          role="tablist"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            borderBottom: '1px solid var(--praxis-border-subtle)',
            flexWrap: 'wrap',
          }}
        >
          {(['Inspect', 'Tokens', 'Diff'] as const).map((lbl, idx) => (
            <PraxisTab
              key={lbl}
              label={lbl}
              badge={idx === 1 ? 14 : undefined}
              isActive={tabIdx === idx}
              onClick={() => setTabIdx(idx)}
            />
          ))}
        </div>
      );

    case 'BreadcrumbItem':
      return (
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          {(['Praxis', 'Atoms', 'Breadcrumb'] as const).map((lbl, idx) => (
            <PraxisBreadcrumbItem
              key={lbl}
              label={lbl}
              isCurrent={crumbIdx === idx}
              showSeparator={idx < 2}
              onClick={() => setCrumbIdx(idx)}
            />
          ))}
        </nav>
      );

    case 'SegmentedControlItem':
      return (
        <div
          role="tablist"
          style={{
            display: 'inline-flex',
            gap: 2,
            padding: 3,
            borderRadius: 'var(--praxis-radius-control)',
            background: 'var(--praxis-surface-inset)',
            border: '1px solid var(--praxis-border-subtle)',
          }}
        >
          {(['RGB', 'HSL', 'OKLCH'] as const).map((lbl, idx) => (
            <PraxisSegmentedControlItem
              key={lbl}
              label={lbl}
              isActive={segIdx === idx}
              onClick={() => setSegIdx(idx)}
            />
          ))}
        </div>
      );

    // --- BATCH 2: Overlays & Menus ---
    case 'DialogHeader':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <PraxisDialogHeader
            title="Export Material Bundle"
            subtitle="Choose StyleX tokens + shader preset"
            onOpenChange={() => setDialogStatus((s) => (s === 'Open' ? 'Close pressed' : 'Open'))}
          />
          {dialogStatus !== 'Open' && (
            <div style={{ padding: '6px 14px', fontSize: 11, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
              State: {dialogStatus}
            </div>
          )}
        </div>
      );

    case 'DrawerHeader':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <PraxisDrawerHeader
            title="Layer Properties"
            subtitle="Scene Graph Inspector"
            onOpenChange={() => setDialogStatus((s) => (s === 'Open' ? 'Dismissed' : 'Open'))}
          />
        </div>
      );

    case 'DropdownMenuItem':
      return (
        <div
          role="menu"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '100%',
          }}
        >
          <PraxisDropdownMenuItem
            icon={<CopyPlus size={13} />}
            label="Duplicate Node"
            shortcut={['mod', 'd']}
            onClick={() => setAppliedCount((c) => c + 1)}
          />
          <PraxisDropdownMenuItem
            icon={<FolderOpen size={13} />}
            label="Reveal in Assets"
            onClick={() => setAppliedCount((c) => c + 1)}
          />
          <PraxisDropdownMenuItem
            icon={<Trash2 size={13} />}
            label="Delete Node"
            tone="destructive"
            shortcut={['del']}
            onClick={() => setAppliedCount((c) => c + 1)}
          />
        </div>
      );

    case 'DropdownMenuCheckboxItem':
      return (
        <div
          role="menu"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '100%',
          }}
        >
          <PraxisDropdownMenuCheckboxItem
            label="Show Axis Gizmo"
            checked={checkA}
            shortcut="G"
            onChange={setCheckA}
          />
          <PraxisDropdownMenuCheckboxItem
            label="Snap to Grid"
            checked={checkB}
            shortcut={['mod', 'g']}
            onChange={setCheckB}
          />
        </div>
      );

    case 'DropdownMenuRadioItem':
      return (
        <div
          role="menu"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '100%',
          }}
        >
          <PraxisDropdownMenuRadioItem
            label="Shaded Viewport"
            checked={radioIdx === 0}
            shortcut="1"
            onSelect={() => setRadioIdx(0)}
          />
          <PraxisDropdownMenuRadioItem
            label="Wireframe Overlay"
            checked={radioIdx === 1}
            shortcut="2"
            onSelect={() => setRadioIdx(1)}
          />
        </div>
      );

    case 'DropdownMenuDivider':
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: '100%',
          }}
        >
          <PraxisDropdownMenuItem label="Rename Layer" onClick={() => {}} />
          <PraxisDropdownMenuDivider label="Destructive" />
          <PraxisDropdownMenuItem label="Remove" tone="destructive" onClick={() => {}} />
        </div>
      );

    // --- BATCH 2: Feedback & Identity ---
    case 'Avatar':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PraxisAvatar
            name="Maya Lin"
            size="sm"
            status={<PraxisAvatarStatusDot status="online" size="sm" />}
          />
          <PraxisAvatar
            name="Kenji Sato"
            size="md"
            status={<PraxisAvatarStatusDot status="away" />}
          />
          <PraxisAvatar name="EaZY Studio" size="lg" />
        </div>
      );

    case 'AvatarStatusDot':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {(['online', 'busy', 'away', 'offline'] as const).map((s) => (
            <div key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <PraxisAvatarStatusDot status={s} />
              <span style={{ fontSize: 11.5, color: 'var(--praxis-text-secondary)', textTransform: 'capitalize' }}>
                {s}
              </span>
            </div>
          ))}
        </div>
      );

    case 'Badge':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <PraxisBadge label="Active" variant="success" />
          <PraxisBadge label="Beta" variant="info" />
          <PraxisBadge label="Deprecated" variant="warning" />
          <PraxisBadge label="Error" variant="error" />
        </div>
      );

    case 'StatusDot':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <PraxisStatusDot status="success" label="Synced" />
          <PraxisStatusDot status="warning" label="Stale" />
          <PraxisStatusDot status="error" label="Failed" />
        </div>
      );

    case 'Spinner':
      if (variantTab === 'Path Trace') {
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <PraxisSpinner variant="trace" size="sm" />
            <PraxisSpinner variant="trace" size="md" label="Tracing geometry..." />
          </div>
        );
      }
      if (variantTab === 'Ring') {
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <PraxisSpinner size="sm" />
            <PraxisSpinner size="md" label="Compiling shaders..." />
          </div>
        );
      }
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <PraxisSpinner size="md" label="Ring" />
          <PraxisSpinner variant="trace" size="md" label="Path trace" />
        </div>
      );

    case 'Skeleton':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
          <PraxisSkeleton variant="circle" width={36} height={36} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
            <PraxisSkeleton variant="text" width="75%" />
            <PraxisSkeleton variant="text" width="48%" />
          </div>
        </div>
      );

    case 'Token':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {tokens.map((t, i) => (
            <PraxisToken
              key={t}
              label={t}
              color={i === 0 ? 'blue' : i === 1 ? 'green' : 'default'}
              onRemove={() => setTokens((prev) => prev.filter((item) => item !== t))}
            />
          ))}
          {tokens.length === 0 && (
            <PraxisButton
              label="Restore tokens"
              variant="ghost"
              onClick={() => setTokens(['PBR', 'Roughness', 'Metal'])}
            />
          )}
        </div>
      );

    case 'InfoTip':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Double-click reset gesture
          </span>
          <PraxisInfoTip
            label="Reset gesture info"
            content="Desktop resets on Double-click or Alt+Click. Mobile resets on fast double-tap (<300ms)."
          />
        </div>
      );

    case 'Thumbnail':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {!thumbRemoved ? (
            <PraxisThumbnail
              size={58}
              label="albedo_map.png"
              onRemove={() => setThumbRemoved(true)}
            />
          ) : (
            <PraxisButton
              label="Restore"
              variant="secondary"
              onClick={() => setThumbRemoved(false)}
            />
          )}
          <PraxisThumbnail size={58} isLoading label="Uploading" />
        </div>
      );

    // --- CORE 9 Ready Atoms ---
    case 'Button':
      return (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <PraxisButton label="Apply" variant="primary" shortcut={['mod', 'enter']} touchHint="Tap" />
          <PraxisButton label="Reset" variant="secondary" />
        </div>
      );

    case 'Slider':
      return <PraxisSlider label="Opacity" value={sliderVal} defaultValue={68} onChange={setSliderVal} />;

    case 'Switch':
      return <PraxisSwitch label="Snap Bounds" checked={toggleA} onChange={setToggleA} />;

    case 'Kbd':
      return <KbdReviewDemo />;

    case 'NumberInput':
    case 'ScrubNumberField':
      return (
        <div style={{ maxWidth: 160 }}>
          <ScrubNumberField axis="X" unit="cm" value={numVal} defaultValue={24} onChange={setNumVal} />
        </div>
      );

    case 'Select':
      return (
        <PraxisSelect
          value={selectVal}
          onChange={setSelectVal}
          options={[
            { value: 'linear', label: 'Linear Ease' },
            { value: 'cubic', label: 'Cubic Bezier' },
            { value: 'spring', label: 'M3 Spring' },
          ]}
        />
      );

    case 'RotaryKnob':
      return <RotaryKnob label="Gain" value={knobVal} defaultValue={55} size={46} onChange={setKnobVal} />;

    case 'AnchorGrid':
      return <AnchorGrid value={anchorVal} onChange={setAnchorVal} />;

    // --- BATCH 3: Typography, Display & Layout ---
    case 'Heading':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <PraxisHeading level={3}>Praxis Studio Header</PraxisHeading>
          <PraxisHeading level={5} color="secondary">
            Sub-section heading (h5)
          </PraxisHeading>
        </div>
      );

    case 'Text':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <PraxisText size="sm">Standard inspector label text (sm)</PraxisText>
          <PraxisText size="xs" color="muted" tabularNums>
            Compact metadata &amp; hint caption (xs · 11px)
          </PraxisText>
          <PraxisText type="code" size="xs" color="accent">
            praxisVars.panelGradient
          </PraxisText>
        </div>
      );

    case 'Code':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <PraxisCode copyable>pnpm build:packages</PraxisCode>
          <PraxisCode>size="xs"</PraxisCode>
        </div>
      );

    case 'Blockquote':
      return (
        <PraxisBlockquote cite="Praxis Behavioral Spec">
          Controls enact native ergonomics—double-click to reset and Shift-drag for 10× precision.
        </PraxisBlockquote>
      );

    case 'Citation':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5 }}>
          <span>Meta Astryx atomic design foundation</span>
          <PraxisCitation
            index={1}
            source="Meta Astryx Core v0.7.17 + StyleX 0.19"
            href="https://github.com/facebook/astryx"
          />
        </div>
      );

    case 'Icon':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <PraxisIcon icon={<Layers size={16} />} tone="primary" label="Layers" />
          <PraxisIcon icon={<Palette size={16} />} tone="accent" label="Palette" />
          <PraxisIcon icon={<Check size={16} />} tone="success" label="Verified" />
        </div>
      );

    case 'NavIcon':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <PraxisNavIcon
            icon={<Home size={16} />}
            label="Library"
            isActive={radioIdx === 0}
            onClick={() => setRadioIdx(0)}
          />
          <PraxisNavIcon
            icon={<Layers size={16} />}
            label="Layers"
            badge={4}
            isActive={radioIdx === 1}
            onClick={() => setRadioIdx(1)}
          />
        </div>
      );

    case 'Item':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
          <PraxisItem
            leading={<Layers size={14} />}
            title="Primary Albedo Pass"
            subtitle="2048×2048 · RGBA16F"
            trailing={<PraxisBadge label="Active" tone="success" />}
            isSelected={radioIdx === 0}
            onClick={() => setRadioIdx(0)}
          />
          <PraxisItem
            leading={<Palette size={14} />}
            title="Specular Lut Map"
            subtitle="512×512 · sRGB"
            isSelected={radioIdx === 1}
            onClick={() => setRadioIdx(1)}
          />
        </div>
      );

    case 'Step':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <PraxisStep index={1} label="Tokens" status="completed" />
          <PraxisStep index={2} label="Atoms" status="active" />
          <PraxisStep index={3} label="Publish" status="upcoming" />
        </div>
      );

    case 'Timer':
      return <PraxisTimer initialSeconds={42} label="Render" />;

    case 'Timestamp':
      return <PraxisTimestamp date="2026-12-13T13:30:00Z" relativeLabel="2m ago (click)" />;

    case 'Divider':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
          <PraxisDivider />
          <PraxisDivider label="Material Overrides" />
        </div>
      );

    case 'AspectRatio':
      return (
        <div style={{ maxWidth: 160 }}>
          <PraxisAspectRatio ratio={16 / 9}>
            <span style={{ fontSize: 11, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
              16 : 9 Viewport
            </span>
          </PraxisAspectRatio>
        </div>
      );

    case 'Center':
      return (
        <div style={{ border: '1px dashed var(--praxis-border-subtle)', borderRadius: 6, width: '100%' }}>
          <PraxisCenter minHeight={52}>
            <PraxisBadge label="Centered Child" tone="info" />
          </PraxisCenter>
        </div>
      );

    case 'VisuallyHidden':
      return <PraxisVisuallyHidden debugReveal>Jump to main inspector</PraxisVisuallyHidden>;

    default:
      return (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 'var(--praxis-radius-inner)',
            border: '1px dashed var(--praxis-border-subtle)',
            fontSize: 11.5,
            fontFamily: 'var(--praxis-font-mono)',
            color: 'var(--praxis-text-muted)',
          }}
        >
          {record.name} ({record.category})
        </div>
      );
  }
}

function PlatformTraitCaption({ record }: { record: PraxisComponentRecord }) {
  const { basePlatform } = usePraxisBehavior();
  const note =
    basePlatform === 'mobile'
      ? record.behavioralNotes.mobile
      : basePlatform === 'desktop'
        ? record.behavioralNotes.desktop
        : record.behavioralNotes.web;
  return (
    <div style={{ fontSize: 11, lineHeight: 1.4, color: 'var(--praxis-text-muted)' }}>{note}</div>
  );
}

export interface AtomReviewMatrixProps {
  onInspectInWorkbench: (name: string) => void;
}

/**
 * 3-Platform Side-by-Side Manual Review Matrix for Atoms:
 * Inspect Desktop (Fluent 2), Mobile (M3 Expressive), and Web (Toolcraft × shadcn) live in one view,
 * approve/flag each atom locally, and copy review notes in 1 click.
 */
export function AtomReviewMatrix({ onInspectInWorkbench }: AtomReviewMatrixProps) {
  const { colorMode } = usePraxisBehavior();
  const [bucket, setBucket] = useState<ReviewBucket>('batch3');
  const [verdictFilter, setVerdictFilter] = useState<'all' | ReviewVerdict>('all');
  const [query, setQuery] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [reviews, setReviews] = useState<Record<string, AtomReviewEntry>>(() => {
    try {
      const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, AtomReviewEntry>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage quota errors
    }
  }, [reviews]);

  const allAtoms = useMemo(
    () => PRAXIS_COMPONENT_REGISTRY.filter((c) => c.atomicLevel === 'atom'),
    [],
  );

  const visibleAtoms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allAtoms.filter((a) => {
      if (bucket === 'batch3' && !BATCH_3_ATOM_NAMES.has(a.name)) return false;
      if (bucket === 'batch2' && !BATCH_2_ATOM_NAMES.has(a.name)) return false;
      if (bucket === 'batch1' && !BATCH_1_ATOM_NAMES.has(a.name)) return false;
      if (bucket === 'core' && !CORE_ATOM_NAMES.has(a.name)) return false;
      const verdict = reviews[a.name]?.verdict ?? 'unreviewed';
      if (verdictFilter !== 'all' && verdict !== verdictFilter) return false;
      if (q && !a.name.toLowerCase().includes(q) && !a.summary.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allAtoms, bucket, verdictFilter, query, reviews]);

  const counts = useMemo(() => {
    let approved = 0;
    let flagged = 0;
    for (const a of allAtoms) {
      const v = reviews[a.name]?.verdict;
      if (v === 'approved') approved += 1;
      else if (v === 'flagged') flagged += 1;
    }
    return { approved, flagged, total: allAtoms.length };
  }, [allAtoms, reviews]);

  const setVerdict = (name: string, next: ReviewVerdict) => {
    setReviews((prev) => {
      const existing = prev[name];
      const toggled = existing?.verdict === next ? 'unreviewed' : next;
      return {
        ...prev,
        [name]: { ...existing, verdict: toggled },
      };
    });
  };

  const setNote = (name: string, note: string) => {
    setReviews((prev) => ({
      ...prev,
      [name]: { verdict: prev[name]?.verdict ?? 'flagged', note },
    }));
  };

  const copyReviewSummary = () => {
    const lines = allAtoms
      .filter((a) => reviews[a.name]?.verdict === 'flagged' || reviews[a.name]?.note)
      .map((a) => `- ${a.name}: ${reviews[a.name]?.note || 'Needs refinement'}`);
    const payload =
      lines.length > 0
        ? `Praxis Atom Review Notes:\n${lines.join('\n')}`
        : `Praxis Atom Review: ${counts.approved}/${counts.total} approved, 0 flagged.`;
    navigator.clipboard?.writeText(payload);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 1500);
  };

  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.toolbar)}>
        <div {...stylex.props(styles.tabsRow)}>
          {(
            [
              { id: 'batch3', label: 'Batch 3: Typography, Display & Layout (15)' },
              { id: 'batch2', label: 'Batch 2: Overlays, Menus & Feedback (15)' },
              { id: 'batch1', label: 'Batch 1: Action, Input, Choice & Nav (15)' },
              { id: 'core', label: 'Core Studio Atoms (9)' },
              { id: 'all', label: `All 54 Ready Atoms (${allAtoms.length})` },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBucket(b.id)}
              {...stylex.props(styles.tabPill, bucket === b.id && styles.tabPillActive)}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div {...stylex.props(styles.metaRow)}>
          <span style={{ color: '#22c55e', fontWeight: 700 }}>Approved: {counts.approved}</span>
          <span style={{ color: '#f59e0b', fontWeight: 700 }}>Flagged: {counts.flagged}</span>
          <button type="button" onClick={copyReviewSummary} {...stylex.props(styles.verdictBtn)}>
            {copiedSummary ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedSummary ? 'Copied Notes' : 'Copy Review Notes'}</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'all', label: 'All Verdicts' },
              { id: 'unreviewed', label: 'Unreviewed' },
              { id: 'approved', label: 'Approved' },
              { id: 'flagged', label: 'Flagged' },
            ] as const
          ).map((vf) => (
            <button
              key={vf.id}
              type="button"
              onClick={() => setVerdictFilter(vf.id)}
              {...stylex.props(styles.verdictBtn, verdictFilter === vf.id && styles.tabPillActive)}
            >
              {vf.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter atoms in review..."
          aria-label="Filter atoms in review"
          {...stylex.props(styles.noteInput)}
          style={{ flex: '0 1 240px' }}
        />
      </div>

      {visibleAtoms.map((atom, index) => {
        const entry = reviews[atom.name] ?? { verdict: 'unreviewed' as ReviewVerdict };
        const isBatch3 = BATCH_3_ATOM_NAMES.has(atom.name);
        const isBatch2 = BATCH_2_ATOM_NAMES.has(atom.name);
        const isBatch1 = BATCH_1_ATOM_NAMES.has(atom.name);
        const batchBadge = isBatch3
          ? 'BATCH 3'
          : isBatch2
            ? 'BATCH 2'
            : isBatch1
              ? 'BATCH 1'
              : 'CORE READY';

        return (
          <section
            key={atom.name}
            {...stylex.props(
              styles.card,
              entry.verdict === 'approved' && styles.cardApproved,
              entry.verdict === 'flagged' && styles.cardFlagged,
            )}
          >
            <div {...stylex.props(styles.cardHeader)}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                    #{index + 1}
                  </span>
                  <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>{atom.name}</h3>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'var(--praxis-font-mono)',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 9999,
                      background:
                        isBatch1 || isBatch2 || isBatch3
                          ? 'var(--praxis-accent-soft)'
                          : 'var(--praxis-surface-inset)',
                      color:
                        isBatch1 || isBatch2 || isBatch3
                          ? 'var(--praxis-accent-primary)'
                          : 'var(--praxis-text-secondary)',
                    }}
                  >
                    {batchBadge}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--praxis-text-secondary)' }}>{atom.summary}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setVerdict(atom.name, 'approved')}
                  {...stylex.props(
                    styles.verdictBtn,
                    entry.verdict === 'approved' && styles.verdictApproved,
                  )}
                >
                  <Check size={12} />
                  <span>Approve</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVerdict(atom.name, 'flagged')}
                  {...stylex.props(
                    styles.verdictBtn,
                    entry.verdict === 'flagged' && styles.verdictFlagged,
                  )}
                >
                  <Flag size={12} />
                  <span>Flag</span>
                </button>
                <button
                  type="button"
                  onClick={() => onInspectInWorkbench(atom.name)}
                  {...stylex.props(styles.verdictBtn)}
                >
                  <span>Workbench</span>
                  <ArrowUpRight size={12} />
                </button>
              </div>
            </div>

            {entry.verdict === 'flagged' && (
              <div
                style={{
                  padding: '8px 16px',
                  borderBottom: '1px solid var(--praxis-border-subtle)',
                  background: 'rgba(245, 158, 11, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 11.5, fontWeight: 600, color: '#f59e0b' }}>Review Note:</span>
                <input
                  type="text"
                  value={entry.note ?? ''}
                  onChange={(e) => setNote(atom.name, e.target.value)}
                  placeholder="What should change on Desktop / Mobile / Web?"
                  {...stylex.props(styles.noteInput)}
                />
              </div>
            )}

            <div {...stylex.props(styles.compareGrid)}>
              {(
                [
                  { id: 'desktop', label: 'Desktop', sub: 'Fluent 2 × Glass' },
                  { id: 'mobile', label: 'Mobile', sub: 'M3 Expressive' },
                  { id: 'web', label: 'Web', sub: 'Toolcraft × shadcn' },
                ] as const
              ).map((col) => (
                <PraxisProvider key={col.id} platform={col.id} colorMode={colorMode}>
                  <div {...stylex.props(styles.platformCell)}>
                    <div {...stylex.props(styles.platformHead)}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--praxis-text-primary)' }}>
                        {col.label}
                      </span>
                      <span style={{ fontSize: 10.5, fontFamily: 'var(--praxis-font-mono)', color: 'var(--praxis-text-muted)' }}>
                        {col.sub}
                      </span>
                    </div>
                    <div style={{ minHeight: 54, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <ErrorBoundary resetKey={`${atom.name}-${col.id}-${colorMode}`}>
                        <AtomInteractivePreview record={atom} />
                      </ErrorBoundary>
                    </div>
                    <PlatformTraitCaption record={atom} />
                  </div>
                </PraxisProvider>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
