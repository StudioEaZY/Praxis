import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from '../PraxisKbd.tsx';
import { mergeSx } from '../../utils/mergeSx.ts';

const styles = stylex.create({
  iconBtnBase: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    cursor: 'pointer',
    userSelect: 'none',
    flexShrink: 0,
    transitionProperty: 'transform, background-color, border-color, border-radius, color',
    transitionDuration: '140ms',
    ':active': {
      transform: 'scale(0.94)',
    },
  },
  iconMdDesktop: {
    width: '32px',
    height: '32px',
    borderRadius: '4px',
  },
  iconSmDesktop: {
    width: '26px',
    height: '26px',
    borderRadius: '4px',
  },
  iconMdMobile: {
    width: '44px',
    height: '44px',
    borderRadius: '9999px',
    ':active': {
      borderRadius: '14px',
      transform: 'scale(0.95)',
    },
  },
  iconSmMobile: {
    width: '36px',
    height: '36px',
    borderRadius: '9999px',
    ':active': {
      borderRadius: '11px',
      transform: 'scale(0.95)',
    },
  },
  iconMdWeb: {
    width: '32px',
    height: '32px',
    borderRadius: '6px',
  },
  iconSmWeb: {
    width: '26px',
    height: '26px',
    borderRadius: '6px',
  },
  primary: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
    ':hover': {
      backgroundColor: praxisVars.buttonPrimaryHover,
    },
  },
  secondary: {
    backgroundColor: praxisVars.buttonSecondaryBg,
    color: praxisVars.buttonSecondaryText,
    borderColor: praxisVars.borderSubtle,
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
      borderColor: praxisVars.borderStrong,
    },
  },
  mobileTonalSecondary: {
    backgroundColor: praxisVars.surfaceTonal,
    color: praxisVars.textPrimary,
    borderColor: 'transparent',
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  ghost: {
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  disabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },
  toggleBase: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    lineHeight: 1,
    cursor: 'pointer',
    userSelect: 'none',
    borderWidth: '1px',
    borderStyle: 'solid',
    transitionProperty: 'transform, background-color, border-color, border-radius, color',
    transitionDuration: '140ms',
    whiteSpace: 'nowrap',
  },
  toggleDesktop: {
    height: '32px',
    paddingInline: '12px',
    borderRadius: '4px',
    fontSize: '13px',
    fontWeight: 400,
    backgroundColor: praxisVars.buttonSecondaryBg,
    color: praxisVars.textPrimary,
    borderColor: praxisVars.borderSubtle,
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
      borderColor: praxisVars.borderStrong,
    },
  },
  toggleDesktopPressed: {
    backgroundColor: praxisVars.accentPrimary,
    color: praxisVars.accentContrast,
    borderColor: praxisVars.accentPrimary,
    fontWeight: 500,
    ':hover': {
      backgroundColor: praxisVars.accentPrimary,
      borderColor: praxisVars.accentPrimary,
    },
  },
  toggleMobile: {
    height: '44px',
    paddingInline: '18px',
    borderRadius: '9999px',
    fontSize: '14px',
    backgroundColor: praxisVars.surfaceTonal,
    color: praxisVars.textPrimary,
    borderColor: 'transparent',
    ':active': {
      transform: 'scale(0.96)',
    },
  },
  toggleMobilePressed: {
    borderRadius: '14px',
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  toggleWeb: {
    height: '32px',
    paddingInline: '12px',
    borderRadius: '6px',
    fontSize: '12.5px',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    borderColor: praxisVars.borderSubtle,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
      borderColor: praxisVars.borderStrong,
    },
  },
  toggleWebPressed: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
    borderColor: praxisVars.buttonPrimaryBg,
  },
});

export interface PraxisIconButtonProps {
  icon: React.ReactNode;
  ariaLabel: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  shortcut?: string | string[];
  isDisabled?: boolean;
  onClick?: () => void;
}

/**
 * Adaptive IconButton Atom:
 * - Desktop (`fluent-flat`): crisp 4px Fluent square with native title shortcut hint
 * - Mobile (`m3-pill`): 44px circular M3 tonal touch button that shape-morphs on tap
 * - Web (`monochrome-studio`): crisp 6px monochrome studio square
 */
export function PraxisIconButton({
  icon,
  ariaLabel,
  variant = 'secondary',
  size = 'md',
  shortcut,
  isDisabled = false,
  onClick,
}: PraxisIconButtonProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const sizeStyle = isMobile
    ? size === 'sm'
      ? styles.iconSmMobile
      : styles.iconMdMobile
    : isDesktop
      ? size === 'sm'
        ? styles.iconSmDesktop
        : styles.iconMdDesktop
      : size === 'sm'
        ? styles.iconSmWeb
        : styles.iconMdWeb;

  const variantStyle =
    variant === 'primary'
      ? styles.primary
      : variant === 'ghost'
        ? styles.ghost
        : isMobile
          ? styles.mobileTonalSecondary
          : styles.secondary;

  const shortcutText = Array.isArray(shortcut) ? shortcut.join('+') : shortcut;
  const titleText = showKeyboardHints && shortcutText ? `${ariaLabel} (${shortcutText})` : ariaLabel;

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={titleText}
      disabled={isDisabled}
      onClick={onClick}
      {...mergeSx(
        stylex.props(styles.iconBtnBase, sizeStyle, variantStyle, isDisabled && styles.disabled),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {icon}
    </button>
  );
}

export interface PraxisToggleButtonProps {
  label: string;
  icon?: React.ReactNode;
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (pressed: boolean) => void;
  shortcut?: string | string[];
  isDisabled?: boolean;
}

/**
 * Adaptive ToggleButton Atom:
 * - Desktop: 32px Fluent flat toggle with bottom 2px accent indicator + Kbd cap
 * - Mobile: 44px M3 Expressive pill that shape-morphs into a 14px rounded rectangle when active
 * - Web: 32px monochrome studio toggle flipping from hairline outline to crisp solid fill
 */
export function PraxisToggleButton({
  label,
  icon,
  pressed: controlledPressed,
  defaultPressed = false,
  onChange,
  shortcut,
  isDisabled = false,
}: PraxisToggleButtonProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isPressed = controlledPressed ?? internalPressed;

  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const handleToggle = () => {
    if (isDisabled) return;
    const next = !isPressed;
    if (controlledPressed === undefined) setInternalPressed(next);
    onChange?.(next);
  };

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      disabled={isDisabled}
      onClick={handleToggle}
      {...mergeSx(
        stylex.props(
          styles.toggleBase,
          isMobile
            ? styles.toggleMobile
            : isDesktop
              ? styles.toggleDesktop
              : styles.toggleWeb,
          isPressed &&
            (isMobile
              ? styles.toggleMobilePressed
              : isDesktop
                ? styles.toggleDesktopPressed
                : styles.toggleWebPressed),
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {icon}
      <span>{label}</span>
      {shortcut && showKeyboardHints && !isMobile && (
        <PraxisKbd keys={shortcut} tone={isPressed ? 'onPrimary' : 'neutral'} />
      )}
    </button>
  );
}
