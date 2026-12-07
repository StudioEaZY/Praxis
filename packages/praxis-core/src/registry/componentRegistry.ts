import {
  ASTRYX_COMPONENT_CATALOG,
  type AstryxCatalogCategory,
} from './astryxCatalog.generated.ts';

export type PraxisReadinessStatus = 'ready' | 'new' | 'base';
export type AtomicLevel = 'atom' | 'molecule' | 'organism' | 'template' | 'page';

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
  atomicLevel: AtomicLevel;
  summary: string;
  behavioralNotes: BehavioralNotes;
  relationships: ComponentRelationships;
}

interface PraxisOverrideMeta {
  status: 'ready' | 'new';
  atomicLevel: AtomicLevel;
  category?: ComponentCategory;
  praxisExportName?: string;
  summary: string;
  behavioralNotes: BehavioralNotes;
  relationships: ComponentRelationships;
}

const ASTRYX_TEMPLATE_NAMES = new Set([
  'AppShell',
  'Layout',
  'LayoutContent',
  'LayoutFooter',
  'LayoutHeader',
  'LayoutPanel',
]);

const ASTRYX_ORGANISM_NAMES = new Set([
  'AlertDialog',
  'BottomSheet',
  'BottomSheetSwitcher',
  'Calendar',
  'Card',
  'Carousel',
  'ChatComposer',
  'ChatComposerDrawer',
  'ChatLayout',
  'ChatMessage',
  'ChatMessageList',
  'ClickableCard',
  'CollapsibleGroup',
  'CommandPalette',
  'CommandPaletteGroup',
  'CommandPaletteList',
  'ComplexSelector',
  'Dialog',
  'Drawer',
  'DropdownMenu',
  'FormLayout',
  'InternationalizationProvider',
  'Lightbox',
  'LinkProvider',
  'List',
  'Markdown',
  'MediaTheme',
  'MetadataList',
  'MobileNav',
  'PowerSearch',
  'SelectableCard',
  'SideNav',
  'SideNavCollapseButton',
  'SideNavHeading',
  'SideNavItem',
  'SideNavSection',
  'Table',
  'TableBody',
  'TableFooter',
  'TableHeader',
  'TableRow',
  'TableSelectionToolbar',
  'Theme',
  'TopNav',
  'TopNavMegaMenu',
  'TopNavMegaMenuFeaturedCard',
  'TopNavMegaMenuItem',
  'TopNavMenu',
  'TreeList',
]);

const ASTRYX_ATOM_NAMES = new Set([
  'AspectRatio',
  'Avatar',
  'AvatarStatusDot',
  'Badge',
  'Blockquote',
  'BreadcrumbItem',
  'Button',
  'Center',
  'CheckboxInput',
  'CheckboxListItem',
  'Citation',
  'Code',
  'DialogHeader',
  'Divider',
  'DrawerHeader',
  'DropdownMenuCheckboxItem',
  'DropdownMenuDivider',
  'DropdownMenuItem',
  'DropdownMenuRadioItem',
  'FieldLabel',
  'FieldStatus',
  'Heading',
  'Icon',
  'IconButton',
  'InfoTip',
  'InputGroupText',
  'Item',
  'Kbd',
  'Link',
  'NavIcon',
  'NumberInput',
  'RadioListItem',
  'SegmentedControlItem',
  'SelectorOption',
  'Skeleton',
  'Slider',
  'Spinner',
  'StatusDot',
  'Step',
  'Switch',
  'Tab',
  'Text',
  'TextArea',
  'TextInput',
  'Thumbnail',
  'Timer',
  'Timestamp',
  'ToggleButton',
  'Token',
  'VisuallyHidden',
]);

function inferAstryxAtomicLevel(name: string): AtomicLevel {
  if (ASTRYX_TEMPLATE_NAMES.has(name)) return 'template';
  if (ASTRYX_ORGANISM_NAMES.has(name)) return 'organism';
  if (ASTRYX_ATOM_NAMES.has(name)) return 'atom';
  return 'molecule';
}

const PRAXIS_OVERRIDES: Record<string, PraxisOverrideMeta> = {
  Button: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisButton',
    summary:
      'Adaptive action button controlled by buttonStyle trait: flat Windows Fluent 2 padding, M3 Expressive pills, or Toolcraft monochrome.',
    behavioralNotes: {
      desktop: 'Flat Windows Fluent 2 button (32px height, 14px padding, 4px corners) + inline <Kbd> badge.',
      mobile: '44px+ M3 Expressive pill button with subtle grain and spring morph feedback.',
      web: '32px crisp monochrome primary / hairline secondary adapting to touch or shortcuts.',
    },
    relationships: {
      extendsAstryx: 'Button',
      composedOf: ['Kbd'],
      usedIn: ['AdaptiveCommandSurface'],
    },
  },
  Slider: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisSlider',
    summary:
      'Single/dual-range parameter slider driven by sliderStyle & fineScrubModifier traits, paired with inline ScrubNumberField readout.',
    behavioralNotes: {
      desktop: 'Circular specular thumb (`fluent-circle`), configurable fine modifier & 2×-click reset.',
      mobile: 'Expressive 14px M3 track with vertical gap pill thumb (`m3-thick` / `wave`) & double-tap reset.',
      web: '2px Toolcraft rail with 8×14px vertical bar handle (`toolcraft-bar`), dual-thumb range, and bipolar mode.',
    },
    relationships: {
      extendsAstryx: 'Slider',
      morphsTo: ['RotaryKnob', 'ScrubNumberField'],
      composedOf: ['ScrubNumberField'],
      usedIn: ['ColorSwatchPicker', 'ChannelMixer', 'ColorHarmonyPad'],
    },
  },
  Switch: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisSwitch',
    summary: 'Trait-driven binary toggle morphing cleanly between Rectangular, Stadium Capsule, and M3 Expressive.',
    behavioralNotes: {
      desktop: 'Compact 36×18px rectangular Fluent 2 toggle (`rectangular`) with crisp 2px thumb.',
      mobile: '52×32px rounded pill switch (`m3-expressive`) with tactile expanding thumb + check mark.',
      web: '36×20px crisp capsule switch (`capsule`).',
    },
    relationships: {
      extendsAstryx: 'Switch',
    },
  },
  SegmentedControl: {
    status: 'ready',
    atomicLevel: 'molecule',
    praxisExportName: 'PraxisSegmented',
    summary: 'Mode & attribute tab selector adapting padding/targets by active density and touch traits.',
    behavioralNotes: {
      desktop: 'Tight 24px inspector tab strip matching C4D/Blender attribute headers.',
      mobile: '36px+ rounded touch segmented pill bar.',
      web: 'Balanced studio tab selector with crisp elevated active pill.',
    },
    relationships: {
      extendsAstryx: 'SegmentedControl',
      usedIn: ['ChannelMixer'],
    },
  },
  Kbd: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisKbd',
    summary: 'Context-aware keyboard shortcut cap controlled by `showKeyboardHints` trait.',
    behavioralNotes: {
      desktop: 'Renders crisp monospace keycaps (⌘+↵, Shift, Alt+Click).',
      mobile: 'Hides keyboard clutter or transforms into a compact touch-gesture pill.',
      web: 'Shown when `showKeyboardHints` is true; switches cleanly on touch viewports.',
    },
    relationships: {
      extendsAstryx: 'Kbd',
      usedIn: ['Button', 'AdaptiveCommandSurface'],
    },
  },
  // Batch 1 Optimized Praxis Atoms (15)
  IconButton: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisIconButton',
    summary: 'Compact square tool action adapting between Fluent 4px buttons, M3 circular touch morphs, and Toolcraft hairline icons.',
    behavioralNotes: {
      desktop: '32px/26px 4px square Fluent icon action with native keyboard shortcut tooltip.',
      mobile: '44px/36px circular M3 Expressive tonal touch button that morphs corner radius on tap.',
      web: '32px crisp monochrome primary or hairline secondary square tool button.',
    },
    relationships: {
      extendsAstryx: 'IconButton',
      morphsTo: ['Button', 'ToggleButton'],
    },
  },
  ToggleButton: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisToggleButton',
    summary: 'Stateful latched tool toggle with bottom Fluent indicator, M3 pill→squircle morph, and monochrome inversion.',
    behavioralNotes: {
      desktop: '32px Fluent flat toggle with bottom 2px accent indicator & inline Kbd hint.',
      mobile: '44px M3 Expressive pill that morphs smoothly to a 14px rounded rectangle when pressed.',
      web: '32px Toolcraft hairline toggle flipping to solid monochrome high-contrast when active.',
    },
    relationships: {
      extendsAstryx: 'ToggleButton',
      composedOf: ['Kbd'],
      morphsTo: ['Switch'],
    },
  },
  TextInput: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisTextInput',
    summary: 'Single-line field adapting bottom-accent Fluent focus, spacious M3 tonal containers, and crisp Toolcraft hairlines.',
    behavioralNotes: {
      desktop: '32px 4px Fluent field with 2px bottom accent focus bar & empty-state Kbd shortcut hint.',
      mobile: '46px M3 Expressive 14px tonal rounded input with generous 26px touch clear button.',
      web: '32px crisp monochrome hairline studio field with sharp focus outline.',
    },
    relationships: {
      extendsAstryx: 'TextInput',
      composedOf: ['FieldLabel', 'FieldStatus', 'InputGroupText', 'Kbd'],
    },
  },
  TextArea: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisTextArea',
    summary: 'Multiline text & prompt editor with adaptive footer shortcut (`Ctrl/Cmd+Enter`), tabular char counter, and M3 padding.',
    behavioralNotes: {
      desktop: 'Fluent bottom-accent focus surface with footer Cmd/Ctrl+Enter keycap apply cue.',
      mobile: '14px rounded M3 tonal container with comfortable 14px touch typography.',
      web: 'Clean Toolcraft monospace-counter studio textarea.',
    },
    relationships: {
      extendsAstryx: 'TextArea',
      composedOf: ['FieldLabel', 'FieldStatus', 'Kbd'],
    },
  },
  FieldLabel: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisFieldLabel',
    summary: 'Form/inspector label scaling optical size and optional/unit hints across inspector and touch screens.',
    behavioralNotes: {
      desktop: 'Compact 11.5px inspector label with right-aligned monospace unit/shortcut hint.',
      mobile: 'Spacious 13.5px M3 field header above 46px inputs.',
      web: '12px high-contrast shadcn form label.',
    },
    relationships: {
      extendsAstryx: 'FieldLabel',
      usedIn: ['TextInput', 'TextArea'],
    },
  },
  FieldStatus: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisFieldStatus',
    summary: 'Semantic validation/helper row rendering inline on Desktop/Web and as an M3 tinted feedback pill on Mobile.',
    behavioralNotes: {
      desktop: '12px compact inline semantic icon + status text directly below dense fields.',
      mobile: 'Tinted 10px M3 Expressive surface pill for clear mobile error/success legibility.',
      web: 'Clean hairline status caption paired with ARIA live region semantics.',
    },
    relationships: {
      extendsAstryx: 'FieldStatus',
      usedIn: ['TextInput', 'TextArea'],
    },
  },
  InputGroupText: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisInputGroupText',
    summary: 'Prefix/suffix unit badge (`https://`, `px`, `@`) optically locked to TextInput heights across all 3 platforms.',
    behavioralNotes: {
      desktop: '32px 4px Fluent elevated monospace prefix/suffix chip.',
      mobile: '46px 14px M3 tonal cap aligned with tall touch inputs.',
      web: '32px 6px Toolcraft hairline unit addon.',
    },
    relationships: {
      extendsAstryx: 'InputGroupText',
      usedIn: ['TextInput'],
    },
  },
  CheckboxInput: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisCheckboxInput',
    summary: 'Tri-state checkbox (checked, unchecked, indeterminate) morphing corner radii and 44px touch targets across platforms.',
    behavioralNotes: {
      desktop: '16px 3px Fluent square check with accent fill.',
      mobile: '20px 6px M3 rounded checkbox wrapped inside an accessible 44px touch target.',
      web: '16px monochrome high-contrast shadcn checkbox.',
    },
    relationships: {
      extendsAstryx: 'CheckboxInput',
      usedIn: ['CheckboxListItem'],
    },
  },
  CheckboxListItem: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisCheckboxListItem',
    summary: 'Selectable option row combining PraxisCheckboxInput, description subline, and platform-native selection framing.',
    behavioralNotes: {
      desktop: '34px compact inspector row with Fluent 2px left accent bar & shortcut Kbd.',
      mobile: '54px M3 tonal rounded card row with tactile accent highlight when active.',
      web: '40px hairline studio row with clean hover state.',
    },
    relationships: {
      extendsAstryx: 'CheckboxListItem',
      composedOf: ['CheckboxInput', 'Kbd'],
    },
  },
  RadioListItem: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisRadioListItem',
    summary: 'Exclusive choice list row with left Fluent indicator, M3 Expressive tonal cards, and monochrome Web ring.',
    behavioralNotes: {
      desktop: 'Compact 34px radio row with Fluent accent dot & 2px left selection bar.',
      mobile: '54px M3 tonal card container with enlarged 20px ring and subtle surface noise.',
      web: '40px hairline monochrome radio row with optional status badge.',
    },
    relationships: {
      extendsAstryx: 'RadioListItem',
    },
  },
  SelectorOption: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisSelectorOption',
    summary: 'Menu/palette option row adapting left-bar Fluent selection, M3 active pill framing, and Web checkmark clarity.',
    behavioralNotes: {
      desktop: '28px dense command/menu row with Fluent vertical accent stripe & Kbd.',
      mobile: '48px full-pill M3 active selection container for thumb accuracy.',
      web: '32px crisp studio dropdown option with trailing checkmark.',
    },
    relationships: {
      extendsAstryx: 'SelectorOption',
      composedOf: ['Kbd'],
      usedIn: ['Select'],
    },
  },
  Link: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisLink',
    summary: 'Navigational link adapting Fluent hover underline, M3 pill touch chip, and shadcn offset underline.',
    behavioralNotes: {
      desktop: 'Fluent accent blue link revealing underline cleanly on pointer hover.',
      mobile: 'M3 Expressive tinted pill link chip for reliable thumb tapping.',
      web: 'High-contrast shadcn link with crisp 4px underline offset.',
    },
    relationships: {
      extendsAstryx: 'Link',
    },
  },
  Tab: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisTab',
    summary: 'Navigation tab atom flipping between Fluent bottom accent pill, M3 Expressive tonal pills, and Web hairline bars.',
    behavioralNotes: {
      desktop: '30px Fluent tab with 2px accent bottom indicator & optional badge.',
      mobile: '40px M3 Expressive full-pill tab with high-contrast solid active fill.',
      web: '32px clean monochrome underline tab bar item.',
    },
    relationships: {
      extendsAstryx: 'Tab',
    },
  },
  BreadcrumbItem: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisBreadcrumbItem',
    summary: 'Hierarchy crumb item using chevron vs `/` separators and M3 touch pill chips on mobile.',
    behavioralNotes: {
      desktop: 'Compact 12px Fluent crumb with chevron separator & subtle hover rectangle.',
      mobile: '32px M3 tonal rounded pill chips with `/` separators.',
      web: 'Clean 12.5px inline monospace/UI breadcrumb trail.',
    },
    relationships: {
      extendsAstryx: 'BreadcrumbItem',
    },
  },
  SegmentedControlItem: {
    status: 'ready',
    atomicLevel: 'atom',
    praxisExportName: 'PraxisSegmentedControlItem',
    summary: 'Standalone segment atom matching PraxisSegmented density and platform pill/radius geometry.',
    behavioralNotes: {
      desktop: '24px tight Fluent/C4D attribute toggle segment.',
      mobile: '36px M3 Expressive pill segment flipping to solid primary pill when active.',
      web: '28px elevated Toolcraft switcher segment.',
    },
    relationships: {
      extendsAstryx: 'SegmentedControlItem',
      usedIn: ['SegmentedControl'],
    },
  },
  Dialog: {
    status: 'ready',
    atomicLevel: 'organism',
    praxisExportName: 'PraxisAdaptiveDialog',
    summary: 'Unified overlay container governed by `dialogPresentation` (`modal` ↔ `bottom-sheet`).',
    behavioralNotes: {
      desktop: 'Centered floating window (`modal`) with backdrop blur and Escape dismissal.',
      mobile: 'Bottom-anchored sheet (`bottom-sheet`) with drag handle and swipe-friendly target height.',
      web: 'Floating modal on wide screens; bottom sheet when inheriting mobile touch ergonomics.',
    },
    relationships: {
      extendsAstryx: 'Dialog',
      morphsTo: ['BottomSheet'],
    },
  },
  BottomSheet: {
    status: 'ready',
    atomicLevel: 'organism',
    praxisExportName: 'PraxisAdaptiveDialog',
    summary: 'Bottom-sheet modal presentation paired directly with Dialog via PraxisAdaptiveDialog.',
    behavioralNotes: {
      desktop: 'Promoted to floating Dialog modal on Desktop.',
      mobile: 'Primary sheet presentation with drag handle and tactile noise surface.',
      web: 'Activates automatically on compact touch viewports.',
    },
    relationships: {
      extendsAstryx: 'BottomSheet',
      morphsTo: ['Dialog'],
    },
  },
  Card: {
    status: 'ready',
    atomicLevel: 'organism',
    praxisExportName: 'InspectorPanel',
    summary: 'Extended as optional Praxis InspectorPanel container with header Reset (↺) and collapsible drawer. Controls work standalone too.',
    behavioralNotes: {
      desktop: 'Compact docked panel with hairline borders.',
      mobile: 'Generous 24px frosted ceramic card with optional subtle grain.',
      web: 'Clean matte obsidian/paper panel container.',
    },
    relationships: {
      extendsAstryx: 'Card',
      morphsTo: ['InspectorPanel'],
    },
  },
  CommandPalette: {
    status: 'ready',
    atomicLevel: 'organism',
    praxisExportName: 'AdaptiveCommandSurface',
    summary: 'Evolved alongside ChatLayout into AdaptiveCommandSurface governed by `commandPresentation`.',
    behavioralNotes: {
      desktop: 'Full keyboard-driven script editor & AI copilot split (`docked-script`).',
      mobile: 'Abstracted to 1/4-screen AI intent bar (`ai-quarter-sheet`) with quick chips.',
      web: 'Supports `split-foldable` dual pane when foldable posture is active.',
    },
    relationships: {
      extendsAstryx: 'CommandPalette',
      morphsTo: ['AdaptiveCommandSurface', 'ChatLayout'],
    },
  },
  ChatLayout: {
    status: 'ready',
    atomicLevel: 'organism',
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
    atomicLevel: 'atom',
    praxisExportName: 'ScrubNumberField',
    summary: 'Upgraded into atomic ScrubNumberField with horizontal body scrub + double-click reset and unit stepper arrows.',
    behavioralNotes: {
      desktop: 'Fixed-width axis field with horizontal body scrub, click-to-edit, and vertical unit stepper.',
      mobile: 'Touch-friendly numeric field with double-tap body reset.',
      web: 'Seamless keyboard entry + dual-axis pointer scrubbing.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      morphsTo: ['ScrubNumberField'],
    },
  },
};

const PRAXIS_NEW_COMPONENTS: PraxisComponentRecord[] = [
  // ATOMS
  {
    name: 'ScrubNumberField',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'atom',
    summary:
      'Atomic numeric scrub primitive used across all numeric fields: horizontal body scrub + double-click reset, fixed-width click-to-edit, and hover up/down stepper arrows in the measuring unit slot.',
    behavioralNotes: {
      desktop: 'Fixed-width edit mode, ew-resize body + 2×-click reset, unit cap ±1 stepper & vertical scrub.',
      mobile: '36px+ touch height with double-tap body reset and direct numeric keypad entry.',
      web: 'Powers Slider readouts, GradientPicker, ColorPicker, RangeInput, and FontPicker.',
    },
    relationships: {
      extendsAstryx: 'NumberInput',
      usedIn: ['Slider', 'GradientPicker', 'ColorPicker', 'RangeInput', 'FontPicker'],
    },
  },
  {
    name: 'Select',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'atom',
    summary:
      'Single-line StyleX dropdown (`PraxisSelect`) with portaled viewport-clamped menu, active check indicator, and keyboard arrow navigation.',
    behavioralNotes: {
      desktop: 'Fluent 2 crisp control with aligned ChevronDown and arrow-key cycling.',
      mobile: 'Touch-friendly portaled listbox inheriting base platform theme tokens.',
      web: 'Zero-wrap ellipsis trigger with clean portaled list.',
    },
    relationships: {
      usedIn: ['ColorPicker', 'GradientPicker', 'FontPicker'],
    },
  },
  {
    name: 'RotaryKnob',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'atom',
    summary:
      'Brushed-metallic noise dial with radial indicator dots. Supports vertical scrub, fine scrub modifier, and reset gesture.',
    behavioralNotes: {
      desktop: 'Vertical drag + configurable fine modifier + reset gesture.',
      mobile: '68px+ touch dial with multi-touch capture & double-tap reset.',
      web: 'Adapts dial size and glow ring based on pointer precision.',
    },
    relationships: {
      morphsTo: ['Slider', 'ScrubNumberField'],
      usedIn: ['ColorHarmonyPad'],
    },
  },
  {
    name: 'AnchorGrid',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'atom',
    summary:
      '3×3 transform origin and alignment grid modeled on Toolcraft AnchorGridControl with arrow-key radiogroup navigation.',
    behavioralNotes: {
      desktop: 'Full-width 3-column cell grid with emphasized border & scaling center dot.',
      mobile: 'Expanded 44px touch cells.',
      web: 'Full keyboard arrow-key radiogroup navigation.',
    },
    relationships: {},
  },

  // MOLECULES
  {
    name: 'RangeInput',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      'Dual start/end numeric range control built atomically from two ScrubNumberFields with automatic min<=max clamping.',
    behavioralNotes: {
      desktop: 'Compact inline pair or full-width stacked start/end scrub fields.',
      mobile: 'Touch-sized paired inputs with automatic min<=max clamping.',
      web: 'Supports horizontal body scrub, unit vertical stepper, and double-click reset.',
    },
    relationships: {
      composedOf: ['ScrubNumberField'],
    },
  },
  {
    name: 'VectorPad',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      '2D micro-dot coordinate pad with crosshair axes. Drag across X/Y [-1, 1] and reset to center at (0, 0).',
    behavioralNotes: {
      desktop: 'Crosshair cursor, fine damping, double-click to center.',
      mobile: 'Finger-friendly dot matrix surface with double-tap center reset.',
      web: 'Matte obsidian inset pad with crisp puck ring.',
    },
    relationships: {
      morphsTo: ['ScrubNumberField', 'Slider'],
    },
  },
  {
    name: 'ColorPalette',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      '5×5 studio hue bank with double-ring active outline paired beside a hairline divider and 11-step discrete vertical shade rail.',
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
    name: 'ColorPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      'Color Wheel & 2D SV Square picker with HSV-preserving boundary drags, rainbow Hue/Alpha tracks, PraxisSelect model switcher, and EyeDropper.',
    behavioralNotes: {
      desktop: 'Hue-preserving SV/Wheel drag, atomic ScrubNumberFields for Opacity/RGB/HSL, EyeDropper API.',
      mobile: 'Touch-captured wheel/square surfaces + portal popover adapting to `dialogPresentation`.',
      web: 'Buffered HEX entry + checkerboard alpha preview with explicit track labels.',
    },
    relationships: {
      morphsTo: ['ColorPalette', 'ColorSwatchPicker'],
      composedOf: ['ScrubNumberField', 'Select'],
      usedIn: ['GradientPicker', 'ColorSwatchPicker', 'FontPicker'],
    },
  },
  {
    name: 'ColorSwatchPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      'Cross-platform color selector governed by `colorPickerLayout`: scrollbar-free 5-dot carousel, 2-column #HEX pills, or RGB gradient sliders.',
    behavioralNotes: {
      desktop: 'Compact gradient RGB sliders (`inspector-sliders`) + Color Wheel trigger.',
      mobile: '5 unclipped circular swatches (`dot-carousel`) with < / > arrows and no scrollbar.',
      web: '2-column #HEX pill swatch cards (`hex-pills`) with active outline.',
    },
    relationships: {
      composedOf: ['Slider', 'ColorPicker'],
    },
  },
  {
    name: 'FileDrop',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'molecule',
    summary:
      'Drag-and-drop media and 3D texture uploader with image thumbnail preview and instant sample presets.',
    behavioralNotes: {
      desktop: 'Drag-and-drop target with active drop highlight and file browser trigger.',
      mobile: 'Full-width tap-to-upload card with quick asset chips.',
      web: 'Displays instant image preview + clear/replace controls.',
    },
    relationships: {},
  },

  // ORGANISMS
  {
    name: 'GradientPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'Linear/Radial/Conic gradient studio with perched stop pins, PraxisSelect type picker, ScrubNumberFields, and Color Wheel triggers.',
    behavioralNotes: {
      desktop: 'Floating pin badges above bar, joined [Swatch+Hex | Opacity %] InputGroups, Angle ° scrubber.',
      mobile: 'Touch-friendly gradient bar & expandable stop inspector.',
      web: 'Real-time CSS gradient preview with click-to-insert & double-click pin removal.',
    },
    relationships: {
      composedOf: ['ColorPicker', 'ScrubNumberField', 'Select'],
    },
  },
  {
    name: 'CurveEditor',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'RGB/Single tone curve editor with Smooth vs Linear toggle, toggleable diagonal R/G/B-to-CMY tints, presets, and keyboard nudging.',
    behavioralNotes: {
      desktop: 'Precision crosshair curve canvas, fine drag, Arrow/Delete editing & diagonal channel tint.',
      mobile: 'Larger touch handles, tap-to-insert points, quick Linear/Smooth pill toggle.',
      web: 'Supports RGB + R/G/B ghost curves and accessible SVG slider roles.',
    },
    relationships: {},
  },
  {
    name: 'ChannelMixer',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'R/G/B output channel mixer with 3 bipolar (-200% to +200%) complementary gradient sliders (Cyan/Magenta/Yellow opposites).',
    behavioralNotes: {
      desktop: 'Compact R/G/B segmented selector + 3 complementary gradient sliders with identity reset.',
      mobile: 'Touch-friendly segmented pills and thick M3 sliders.',
      web: 'Live input→output matrix preview strip.',
    },
    relationships: {
      composedOf: ['SegmentedControl', 'Slider'],
    },
  },
  {
    name: 'FontPicker',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'Typography control composing PraxisSelect dropdowns (Typeface, Weight, Case), ScrubNumberField Size/Opacity, Color Wheel trigger, and specimen preview.',
    behavioralNotes: {
      desktop: 'Dense inspector layout with single-line dropdowns & live ScrubNumberField size scrubbing.',
      mobile: 'Responsive grid with touch-accessible portaled menus.',
      web: 'Real-time rendered specimen bar reflecting family, weight, case, color & opacity.',
    },
    relationships: {
      composedOf: ['Select', 'ScrubNumberField', 'ColorPicker'],
    },
  },
  {
    name: 'ColorHarmonyPad',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'Orbital 3-node X/Y color harmony picker with Auto/Light/Dark modes, 6px micro-grid, coupled Primary/Secondary/Tertiary orbs, and Noise knob.',
    behavioralNotes: {
      desktop: 'Drag any orb across the micro-grid to sculpt coupled X/Y color harmonies.',
      mobile: 'Touch-friendly orbital dots, scrollbar-free hue carousel, and wave + noise controls.',
      web: 'Click Primary/Secondary/Tertiary swatches to copy hex codes instantly.',
    },
    relationships: {
      composedOf: ['Slider', 'RotaryKnob'],
    },
  },
  {
    name: 'InspectorPanel',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'Optional collapsible studio wrapper card with header Reset (↺) button and selectable noise/dot-matrix surfaces. Controls work standalone without it.',
    behavioralNotes: {
      desktop: 'Compact padding when `density === "compact"`, 1px hairline border.',
      mobile: '24px squircle surface with optional subtle grain & 34px touch header buttons.',
      web: '10px clean panel container accepting any standalone control as children.',
    },
    relationships: {
      extendsAstryx: 'Card',
    },
  },
  {
    name: 'AdaptiveCommandSurface',
    importPath: '@praxis/core',
    praxisImportPath: '@praxis/core',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'organism',
    summary:
      'Enacts behavioral abstraction via `commandPresentation`: full Script Editor + AI Copilot, 1/4-screen AI Bar, or Foldable hinge-split.',
    behavioralNotes: {
      desktop: 'Full docked Script Editor + AI Copilot (`docked-script`).',
      mobile: 'Abstracts heavy script editor behind secondary drawer; leads with AI Command Bar (`ai-quarter-sheet`).',
      web: 'Inherits docked split on wide screens; switches to `split-foldable` on foldable posture.',
    },
    relationships: {
      extendsAstryx: 'CommandPalette',
      morphsTo: ['ChatLayout'],
      composedOf: ['Button', 'Kbd'],
    },
  },

  // TEMPLATES (Real Preview Templates)
  {
    name: 'Studio3DTemplate',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/templates',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'template',
    summary:
      '3D Creative Studio workspace combining Perspective Viewport, Timeline ScrubNumberFields, Attributes Inspector, and AdaptiveCommandSurface.',
    behavioralNotes: {
      desktop: '2-column docked studio viewport + Inspector + full Script Editor.',
      mobile: 'Single-column stacked viewport + 1/4-screen AI Command Bar.',
      web: 'Responsive viewport split adapting to screen width & posture.',
    },
    relationships: {
      composedOf: ['InspectorPanel', 'ScrubNumberField', 'ColorSwatchPicker', 'Slider', 'AdaptiveCommandSurface'],
    },
  },
  {
    name: 'GenerativeControlsTemplate',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/templates',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'template',
    summary:
      'Full Toolcraft + Orbital studio control showcase combining GradientPicker, ColorHarmonyPad, CurveEditor, ChannelMixer, ColorPalette, AnchorGrid, and FontPicker.',
    behavioralNotes: {
      desktop: 'Dense multi-column inspector grid.',
      mobile: 'Single-column touch-adapted parameter cards.',
      web: 'Responsive auto-fit grid showcasing every studio organism together.',
    },
    relationships: {
      composedOf: ['GradientPicker', 'ColorHarmonyPad', 'CurveEditor', 'ChannelMixer', 'ColorPalette', 'FontPicker', 'RangeInput'],
    },
  },
  {
    name: 'AdaptiveShellTemplate',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/templates',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'template',
    summary:
      'Posture & presentation shell demonstrating Dialog↔BottomSheet and Script↔AI surface morphs.',
    behavioralNotes: {
      desktop: 'Modal dialogs + docked scripting shell.',
      mobile: 'BottomSheet dialogs + quarter-screen AI bar.',
      web: 'Supports Foldable hinge split.',
    },
    relationships: {
      composedOf: ['InspectorPanel', 'Dialog', 'BottomSheet', 'AdaptiveCommandSurface'],
    },
  },

  // PAGES (Real Preview Routes)
  {
    name: 'HomePage',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/pages',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'page',
    summary:
      'Editorial landing page pairing left-aligned orbital hero, live interactive behavioral stage, principles strip, and architecture metrics.',
    behavioralNotes: {
      desktop: 'Full wide editorial layout + live stage.',
      mobile: 'Compact stacked hero + mobile bezel stage.',
      web: 'Default web entry route.',
    },
    relationships: {
      composedOf: ['Studio3DTemplate', 'AdaptiveCommandSurface', 'Button'],
    },
  },
  {
    name: 'DocsPage',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/pages',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'page',
    summary:
      'Full upstream Astryx docs mirror (415+ docs across Architecture, Design, Families, CLI & RFC Specs) layered with collapsible Praxis diff overrides.',
    behavioralNotes: {
      desktop: 'Sticky grouped sidebar + diff & markdown pane.',
      mobile: 'Responsive readable docs reader.',
      web: 'Lazy-loaded section JSON cache.',
    },
    relationships: {},
  },
  {
    name: 'ComponentsWorkbenchPage',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/pages',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'page',
    summary:
      'Atomic Design catalog (`Atoms · Molecules · Organisms · Templates · Pages`) plus inline drag-and-drop Atomic Composer.',
    behavioralNotes: {
      desktop: 'Scoped atomic sidebar + live workbench & visual drag-and-drop composer.',
      mobile: 'Touch-friendly preview frame + standalone/panel toggle.',
      web: 'Supports saving custom wired composites directly into the catalog.',
    },
    relationships: {
      composedOf: ['PraxisSelect', 'Button'],
    },
  },
  {
    name: 'ThemesStudioPage',
    importPath: '@praxis/preview',
    praxisImportPath: '@praxis/preview/pages',
    category: 'Praxis Studio & Tactile',
    status: 'new',
    atomicLevel: 'page',
    summary:
      'Side-by-side platform showcase & Open Behavioral Logic Studio where users mix traits and define unlimited custom OS platforms.',
    behavioralNotes: {
      desktop: '3-platform comparison + live trait mixer + custom OS creator.',
      mobile: 'Stacked comparison + tactile noise gallery.',
      web: 'Exports runnable definePraxisPlatform() TypeScript code.',
    },
    relationships: {
      composedOf: ['Slider', 'Switch', 'RotaryKnob', 'Button', 'PraxisSelect'],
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
      atomicLevel: override.atomicLevel,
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
    atomicLevel: inferAstryxAtomicLevel(entry.name),
    summary: `Imported from ${entry.importPath}. Styled via Praxis platform theme tokens; queued for progressive Praxis behavioral specialization.`,
    behavioralNotes: {
      desktop: 'Inherits Praxis Desktop tokens (compact Fluent sizing, crisp borders, high density).',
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

export function getAtomicStats(): Record<AtomicLevel, number> {
  const counts: Record<AtomicLevel, number> = {
    atom: 0,
    molecule: 0,
    organism: 0,
    template: 0,
    page: 0,
  };
  for (const item of PRAXIS_COMPONENT_REGISTRY) {
    counts[item.atomicLevel] += 1;
  }
  return counts;
}
