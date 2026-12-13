import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Minus } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from '../PraxisKbd.tsx';
import { mergeSx } from '../../utils/mergeSx.ts';
import { FluentSelectionIndicator } from './FluentSelectionIndicator.tsx';

const styles = stylex.create({
  checkRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '9px',
    cursor: 'pointer',
    userSelect: 'none',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
  },
  checkRowMobile: {
    minHeight: '44px',
    paddingInline: '6px',
  },
  boxBase: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: 'transparent',
    color: praxisVars.buttonPrimaryText,
    transitionProperty: 'background-color, border-color, transform, border-radius',
    transitionDuration: '130ms',
  },
  boxDesktop: {
    width: '16px',
    height: '16px',
    borderRadius: '3px',
  },
  boxDesktopChecked: {
    backgroundColor: praxisVars.accentPrimary,
    borderColor: praxisVars.accentPrimary,
    color: praxisVars.accentContrast,
  },
  boxMobile: {
    width: '20px',
    height: '20px',
    borderRadius: '6px',
  },
  boxMobileChecked: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    borderColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  boxWeb: {
    width: '16px',
    height: '16px',
    borderRadius: '4px',
  },
  boxWebChecked: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    borderColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  listItemBase: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    width: '100%',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    cursor: 'pointer',
    textAlign: 'left',
    transitionProperty: 'background-color, border-color, border-radius',
    transitionDuration: '140ms',
  },
  listItemDesktop: {
    minHeight: '34px',
    paddingInline: '11px',
    paddingBlock: '5px',
    borderRadius: '4px',
    borderColor: 'transparent',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  listItemDesktopActive: {
    backgroundColor: praxisVars.surfaceElevated,
  },
  listItemMobile: {
    minHeight: '54px',
    paddingInline: '14px',
    paddingBlock: '10px',
    borderRadius: '14px',
    backgroundColor: praxisVars.surfaceTonal,
    borderColor: 'transparent',
  },
  listItemMobileActive: {
    backgroundColor: praxisVars.accentSoft,
    borderColor: praxisVars.accentPrimary,
  },
  listItemWeb: {
    minHeight: '40px',
    paddingInline: '10px',
    paddingBlock: '7px',
    borderRadius: '6px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      borderColor: praxisVars.borderStrong,
    },
  },
  listItemWebActive: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.borderStrong,
  },
  radioRing: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    borderWidth: '1.5px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    flexShrink: 0,
    transitionProperty: 'border-color, background-color',
    transitionDuration: '130ms',
  },
  radioSmall: {
    width: '16px',
    height: '16px',
  },
  radioLarge: {
    width: '20px',
    height: '20px',
  },
  radioDotDesktop: {
    width: '8px',
    height: '8px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
  },
  radioDotMono: {
    width: '8px',
    height: '8px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.buttonPrimaryBg,
  },
  optionRowDesktop: {
    minHeight: '28px',
    paddingInline: '11px',
    paddingBlock: '4px',
    borderRadius: '4px',
    borderColor: 'transparent',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  optionRowDesktopSelected: {
    backgroundColor: praxisVars.surfaceElevated,
  },
  optionRowMobile: {
    minHeight: '48px',
    paddingInline: '14px',
    paddingBlock: '8px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceTonal,
    borderColor: 'transparent',
  },
  optionRowMobileSelected: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  optionRowWeb: {
    minHeight: '32px',
    paddingInline: '10px',
    paddingBlock: '5px',
    borderRadius: '6px',
    borderColor: 'transparent',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  optionRowWebSelected: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.borderStrong,
  },
  disabled: {
    opacity: 0.45,
    pointerEvents: 'none',
  },
});

export interface PraxisCheckboxInputProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  label?: string;
  isDisabled?: boolean;
  onChange?: (checked: boolean) => void;
}

/**
 * Adaptive CheckboxInput Atom:
 * - Desktop: 16px Fluent 3px box with accent fill
 * - Mobile: 20px rounded M3 box with 44px touch target
 * - Web: 16px high-contrast monochrome shadcn checkbox
 */
export function PraxisCheckboxInput({
  checked: controlledChecked,
  defaultChecked = false,
  indeterminate = false,
  label,
  isDisabled = false,
  onChange,
}: PraxisCheckboxInputProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = controlledChecked ?? internalChecked;

  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const toggle = () => {
    if (isDisabled) return;
    const next = !checked;
    if (controlledChecked === undefined) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      disabled={isDisabled}
      onClick={toggle}
      {...stylex.props(
        styles.checkRow,
        isMobile && styles.checkRowMobile,
        isDisabled && styles.disabled,
      )}
      style={{ background: 'transparent', border: 'none', padding: isMobile ? '0 4px' : 0 }}
    >
      <span
        {...stylex.props(
          styles.boxBase,
          isMobile ? styles.boxMobile : isDesktop ? styles.boxDesktop : styles.boxWeb,
          (checked || indeterminate) &&
            (isMobile
              ? styles.boxMobileChecked
              : isDesktop
                ? styles.boxDesktopChecked
                : styles.boxWebChecked),
        )}
      >
        {indeterminate ? (
          <Minus size={isMobile ? 13 : 11} strokeWidth={2.7} />
        ) : checked ? (
          <Check size={isMobile ? 13 : 11} strokeWidth={2.7} />
        ) : null}
      </span>
      {label && <span style={{ fontSize: isMobile ? 14 : 12.5 }}>{label}</span>}
    </button>
  );
}

export interface PraxisCheckboxListItemProps {
  label: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  shortcut?: string | string[];
  isDisabled?: boolean;
  onChange?: (checked: boolean) => void;
}

/**
 * Adaptive CheckboxListItem Atom combining checkbox state, row density, and keyboard/touch cues.
 */
export function PraxisCheckboxListItem({
  label,
  description,
  checked: controlledChecked,
  defaultChecked = false,
  shortcut,
  isDisabled = false,
  onChange,
}: PraxisCheckboxListItemProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = controlledChecked ?? internalChecked;

  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const handleToggle = () => {
    if (isDisabled) return;
    const next = !checked;
    if (controlledChecked === undefined) setInternalChecked(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={isDisabled}
      onClick={handleToggle}
      {...mergeSx(
        stylex.props(
          styles.listItemBase,
          isMobile
            ? styles.listItemMobile
            : isDesktop
              ? styles.listItemDesktop
              : styles.listItemWeb,
          checked &&
            (isMobile
              ? styles.listItemMobileActive
              : isDesktop
                ? styles.listItemDesktopActive
                : styles.listItemWebActive),
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        {isDesktop && <FluentSelectionIndicator active={checked} />}
        <span
          {...stylex.props(
            styles.boxBase,
            isMobile ? styles.boxMobile : isDesktop ? styles.boxDesktop : styles.boxWeb,
            checked &&
              (isMobile
                ? styles.boxMobileChecked
                : isDesktop
                  ? styles.boxDesktopChecked
                  : styles.boxWebChecked),
          )}
        >
          {checked && <Check size={isMobile ? 13 : 11} strokeWidth={2.7} />}
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
          <span style={{ fontSize: isMobile ? 14 : 12.5, fontWeight: 600 }}>{label}</span>
          {description && (
            <span style={{ fontSize: isMobile ? 12 : 11, color: 'var(--praxis-text-muted)' }}>
              {description}
            </span>
          )}
        </span>
      </span>
      {shortcut && showKeyboardHints && !isMobile && <PraxisKbd keys={shortcut} />}
    </button>
  );
}

export interface PraxisRadioListItemProps {
  label: string;
  description?: string;
  checked: boolean;
  badge?: string;
  isDisabled?: boolean;
  onSelect: () => void;
}

/**
 * Adaptive RadioListItem Atom with M3 tonal cards vs Fluent/Web crisp radio rows.
 */
export function PraxisRadioListItem({
  label,
  description,
  checked,
  badge,
  isDisabled = false,
  onSelect,
}: PraxisRadioListItemProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={isDisabled}
      onClick={onSelect}
      {...mergeSx(
        stylex.props(
          styles.listItemBase,
          isMobile
            ? styles.listItemMobile
            : isDesktop
              ? styles.listItemDesktop
              : styles.listItemWeb,
          checked &&
            (isMobile
              ? styles.listItemMobileActive
              : isDesktop
                ? styles.listItemDesktopActive
                : styles.listItemWebActive),
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        {isDesktop && <FluentSelectionIndicator active={checked} />}
        <span
          {...stylex.props(styles.radioRing, isMobile ? styles.radioLarge : styles.radioSmall)}
          style={
            checked
              ? {
                  borderColor: isDesktop
                    ? 'var(--praxis-accent-primary)'
                    : 'var(--praxis-button-primary-bg)',
                }
              : undefined
          }
        >
          {checked && (
            <span
              {...stylex.props(isDesktop ? styles.radioDotDesktop : styles.radioDotMono)}
            />
          )}
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontSize: isMobile ? 14 : 12.5, fontWeight: 600 }}>{label}</span>
          {description && (
            <span style={{ fontSize: isMobile ? 12 : 11, color: 'var(--praxis-text-muted)' }}>
              {description}
            </span>
          )}
        </span>
      </span>
      {badge && (
        <span
          style={{
            fontSize: 10.5,
            fontFamily: 'var(--praxis-font-mono)',
            padding: '2px 7px',
            borderRadius: 9999,
            background: 'var(--praxis-surface-inset)',
            color: 'var(--praxis-text-secondary)',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

export interface PraxisSelectorOptionProps {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  shortcut?: string | string[];
  isSelected?: boolean;
  isDisabled?: boolean;
  onSelect?: () => void;
}

/**
 * Adaptive SelectorOption Atom:
 * - Desktop: Fluent 2 vertical left indicator pill + shortcut cap
 * - Mobile: M3 Expressive full-pill active row
 * - Web: Crisp studio option with trailing check indicator
 */
export function PraxisSelectorOption({
  label,
  description,
  icon,
  shortcut,
  isSelected = false,
  isDisabled = false,
  onSelect,
}: PraxisSelectorOptionProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      disabled={isDisabled}
      onClick={onSelect}
      {...stylex.props(
        styles.listItemBase,
        isMobile
          ? styles.optionRowMobile
          : isDesktop
            ? styles.optionRowDesktop
            : styles.optionRowWeb,
        isSelected &&
          (isMobile
            ? styles.optionRowMobileSelected
            : isDesktop
              ? styles.optionRowDesktopSelected
              : styles.optionRowWebSelected),
        isDisabled && styles.disabled,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        {isDesktop && <FluentSelectionIndicator active={isSelected} />}
        {icon && <span style={{ display: 'inline-flex', opacity: 0.85 }}>{icon}</span>}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
          <span style={{ fontSize: isMobile ? 14 : 12.5, fontWeight: isSelected ? 600 : 500 }}>
            {label}
          </span>
          {description && (
            <span
              style={{
                fontSize: 11,
                color: isSelected && isMobile ? 'inherit' : 'var(--praxis-text-muted)',
                opacity: isSelected && isMobile ? 0.85 : 1,
              }}
            >
              {description}
            </span>
          )}
        </span>
      </span>

      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        {shortcut && showKeyboardHints && !isMobile && (
          <PraxisKbd keys={shortcut} />
        )}
        {isSelected && <Check size={13} />}
      </span>
    </button>
  );
}
