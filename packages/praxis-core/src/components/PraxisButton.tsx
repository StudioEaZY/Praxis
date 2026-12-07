import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Button as AstryxButton } from '@astryxdesign/core/Button';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from './PraxisKbd.tsx';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  wrapper: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    height: praxisVars.controlHeight,
    borderRadius: praxisVars.radiusControl,
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    fontSize: '12.5px',
    lineHeight: 1,
    paddingInline: '12px',
    cursor: 'pointer',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    transitionProperty: 'transform, background-color, border-color, box-shadow, border-radius, opacity',
    transitionDuration: '140ms',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    ':active': {
      transform: 'scale(0.975)',
    },
  },
  primary: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
    boxShadow: praxisVars.specularHighlight,
    ':hover': {
      backgroundColor: praxisVars.buttonPrimaryHover,
    },
  },
  desktopFlatPrimary: {
    boxShadow: 'none',
    fontSize: '13px',
    fontWeight: 600,
    paddingInline: '14px',
    height: '32px',
    borderRadius: praxisVars.radiusControl,
  },
  secondary: {
    backgroundColor: praxisVars.buttonSecondaryBg,
    color: praxisVars.buttonSecondaryText,
    borderColor: praxisVars.borderSubtle,
    boxShadow: praxisVars.specularHighlight,
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
      borderColor: praxisVars.borderStrong,
    },
  },
  desktopFlatSecondary: {
    boxShadow: 'none',
    fontSize: '13px',
    fontWeight: 600,
    paddingInline: '14px',
    height: '32px',
    borderRadius: praxisVars.radiusControl,
    borderBottomColor: praxisVars.borderStrong,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    borderColor: 'transparent',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  desktopSize: {
    fontSize: '13px',
    fontWeight: 600,
    paddingInline: '14px',
    height: '32px',
  },
  mobileExpressive: {
    borderRadius: praxisVars.radiusPill,
    paddingInline: '20px',
    fontSize: '14px',
    fontWeight: 600,
    ':active': {
      borderRadius: praxisVars.radiusControl,
      transform: 'scale(0.97)',
    },
  },
  disabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
  },
});

export interface PraxisButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: React.ReactNode;
  shortcut?: string | string[];
  touchHint?: string;
  isDisabled?: boolean;
  onClick?: () => void;
  useAstryxBase?: boolean;
}

/**
 * Behavioral Button:
 * - Web: shadcn/ui × Toolcraft crisp monochrome primary & hairline secondary
 * - Desktop: Fluent 2 × Apple Liquid Glass specular blue primary & frosted secondary
 * - Mobile: Material Design 3 Expressive pill with shape-morph press & tonal secondary container
 */
export function PraxisButton({
  label,
  variant = 'secondary',
  icon,
  shortcut,
  touchHint,
  isDisabled = false,
  onClick,
  useAstryxBase = false,
}: PraxisButtonProps) {
  const { buttonStyle, basePlatform, touchCapable } = usePraxisBehavior();
  const isMobilePill = buttonStyle === 'm3-pill';
  const isFluent = buttonStyle === 'fluent-flat';

  if (useAstryxBase) {
    return (
      <span {...stylex.props(styles.wrapper)}>
        <AstryxButton
          label={label}
          variant={variant}
          size={basePlatform === 'desktop' ? 'sm' : basePlatform === 'mobile' ? 'lg' : 'md'}
          icon={icon}
          isDisabled={isDisabled}
          onClick={onClick}
        />
        {shortcut && <PraxisKbd keys={shortcut} touchFallback={touchHint} />}
      </span>
    );
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      {...mergeSx(
        stylex.props(
          styles.base,
          variant === 'primary' && styles.primary,
          variant === 'secondary' && styles.secondary,
          variant === 'ghost' && styles.ghost,
          isFluent && styles.desktopSize,
          isFluent && variant === 'primary' && styles.desktopFlatPrimary,
          isFluent && variant === 'secondary' && styles.desktopFlatSecondary,
          isMobilePill && styles.mobileExpressive,
          isDisabled && styles.disabled,
        ),
        isMobilePill || touchCapable ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {icon}
      <span>{label}</span>
      {shortcut && (
        <PraxisKbd
          keys={shortcut}
          tone={variant === 'primary' ? 'onPrimary' : 'neutral'}
          touchFallback={touchHint}
        />
      )}
    </button>
  );
}
