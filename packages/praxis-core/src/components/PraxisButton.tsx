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
  praxisBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '7px',
    height: praxisVars.controlHeight,
    borderRadius: praxisVars.radiusControl,
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    fontSize: '12.5px',
    paddingInline: '12px',
    cursor: 'pointer',
    borderWidth: '1px',
    borderStyle: 'solid',
    transitionProperty: 'transform, background-color, border-color, box-shadow',
    transitionDuration: '140ms',
    userSelect: 'none',
    ':active': {
      transform: 'scale(0.975)',
    },
  },
  primary: {
    backgroundColor: praxisVars.accentPrimary,
    color: praxisVars.accentContrast,
    borderColor: 'transparent',
  },
  secondary: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    borderColor: praxisVars.borderSubtle,
  },
  ghost: {
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    borderColor: 'transparent',
  },
  mobileSpacious: {
    paddingInline: '18px',
    fontSize: '14px',
    fontWeight: 600,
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
  shortcut?: string[];
  touchHint?: string;
  isDisabled?: boolean;
  onClick?: () => void;
  useAstryxBase?: boolean;
}

/**
 * Behavioral Button: uses Astryx Button semantics (`label`, `isDisabled`) with
 * platform-adaptive density, tactile grain on Mobile, and automatic shortcut keycaps on Desktop.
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
  const { effectiveBehaviorPlatform, platform } = usePraxisBehavior();

  if (useAstryxBase) {
    return (
      <span {...stylex.props(styles.wrapper)}>
        <AstryxButton
          label={label}
          variant={variant}
          size={platform === 'desktop' ? 'sm' : platform === 'mobile' ? 'lg' : 'md'}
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
          styles.praxisBtn,
          variant === 'primary' && styles.primary,
          variant === 'secondary' && styles.secondary,
          variant === 'ghost' && styles.ghost,
          effectiveBehaviorPlatform === 'mobile' && styles.mobileSpacious,
          isDisabled && styles.disabled,
        ),
        platform === 'mobile' ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {icon}
      <span>{label}</span>
      {shortcut && <PraxisKbd keys={shortcut} touchFallback={touchHint} />}
    </button>
  );
}
