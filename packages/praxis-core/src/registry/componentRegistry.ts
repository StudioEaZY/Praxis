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
      'Adaptive action button with platform density, tactile grain on Mobile, and automatic shortcut keycaps on Desktop.',
    behavioralNotes: {
      desktop: 'Compact 26px studio bevel, crisp hairline border, inline <Kbd> shortcut badge.',
      mobile: '44px+ pill button with subtle fractalNoise grain and spring scale feedback.',
      web: '34px balanced studio button; inherits Desktop shortcuts or Mobile touch padding by viewport.',
    },
    relationships: {
      extendsAstryx: 'Button',
      composedOf: ['PraxisKbd', 'Icon'],
      usedIn: ['InspectorPanel', 'AdaptiveCommandSurface', 'PraxisAdaptiveDialog'],
    },
  },
  Slider: {
    status: 'ready',
    praxisExportName: 'PraxisSlider',
    summary:
      'Single/dual-range parameter slider with tick marks, Mobile sinusoidal wave track, Shift 10× fine scrub, and double-click to reset.',
    behavioralNotes: {
      desktop: 'Precision studio rail with Shift+Drag 0.1× scrubbing, Alt+Click & 2×-click reset.',
      mobile: 'Expressive sinusoidal wave track with 32px rounded thumb & double-tap reset.',
      web: 'Supports dual-thumb range, bipolar center mode, and pointer+touch hybrid capture.',
    },
    relationships: {
      extendsAstryx: 'Slider',
      morphsTo: ['RotaryKnob', 'ScrubNumberField'],
      usedIn: ['InspectorPanel', 'ColorSwatchPicker'],
    },
  },
  Switch: {
    status: 'ready',
    praxisExportName: 'PraxisSwitch',
    summary: 'Platform-adaptive binary toggle morphing from crisp studio switch to Material You / iOS spring capsule.',
    behavioralNotes: {
      desktop: 'Compact 32×18px chamfered studio toggle.',
      mobile: '50×28px rounded pill switch with tactile thumb.',
      web: '40×22px studio capsule adapting to coarse pointers.',
    },
    relationships: {
      extendsAstryx: 'Switch',
      usedIn: ['InspectorPanel'],
    },
  },
  SegmentedControl: {
    status: 'ready',
    praxisExportName: 'PraxisSegmented',
    summary: 'Mode & attribute tab selector (Basic / Color / Reflectence on Desktop; icon pills on Mobile).',
    behavioralNotes: {
      desktop: 'Tight 24px inspector tab strip matching C4D/Blender attribute headers.',
      mobile: '36px+ rounded icon-first segmented pill bar (Image 1 theme toggle).',
      web: 'Balanced studio tab selector with crisp elevated active pill.',
    },
    relationships: {
      extendsAstryx: 'SegmentedControl',
      usedIn: ['InspectorPanel', 'AdaptiveCommandSurface'],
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
      usedIn: ['PraxisButton', 'AdaptiveCommandSurface'],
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
      morphsTo: ['BottomSheet', 'Drawer'],
      composedOf: ['PraxisButton'],
    },
  },
  BottomSheet: {
    status: 'ready',
    praxisExportName: 'PraxisAdaptiveDialog',
    summary: 'Mobile-native sheet behavior paired directly with Dialog via PraxisAdaptiveDialog.',
    behavioralNotes: {
      desktop: 'Promoted to floating Dialog or docked Drawer on Desktop.',
      mobile: 'Primary modal presentation with drag handle and tactile noise surface.',
      web: 'Activates automatically on compact touch viewports.',
    },
    relationships: {
      extendsAstryx: 'BottomSheet',
      morphsTo: ['Dialog', 'Drawer'],
    },
  },
  Card: {
    status: 'ready',
    praxisExportName: 'InspectorPanel',
    summary: 'Enhanced into Praxis InspectorPanel with header Reset (↺), collapsible drawer, and dot/noise textures.',
    behavioralNotes: {
      desktop: 'Compact 7px-radius docked panel with hairline borders.',
      mobile: '22px-radius frosted ceramic card with fractalNoise texture.',
      web: '12px-radius matte obsidian/paper panel with optional micro-dot matrix.',
    },
    relationships: {
      extendsAstryx: 'Card',
      morphsTo: ['InspectorPanel'],
      composedOf: ['PraxisButton', 'Collapsible'],
    },
  },
  CommandPalette: {
    status: 'ready',
    praxisExportName: 'AdaptiveCommandSurface',
    summary: 'Evolved alongside Chat into AdaptiveCommandSurface for Desktop scripting vs Mobile AI Command Bar.',
    behavioralNotes: {
      desktop: 'Full keyboard-driven palette & docked script/AI split.',
      mobile: 'Surfaces as a 1/4-screen AI intent bar with quick chips.',
      web: 'Responsive command surface inheriting Desktop or Mobile ergonomics.',
    },
    relationships: {
      extendsAstryx: 'CommandPalette',
      morphsTo: ['AdaptiveCommandSurface', 'ChatComposer'],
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
      morphsTo: ['AdaptiveCommandSurface'],
    },
  },
  NumberInput: {
    status: 'ready',
    praxisExportName: 'ScrubNumberField',
    summary: 'Upgraded with drag-to-scrub axis badges, unit suffixes, Shift fine control, and double-click reset.',
    behavioralNotes: {
      desktop: '26px compact X/Y/Z axis field with horizontal scrub & Shift 0.1× precision.',
      mobile: '38px+ touch-friendly numeric stepper & double-tap reset.',
      web: 'Supports both direct numeric typing and pointer scrubbing.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      morphsTo: ['ScrubNumberField', 'PraxisSlider'],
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
      'Brushed-metallic noise dial with radial indicator dots (Image 1). Supports vertical scrub, Shift fine-tune, and double-click reset.',
    behavioralNotes: {
      desktop: 'Vertical drag + Shift 0.1× fine adjustment + double-click / Alt+Click reset.',
      mobile: '68px+ touch dial with multi-touch capture & double-tap reset.',
      web: 'Adapts dial size and glow ring based on pointer precision.',
    },
    relationships: {
      morphsTo: ['PraxisSlider', 'ScrubNumberField'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'VectorPad',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '2D micro-dot coordinate pad with crosshair axes (Image 2). Drag across X/Y [-1, 1] and double-click to center at (0, 0).',
    behavioralNotes: {
      desktop: 'Crosshair cursor, Shift 0.2× damping, double-click to center.',
      mobile: 'Finger-friendly dot matrix surface with double-tap center reset.',
      web: 'Matte obsidian inset pad with crisp lime/indigo puck ring.',
    },
    relationships: {
      morphsTo: ['ScrubNumberField', 'PraxisSlider'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'InspectorPanel',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Collapsible studio parameter card with Reset (↺) button and selectable noise/dot-matrix surface patterns.',
    behavioralNotes: {
      desktop: 'Tight 7px corners, 1px hairline border, compact 10px padding.',
      mobile: '22px squircle surface with fractalNoise grain & 34px touch header buttons.',
      web: '12px studio card supporting dot-matrix and noise overlays.',
    },
    relationships: {
      extendsAstryx: 'Card',
      composedOf: ['PraxisSlider', 'RotaryKnob', 'VectorPad', 'ColorSwatchPicker'],
    },
  },
  {
    name: 'ScrubNumberField',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '3D studio axis numeric input (X/Y/Z, cm/°/%) with horizontal drag-to-scrub, Shift fine-tune, and double-click reset.',
    behavioralNotes: {
      desktop: '26px compact C4D/Blender coordinate input with ew-resize axis handle.',
      mobile: 'Expands to 38px+ touch target with double-tap reset.',
      web: 'Seamless keyboard entry + drag-to-scrub hybrid.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      morphsTo: ['PraxisSlider', 'RotaryKnob'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'ColorSwatchPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Cross-platform color selector that morphs from Mobile dot carousel to Web #HEX pills to Desktop RGB sliders.',
    behavioralNotes: {
      desktop: 'Compact RGB sliders + swatch bar + monospace HEX readout (Images 3 & 4).',
      mobile: 'Scrollable circular pastel dots with < / > navigation arrows (Image 1).',
      web: '2-column #HEX pill swatch cards with active outline (Image 2).',
    },
    relationships: {
      morphsTo: ['PraxisSlider', 'PraxisSegmented'],
      usedIn: ['InspectorPanel'],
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
      composedOf: ['PraxisKbd', 'PraxisButton', 'ChatLayout'],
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
    relationships: {
      morphsTo: ['PraxisSlider', 'VectorPad'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'GradientPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade Linear/Radial/Conic gradient builder with angle control, checkerboard track, draggable stop pins, and editable stop rows.',
    behavioralNotes: {
      desktop: 'Compact stop rows with Position %, #HEX, Opacity %, and keyboard Arrow/Delete pins.',
      mobile: 'Touch-friendly gradient bar & expandable stop inspector.',
      web: 'Real-time CSS gradient preview with click-to-insert stops.',
    },
    relationships: {
      composedOf: ['ColorPicker', 'ScrubNumberField'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'ColorPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      'Toolcraft-grade 2D Saturation×Brightness canvas, rainbow Hue & Alpha sliders, HEX/RGB/HSL model switcher, EyeDropper, and 2×-click reset.',
    behavioralNotes: {
      desktop: 'Keyboard-navigable SV reticle, numeric HEX/RGB/HSL switching, EyeDropper API.',
      mobile: 'Touch-captured SV surface and oversized hue/alpha pins.',
      web: 'Full WCAG accessible slider roles with checkerboard alpha preview.',
    },
    relationships: {
      morphsTo: ['ColorPalette', 'ColorSwatchPicker'],
      usedIn: ['GradientPicker', 'InspectorPanel'],
    },
  },
  {
    name: 'ColorPalette',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '5×5 studio hue bank paired with a vertical stepped lightness/tone ramp slider (Toolcraft PaletteControl & Image 2).',
    behavioralNotes: {
      desktop: '26px circular swatches with high-contrast active ring & vertical tone ramp.',
      mobile: '32px+ touch swatches and finger-friendly tone scrubber.',
      web: 'Keyboard ArrowUp/Down tone stepping + live hex readout.',
    },
    relationships: {
      morphsTo: ['ColorPicker', 'ColorSwatchPicker'],
      usedIn: ['InspectorPanel'],
    },
  },
  {
    name: 'AnchorGrid',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    summary:
      '3×3 transform origin and alignment grid modeled on Toolcraft AnchorGridControl with arrow-key radiogroup navigation.',
    behavioralNotes: {
      desktop: 'Compact 96px alignment matrix with accent origin dot.',
      mobile: '126px expanded touch matrix (34px cells).',
      web: 'Full keyboard radiogroup navigation.',
    },
    relationships: {
      morphsTo: ['VectorPad', 'ScrubNumberField'],
      usedIn: ['InspectorPanel'],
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
