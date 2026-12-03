// Behavioral engine
export {
  PraxisProvider,
  usePraxisContext,
  type PraxisBehaviorProfile,
  type PraxisContextValue,
  type PraxisProviderProps,
  type PraxisViewportClass,
} from './behavior/PraxisProvider.tsx';
export { usePraxisBehavior } from './behavior/usePraxisBehavior.ts';
export { useDoubleClickReset, type DoubleClickResetResult } from './behavior/useDoubleClickReset.ts';

// Praxis Ready & NEW behavioral components (StyleX-authored)
export { PraxisKbd, type PraxisKbdProps } from './components/PraxisKbd.tsx';
export { PraxisButton, type PraxisButtonProps } from './components/PraxisButton.tsx';
export { InspectorPanel, type InspectorPanelProps } from './components/InspectorPanel.tsx';
export { PraxisSlider, type PraxisSliderProps } from './components/PraxisSlider.tsx';
export { RotaryKnob, type RotaryKnobProps } from './components/RotaryKnob.tsx';
export { VectorPad, type VectorPadProps, type VectorValue } from './components/VectorPad.tsx';
export { ScrubNumberField, type ScrubNumberFieldProps } from './components/ScrubNumberField.tsx';
export { ColorSwatchPicker, type ColorSwatchPickerProps } from './components/ColorSwatchPicker.tsx';
export { PraxisSwitch, type PraxisSwitchProps } from './components/PraxisSwitch.tsx';
export {
  PraxisSegmented,
  type PraxisSegmentedOption,
  type PraxisSegmentedProps,
} from './components/PraxisSegmented.tsx';
export {
  PraxisAdaptiveDialog,
  type PraxisAdaptiveDialogProps,
} from './components/PraxisAdaptiveDialog.tsx';
export {
  AdaptiveCommandSurface,
  type AdaptiveCommandSurfaceProps,
  type CommandEffect,
} from './components/AdaptiveCommandSurface.tsx';

// Component registry & 174+ Astryx catalog
export {
  PRAXIS_COMPONENT_REGISTRY,
  getComponentStats,
  type BehavioralNotes,
  type ComponentCategory,
  type ComponentRelationships,
  type PraxisComponentRecord,
  type PraxisReadinessStatus,
} from './registry/componentRegistry.ts';
export {
  ASTRYX_COMPONENT_CATALOG,
  type AstryxCatalogCategory,
  type AstryxCatalogEntry,
} from './registry/astryxCatalog.generated.ts';

// Utilities
export { mergeSx } from './utils/mergeSx.ts';

// Re-export Astryx Core primitives so all 174+ components are available
export * from '@astryxdesign/core';
