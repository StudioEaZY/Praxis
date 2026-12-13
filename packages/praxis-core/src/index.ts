// Behavioral engine
export {
  BUILT_IN_PLATFORMS,
  SAMPLE_CUSTOM_PLATFORM_PRESETS,
  definePraxisPlatform,
  type PraxisBehaviorTraits,
  type PraxisBuiltInPlatform,
  type PraxisButtonStyle,
  type PraxisColorPickerLayout,
  type PraxisCommandPresentation,
  type PraxisDensity,
  type PraxisDialogPresentation,
  type PraxisFineScrubModifier,
  type PraxisInputModality,
  type PraxisPlatformDefinition,
  type PraxisPlatformId,
  type PraxisPlatformInput,
  type PraxisPlatformTokenOverrides,
  type PraxisResetGesture,
  type PraxisSliderStyle,
  type PraxisSwitchStyle,
} from './behavior/platformRegistry.ts';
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
export {
  PraxisSelect,
  type PraxisSelectOption,
  type PraxisSelectProps,
} from './components/PraxisSelect.tsx';
export { InspectorPanel, type InspectorPanelProps } from './components/InspectorPanel.tsx';
export { PraxisSurface, type PraxisSurfaceProps } from './components/PraxisSurface.tsx';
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
export {
  CurveEditor,
  DEFAULT_CURVES_VALUE,
  type CurveChannel,
  type CurveEditorProps,
  type CurveInterpolation,
  type CurvePoint,
  type CurvesValue,
} from './components/CurveEditor.tsx';
export {
  GradientPicker,
  DEFAULT_GRADIENT_VALUE,
  buildGradientCss,
  type GradientPickerProps,
  type GradientStop,
  type GradientType,
  type GradientValue,
} from './components/GradientPicker.tsx';
export {
  ColorPicker,
  ColorSwatchTrigger,
  type ColorModel,
  type ColorPickerProps,
  type ColorPickerView,
  type ColorSwatchTriggerProps,
} from './components/ColorPicker.tsx';
export { ColorPalette, type ColorPaletteProps } from './components/ColorPalette.tsx';
export { AnchorGrid, type AnchorGridProps, type AnchorPoint } from './components/AnchorGrid.tsx';
export {
  ChannelMixer,
  DEFAULT_CHANNEL_MIXER_VALUE,
  type ChannelKey,
  type ChannelMixerChannel,
  type ChannelMixerProps,
  type ChannelMixerValue,
} from './components/ChannelMixer.tsx';
export { RangeInput, type RangeInputProps } from './components/RangeInput.tsx';
export {
  FontPicker,
  DEFAULT_FONT_PICKER_VALUE,
  type FontPickerProps,
  type FontPickerValue,
  type FontTextCase,
} from './components/FontPicker.tsx';
export { FileDrop, type FileDropProps, type FileDropValue } from './components/FileDrop.tsx';
export {
  ColorHarmonyPad,
  DEFAULT_HARMONY_VALUE,
  type ColorHarmonyPadProps,
  type ColorHarmonyValue,
  type HarmonyColors,
  type HarmonySurfaceMode,
} from './components/ColorHarmonyPad.tsx';

// Batch 1 Adaptive Atoms (15 core UI atoms across Desktop / Mobile / Web)
export {
  PraxisIconButton,
  PraxisToggleButton,
  type PraxisIconButtonProps,
  type PraxisToggleButtonProps,
} from './components/atoms/PraxisActionAtoms.tsx';
export {
  PraxisTextInput,
  PraxisTextArea,
  PraxisFieldLabel,
  PraxisFieldStatus,
  PraxisInputGroupText,
  type PraxisTextInputProps,
  type PraxisTextAreaProps,
  type PraxisFieldLabelProps,
  type PraxisFieldStatusProps,
  type PraxisInputGroupTextProps,
} from './components/atoms/PraxisInputAtoms.tsx';
export {
  PraxisCheckboxInput,
  PraxisCheckboxListItem,
  PraxisRadioListItem,
  PraxisSelectorOption,
  type PraxisCheckboxInputProps,
  type PraxisCheckboxListItemProps,
  type PraxisRadioListItemProps,
  type PraxisSelectorOptionProps,
} from './components/atoms/PraxisChoiceAtoms.tsx';
export {
  PraxisLink,
  PraxisTab,
  PraxisBreadcrumbItem,
  PraxisSegmentedControlItem,
  type PraxisLinkProps,
  type PraxisTabProps,
  type PraxisBreadcrumbItemProps,
  type PraxisSegmentedControlItemProps,
} from './components/atoms/PraxisNavAtoms.tsx';

// Batch 2 Adaptive Atoms (15 Overlays, Menus, Feedback & Identity atoms)
export {
  PraxisDialogHeader,
  PraxisDrawerHeader,
  PraxisDropdownMenuItem,
  PraxisDropdownMenuCheckboxItem,
  PraxisDropdownMenuRadioItem,
  PraxisDropdownMenuDivider,
  type PraxisDialogHeaderProps,
  type PraxisDrawerHeaderProps,
  type PraxisDropdownMenuItemProps,
  type PraxisDropdownMenuCheckboxItemProps,
  type PraxisDropdownMenuRadioItemProps,
  type PraxisDropdownMenuDividerProps,
} from './components/atoms/PraxisOverlayMenuAtoms.tsx';
export {
  PraxisAvatar,
  PraxisAvatarStatusDot,
  PraxisBadge,
  PraxisStatusDot,
  PraxisSpinner,
  PraxisSkeleton,
  PraxisToken,
  PraxisInfoTip,
  PraxisThumbnail,
  type PraxisAvatarProps,
  type PraxisAvatarStatusDotProps,
  type PraxisBadgeProps,
  type PraxisStatusDotProps,
  type PraxisSpinnerProps,
  type PraxisSkeletonProps,
  type PraxisTokenProps,
  type PraxisInfoTipProps,
  type PraxisThumbnailProps,
} from './components/atoms/PraxisFeedbackAtoms.tsx';

// Batch 3 Adaptive Atoms (15 Typography, Display, and Layout atoms — completes 54/54 Atoms)
export {
  PraxisHeading,
  PraxisText,
  PraxisCode,
  PraxisBlockquote,
  PraxisCitation,
  type PraxisHeadingProps,
  type PraxisTextProps,
  type PraxisTextSize,
  type PraxisCodeProps,
  type PraxisBlockquoteProps,
  type PraxisCitationProps,
} from './components/atoms/PraxisTypographyAtoms.tsx';
export {
  PraxisIcon,
  PraxisNavIcon,
  PraxisItem,
  PraxisStep,
  PraxisTimer,
  PraxisTimestamp,
  type PraxisIconProps,
  type PraxisNavIconProps,
  type PraxisItemProps,
  type PraxisStepProps,
  type PraxisTimerProps,
  type PraxisTimestampProps,
} from './components/atoms/PraxisDisplayAtoms.tsx';
export {
  FluentSelectionIndicator,
  type FluentSelectionIndicatorProps,
} from './components/atoms/FluentSelectionIndicator.tsx';
export {
  PraxisDivider,
  PraxisAspectRatio,
  PraxisCenter,
  PraxisVisuallyHidden,
  type PraxisDividerProps,
  type PraxisAspectRatioProps,
  type PraxisCenterProps,
  type PraxisVisuallyHiddenProps,
} from './components/atoms/PraxisLayoutAtoms.tsx';

// Component registry & 174+ Astryx catalog
export {
  PRAXIS_COMPONENT_REGISTRY,
  getAtomicStats,
  getComponentStats,
  type AtomicLevel,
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
