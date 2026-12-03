import {
  ASTRYX_COMPONENT_CATALOG,
  type AstryxCatalogCategory,
} from './astryxCatalog.generated.ts';

export type PraxisReadinessStatus = 'ready' | 'new' | 'base';

export type ComponentCategory = AstryxCatalogCategory | 'Praxis Studio & Tactile';

export interface ComponentRelationships {
  morphsTo?: string[];
  composedOf?: string[];
  usedIn?: string[];
  extendsAstryx?: string;
}

export interface BehavioralNotes {
  desktop: string;
  mobile: string;
  web: string;
}

export interface PraxisComponentRecord {
  name: string;
  importPath: string;
  praxisImportPath: string;
  category: ComponentCategory;
  status: PraxisReadinessStatus;
  summary: string;
  behavioralNotes: BehavioralNotes;
  relationships: ComponentRelationships;
}

interface PraxisOverrideMeta {
  status: 'ready' | 'new';
  category?: ComponentCategory;
  praxisExportName?: string;
  summary: string;
  behavioralNotes: BehavioralNotes;
  relationships: ComponentRelationships;
}

const PRAXIS_OVERRIDES: Record<string, PraxisOverrideMeta> = {
  Button: {
    status: 'ready',
    praxisExportName: 'PraxisButton',
    summary:
      'Adaptive action button: flat Windows Fluent 2 padding on Desktop, M3 Expressive pills on Mobile, monochrome precision on Web.',
    behavioralNotes: {
      desktop: 'Flat Windows Fluent 2 button (32px height, 14px padding, 4px corners) + inline <Kbd> badge.',
      mobile: '44px+ M3 Expressive pill button with fractalNoise grain and spring morph feedback.',
      web: '32px crisp monochrome primary / hairline secondary adapting to touch or shortcuts.',
    },
    relationships: {
      extendsAstryx: 'Button',
      composedOf: ['Kbd'],
      usedIn: ['AdaptiveCommandSurface'],
    },
  },
  Select: {
    status: 'ready',
    praxisExportName: 'PraxisSelect',
    summary:
      'Single-line StyleX dropdown selector with portaled viewport-clamped popover, active check indicator, and keyboard arrow navigation.',
    behavioralNotes: {
      desktop: 'Fluent 2 crisp 4px control with ChevronDown alignment and keyboard cycling.',
      mobile: 'Touch-friendly portaled menu with prominent selected option highlight.',
      web: 'Zero-wrap label truncation with clean portaled list matching active theme tokens.',
    },
    relationships: {
      extendsAstryx: 'Select',
      usedIn: ['ColorPicker', 'GradientPicker', 'FontPicker'],
    },
  },
  Slider: {
    status: 'ready',
    praxisExportName: 'PraxisSlider',
    summary:
      'Single/dual-range parameter slider with tick marks, Mobile sinusoidal wave track, inline ScrubNumberField readout, Shift 10× fine scrub, and double-click to reset.',
    behavioralNotes: {
      desktop: 'Precision studio rail with circular specular glass thumb, Shift+Drag 0.1× scrubbing & 2×-click reset.',
      mobile: 'Expressive 14px M3 track with vertical gap pill thumb (or harmonic wave) & double-tap reset.',
      web: '2px Toolcraft rail with 8×14px vertical bar handle, dual-thumb range, and bipolar center mode.',
    },
    relationships: {
      extendsAstryx: 'Slider',
      morphsTo: ['RotaryKnob', 'ScrubNumberField'],
      composedOf: ['ScrubNumberField'],
      usedIn: ['ColorSwatchPicker', 'ChannelMixer'],
    },
  },
  Switch: {
    status: 'ready',
    praxisExportName: 'PraxisSwitch',
    summary: 'Platform-adaptive binary toggle morphing from rectangular Desktop Fluent 2 switch to Material You spring capsule.',
    behavioralNotes: {
      desktop: 'Compact 36×18px rectangular Fluent 2 toggle with crisp 2px thumb.',
      mobile: '52×32px rounded pill switch with tactile expanding thumb + check mark.',
      web: '36×20px crisp capsule switch.',
    },
    relationships: {
      extendsAstryx: 'Switch',
    },
  },
  SegmentedControl: {
    status: 'ready',
    praxisExportName: 'PraxisSegmented',
    summary: 'Mode & attribute tab selector (Basic / Color / Reflectence on Desktop; icon pills on Mobile).',
    behavioralNotes: {
      desktop: 'Tight 24px inspector tab strip matching C4D/Blender attribute headers.',
      mobile: '36px+ rounded icon-first segmented pill bar.',
      web: 'Balanced studio tab selector with crisp elevated active pill.',
    },
    relationships: {
      extendsAstryx: 'SegmentedControl',
      usedIn: ['ChannelMixer'],
    },
  },
  Kbd: {
    status: 'ready',
    praxisExportName: 'PraxisKbd',
    summary: 'Context-aware keyboard shortcut cap that auto-adapts or hides on touch-only Mobile viewports.',
    behavioralNotes: {
      desktop: 'Renders crisp monospace keycaps (Ctrl+↵, Shift, Alt+Click).',
      mobile: 'Hides keyboard clutter or transforms into a compact touch-gesture pill.',
      web: 'Shown on fine-pointer wide viewports; hidden when inheriting Mobile touch rules.',
    },
    relationships: {
      extendsAstryx: 'Kbd',
      usedIn: ['Button', 'AdaptiveCommandSurface'],
    },
  },
  Dialog: {
    status: 'ready',
    praxisExportName: 'PraxisAdaptiveDialog',
    summary: 'Unified overlay container that morphs from a centered Desktop window to a thumb-reachable Mobile BottomSheet.',
    behavioralNotes: {
      desktop: 'Centered floating window with backdrop blur and Escape dismissal.',
      mobile: 'Bottom-anchored sheet with drag handle and swipe-friendly target height.',
      web: 'Floating modal on wide screens; bottom sheet when viewport is compact or coarse-touch.',
    },
    relationships: {
      extendsAstryx: 'Dialog',
      morphsTo: ['BottomSheet'],
    },
  },
  BottomSheet: {
    status: 'ready',
    praxisExportName: 'PraxisAdaptiveDialog',
    summary: 'Mobile-native sheet behavior paired directly with Dialog via PraxisAdaptiveDialog.',
    behavioralNotes: {
      desktop: 'Promoted to floating Dialog on Desktop.',
      mobile: 'Primary modal presentation with drag handle and tactile noise surface.',
      web: 'Activates automatically on compact touch viewports.',
    },
    relationships: {
      extendsAstryx: 'BottomSheet',
      morphsTo: ['Dialog'],
    },
  },
  Card: {
    status: 'ready',
    praxisExportName: 'InspectorPanel',
    summary: 'Extended as optional Praxis InspectorPanel container with header Reset (↺) and collapsible drawer. All Praxis controls also render standalone without headers.',
    behavioralNotes: {
      desktop: 'Compact 7px-radius docked panel with hairline borders.',
      mobile: '22px-radius frosted ceramic card with optional fractalNoise texture.',
      web: '12px-radius matte obsidian/paper panel container.',
    },
    relationships: {
      extendsAstryx: 'Card',
      morphsTo: ['InspectorPanel'],
    },
  },
  CommandPalette: {
    status: 'ready',
    praxisExportName: 'AdaptiveCommandSurface',
    summary: 'Evolved alongside ChatLayout into AdaptiveCommandSurface for Desktop scripting vs Mobile AI Command Bar.',
    behavioralNotes: {
      desktop: 'Full keyboard-driven palette & docked script/AI split.',
      mobile: 'Surfaces as a 1/4-screen AI intent bar with quick chips.',
      web: 'Responsive command surface inheriting Desktop or Mobile ergonomics.',
    },
    relationships: {
      extendsAstryx: 'CommandPalette',
      morphsTo: ['AdaptiveCommandSurface', 'ChatLayout'],
    },
  },
  ChatLayout: {
    status: 'ready',
    praxisExportName: 'AdaptiveCommandSurface',
    summary: 'Integrated as the AI copilot surface inside AdaptiveCommandSurface across platforms.',
    behavioralNotes: {
      desktop: 'Companion pane beside the full Script Editor.',
      mobile: 'Primary 1/4-screen interface abstracting complex scripting away.',
      web: 'Dual-pane on foldable/wide screens, quarter-sheet on compact screens.',
    },
    relationships: {
      extendsAstryx: 'ChatLayout',
      morphsTo: ['AdaptiveCommandSurface', 'CommandPalette'],
    },
  },
  NumberInput: {
    status: 'ready',
    praxisExportName: 'ScrubNumberField',
    summary: 'Upgraded into atomic ScrubNumberField with horizontal body scrub + double-click reset and vertical unit-handle scrub.',
    behavioralNotes: {
      desktop: '26px compact X/Y/Z axis field with horizontal body scrub, click-to-edit, and vertical unit scrub.',
      mobile: '36px+ touch-friendly numeric field & double-tap body reset.',
      web: 'Seamless keyboard entry + dual-axis pointer scrubbing.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      morphsTo: ['ScrubNumberField'],
    },
  },
};

const PRAXIS_NEW_COMPONENTS: PraxisComponentRecord[] = [
  {
    name: 'RotaryKnob',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Brushed-metallic noise dial with radial indicator dots. Supports vertical scrub, Shift fine-tune, and double-click reset.',
    behavioralNotes: {
      desktop: 'Vertical drag + Shift 0.1× fine adjustment + double-click / Alt+Click reset.',
      mobile: '68px+ touch dial with multi-touch capture & double-tap reset.',
      web: 'Adapts dial size and glow ring based on pointer precision.',
    },
    relationships: {
      morphsTo: ['Slider', 'ScrubNumberField'],
    },
  },
  {
    name: 'VectorPad',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '2D micro-dot coordinate pad with crosshair axes. Drag across X/Y [-1, 1] and double-click to center at (0, 0).',
    behavioralNotes: {
      desktop: 'Crosshair cursor, Shift 0.2× damping, double-click to center.',
      mobile: 'Finger-friendly dot matrix surface with double-tap center reset.',
      web: 'Matte obsidian inset pad with crisp puck ring.',
    },
    relationships: {
      morphsTo: ['ScrubNumberField', 'Slider'],
    },
  },
  {
    name: 'InspectorPanel',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Optional collapsible studio wrapper card with header Reset (↺) button and selectable noise/dot-matrix surfaces. Controls work standalone without it.',
    behavioralNotes: {
      desktop: 'Tight 7px corners, 1px hairline border, compact 10px padding.',
      mobile: '22px squircle surface with optional fractalNoise grain & 34px touch buttons.',
      web: '12px clean panel container accepting any standalone control as children.',
    },
    relationships: {
      extendsAstryx: 'Card',
    },
  },
  {
    name: 'ScrubNumberField',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Atomic numeric scrub primitive used across all numeric fields: drag body left/right (with double-click reset & single-click edit), or drag the right unit slot up/down (without double-click reset).',
    behavioralNotes: {
      desktop: 'Body: ew-resize + Shift 0.1× + dblclick reset + click edit; Unit cap: ns-resize vertical scrub.',
      mobile: '36px+ touch height with double-tap body reset and direct numeric keypad entry.',
      web: 'Powers Slider readouts, GradientPicker, ColorPicker, RangeInput, and FontPicker.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      usedIn: ['Slider', 'GradientPicker', 'ColorPicker', 'RangeInput', 'FontPicker'],
    },
  },
  {
    name: 'ColorSwatchPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Cross-platform color selector that morphs from Mobile dot carousel to Web #HEX pills to Desktop RGB sliders + summonable Color Wheel.',
    behavioralNotes: {
      desktop: 'Compact gradient RGB sliders + swatch trigger (summons Color Wheel) + #HEX readout.',
      mobile: 'Scrollable circular dots with < / > navigation arrows.',
      web: '2-column #HEX pill swatch cards with active outline.',
    },
    relationships: {
      composedOf: ['Slider', 'ColorPicker'],
    },
  },
  {
    name: 'AdaptiveCommandSurface',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Enacts behavioral UI abstraction: full Script Editor + AI Copilot on Desktop, 1/4-screen AI Command Bar on Mobile, and hinge-split on Foldable.',
    behavioralNotes: {
      desktop: 'Full docked Script Editor + AI Copilot + Ctrl+Enter Run shortcut.',
      mobile: 'Abstracts heavy script editor behind secondary drawer; leads with 1/4-screen AI Command Bar.',
      web: 'Inherits Desktop split on wide screens; AI-first drawer on compact/foldable posture.',
    },
    relationships: {
      extendsAstryx: 'CommandPalette',
      morphsTo: ['ChatLayout'],
      composedOf: ['Button', 'Kbd'],
    },
  },
  {
    name: 'CurveEditor',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade RGB/Single tone curve editor with Smooth (monotone Hermite) vs Linear toggle, presets, and full keyboard nudging.',
    behavioralNotes: {
      desktop: 'Precision crosshair curve canvas, Shift 0.2× fine point drag, Arrow/Delete keyboard editing.',
      mobile: 'Larger touch handles, tap-to-insert points, quick Linear/Smooth pill toggle.',
      web: 'Supports RGB + R/G/B ghost curves and accessible SVG slider roles.',
    },
    relationships: {},
  },
  {
    name: 'GradientPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade Linear/Radial/Conic gradient builder with perched stop pins above the checkerboard track, atomic ScrubNumberFields, and Color Wheel triggers.',
    behavioralNotes: {
      desktop: 'Floating pin badges above bar, joined [Swatch+Hex | Opacity %] InputGroups, Angle ° scrubber.',
      mobile: 'Touch-friendly gradient bar & expandable stop inspector.',
      web: 'Real-time CSS gradient preview with click-to-insert & double-click pin removal.',
    },
    relationships: {
      composedOf: ['ColorPicker', 'ScrubNumberField'],
    },
  },
  {
    name: 'ColorPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade Color Wheel & 2D SV Square picker with HSV-preserving boundary drags, rainbow Hue/Alpha sliders, HEX/RGB/HSL ScrubNumberFields, and EyeDropper.',
    behavioralNotes: {
      desktop: 'Hue-preserving SV/Wheel drag, atomic ScrubNumberFields for Opacity/RGB/HSL, EyeDropper API.',
      mobile: 'Touch-captured wheel/square surfaces + portal popover adapting to BottomSheet.',
      web: 'Buffered HEX entry + WCAG accessible slider roles with checkerboard alpha track.',
    },
    relationships: {
      morphsTo: ['ColorPalette', 'ColorSwatchPicker'],
      composedOf: ['ScrubNumberField'],
      usedIn: ['GradientPicker', 'ColorSwatchPicker', 'FontPicker'],
    },
  },
  {
    name: 'ColorPalette',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '5×5 studio hue bank with double-ring active outline paired beside a hairline divider and 11-step discrete vertical shade rail (Toolcraft PaletteControlView).',
    behavioralNotes: {
      desktop: '26px circular swatches with outer double ring & 20px vertical discrete shade rail.',
      mobile: '30px+ touch swatches and finger-friendly shade rail.',
      web: 'Keyboard ArrowUp/Down shade stepping + live hex readout.',
    },
    relationships: {
      morphsTo: ['ColorPicker', 'ColorSwatchPicker'],
    },
  },
  {
    name: 'AnchorGrid',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '3×3 transform origin and alignment grid modeled on Toolcraft AnchorGridControl with 36px cells and arrow-key radiogroup navigation.',
    behavioralNotes: {
      desktop: 'Full-width 3-column cell grid with emphasized border & scaling center dot.',
      mobile: 'Expanded 44px touch cells.',
      web: 'Full keyboard arrow-key radiogroup navigation.',
    },
    relationships: {},
  },
  {
    name: 'ChannelMixer',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade R/G/B output channel mixer with 3 bipolar (-200% to +200%) source sliders and per-channel identity reset.',
    behavioralNotes: {
      desktop: 'Compact R/G/B segmented selector + 3 bipolar percentage sliders with Shift 0.1× precision.',
      mobile: 'Touch-friendly segmented pills and thick M3 sliders.',
      web: 'Live input→output matrix preview strip.',
    },
    relationships: {
      composedOf: ['SegmentedControl', 'Slider'],
    },
  },
  {
    name: 'RangeInput',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade dual start/end numeric range control built on atomic ScrubNumberFields with compact and full-width layouts.',
    behavioralNotes: {
      desktop: 'Compact inline pair or full-width stacked start/end scrub fields.',
      mobile: 'Touch-sized paired inputs with automatic min<=max clamping.',
      web: 'Supports horizontal body scrub, vertical unit scrub, and double-click reset.',
    },
    relationships: {
      composedOf: ['ScrubNumberField'],
    },
  },
  {
    name: 'FontPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade typography control with typeface selector, weight, atomic Size (px) ScrubNumberField, case transform, Color Wheel trigger, and specimen preview.',
    behavioralNotes: {
      desktop: 'Dense inspector layout with live ScrubNumberField size & opacity scrubbing.',
      mobile: 'Responsive stacked controls with touch-accessible native selectors.',
      web: 'Real-time rendered specimen bar reflecting family, weight, case, color & opacity.',
    },
    relationships: {
      composedOf: ['ScrubNumberField', 'ColorPicker'],
    },
  },
  {
    name: 'FileDrop',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade drag-and-drop media and 3D texture uploader with image thumbnail preview and instant sample presets.',
    behavioralNotes: {
      desktop: 'Drag-and-drop target with active drop highlight and file browser trigger.',
      mobile: 'Full-width tap-to-upload card with quick asset chips.',
      web: 'Displays instant image preview + clear/replace controls.',
    },
    relationships: {},
  },
  {
    name: 'ColorHarmonyPad',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Orbital 3-node X/Y color harmony picker with Auto/Light/Dark modes, ultra-fine micro-grid, coupled Primary/Secondary/Tertiary orbs, and RotaryKnob noise control.',
    behavioralNotes: {
      desktop: 'Drag any orb across the micro-grid to sculpt coupled X/Y color harmonies.',
      mobile: 'Touch-friendly orbital dots, scrollbar-free hue carousel, and wave + noise controls.',
      web: 'Click Primary/Secondary/Tertiary swatches to copy hex codes instantly.',
    },
    relationships: {
      composedOf: ['Slider', 'RotaryKnob'],
    },
  },
];

const astryxRecords: PraxisComponentRecord[] = ASTRYX_COMPONENT_CATALOG.map((entry) => {
  const override = PRAXIS_OVERRIDES[entry.name];
  if (override) {
    return {
      name: entry.name,
      importPath: entry.importPath,
      praxisImportPath: '@praxis/core',
      category: override.category ?? entry.category,
      status: override.status,
      summary: override.summary,
      behavioralNotes: override.behavioralNotes,
      relationships: override.relationships,
    };
  }

  return {
    name: entry.name,
    importPath: entry.importPath,
    praxisImportPath: '@praxis/core/astryx-all',
    category: entry.category,
    status: 'base',
    summary: `Imported from ${entry.importPath}. Styled via Praxis platform theme tokens; queued for progressive Praxis behavioral specialization.`,
    behavioralNotes: {
      desktop: 'Inherits Praxis Desktop tokens (26px compact sizing, crisp borders, high density).',
      mobile: 'Inherits Praxis Mobile tokens (44px touch targets, squircle radii, spring motion).',
      web: 'Inherits Praxis Web tokens with responsive pointer/viewport adaptation.',
    },
    relationships: {
      extendsAstryx: entry.name,
    },
  };
});

export const PRAXIS_COMPONENT_REGISTRY: PraxisComponentRecord[] = [
  ...PRAXIS_NEW_COMPONENTS,
  ...astryxRecords,
];

export function getComponentStats() {
  let ready = 0;
  let newCount = 0;
  let base = 0;
  for (const item of PRAXIS_COMPONENT_REGISTRY) {
    if (item.status === 'ready') ready += 1;
    else if (item.status === 'new') newCount += 1;
    else base += 1;
  }
  return {
    total: PRAXIS_COMPONENT_REGISTRY.length,
    astryxTotal: ASTRYX_COMPONENT_CATALOG.length,
    ready,
    newCount,
    base,
  };
}
