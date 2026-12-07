import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, X } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from '../PraxisKbd.tsx';

const styles = stylex.create({
  headerWrap: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    backgroundColor: praxisVars.surfacePanel,
  },
  headerDivider: {
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
  },
  grabberWrap: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '8px',
    paddingBottom: '2px',
  },
  grabberBar: {
    width: '32px',
    height: '4px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.borderStrong,
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    width: '100%',
  },
  headerDesktop: {
    paddingInline: '14px',
    paddingBlock: '10px',
  },
  headerMobile: {
    paddingInline: '16px',
    paddingBlock: '12px',
  },
  headerWeb: {
    paddingInline: '16px',
    paddingBlock: '12px',
  },
  titleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: 0,
    flex: 1,
  },
  titleDesktop: {
    margin: 0,
    fontSize: '14px',
    fontWeight: 500,
    color: praxisVars.textPrimary,
    lineHeight: 1.25,
  },
  titleMobile: {
    margin: 0,
    fontSize: '16.5px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
    lineHeight: 1.3,
  },
  titleWeb: {
    margin: 0,
    fontSize: '15px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
    lineHeight: 1.3,
  },
  subtitle: {
    margin: 0,
    marginTop: '2px',
    fontSize: '12px',
    color: praxisVars.textSecondary,
    lineHeight: 1.4,
  },
  closeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    flexShrink: 0,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  closeDesktop: {
    width: '28px',
    height: '28px',
    borderRadius: '4px',
  },
  closeMobile: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
  },
  closeWeb: {
    width: '28px',
    height: '28px',
    borderRadius: '6px',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    width: '100%',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    textAlign: 'left',
    cursor: 'pointer',
    transitionProperty: 'background-color, color',
    transitionDuration: '100ms',
  },
  menuItemDesktop: {
    minHeight: '28px',
    paddingInline: '9px',
    paddingBlock: '4px',
    borderRadius: '4px',
    fontSize: '12.5px',
    fontWeight: 400,
    ':hover': {
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  menuItemMobile: {
    minHeight: '44px',
    paddingInline: '12px',
    paddingBlock: '8px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 500,
    ':active': {
      backgroundColor: praxisVars.surfaceTonal,
    },
  },
  menuItemWeb: {
    minHeight: '32px',
    paddingInline: '10px',
    paddingBlock: '5px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: 400,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  menuItemDestructive: {
    color: '#ef4444',
  },
  menuItemDisabled: {
    opacity: 0.45,
    pointerEvents: 'none',
  },
  leadSlot: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '16px',
    height: '16px',
    flexShrink: 0,
    color: praxisVars.textSecondary,
  },
  dividerWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingBlock: '4px',
    width: '100%',
  },
  dividerLine: {
    height: '1px',
    width: '100%',
    backgroundColor: praxisVars.borderSubtle,
  },
  dividerLabel: {
    paddingInline: '9px',
    fontSize: '10.5px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    color: praxisVars.textMuted,
  },
});

export interface PraxisDialogHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  onOpenChange?: (isOpen: boolean) => void;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  hasDivider?: boolean;
}

/**
 * Adaptive DialogHeader Atom matching @astryxdesign/core/Dialog:
 * Renders compact Desktop header with optional `Esc` hint vs spacious Mobile header.
 */
export function PraxisDialogHeader({
  title,
  subtitle,
  onOpenChange,
  startContent,
  endContent,
  hasDivider = true,
}: PraxisDialogHeaderProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <div {...stylex.props(styles.headerWrap, hasDivider && styles.headerDivider)}>
      <div
        {...stylex.props(
          styles.headerRow,
          isMobile ? styles.headerMobile : isDesktop ? styles.headerDesktop : styles.headerWeb,
        )}
      >
        <div {...stylex.props(styles.titleGroup)}>
          {startContent}
          <div style={{ minWidth: 0 }}>
            <h2
              {...stylex.props(
                isMobile ? styles.titleMobile : isDesktop ? styles.titleDesktop : styles.titleWeb,
              )}
            >
              {title}
            </h2>
            {subtitle && <p {...stylex.props(styles.subtitle)}>{subtitle}</p>}
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {endContent}
          {showKeyboardHints && isDesktop && onOpenChange && <PraxisKbd keys="esc" />}
          {onOpenChange && (
            <button
              type="button"
              aria-label="Close dialog"
              onClick={() => onOpenChange(false)}
              {...stylex.props(
                styles.closeBtn,
                isMobile ? styles.closeMobile : isDesktop ? styles.closeDesktop : styles.closeWeb,
              )}
            >
              <X size={isMobile ? 18 : 14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export interface PraxisDrawerHeaderProps extends PraxisDialogHeaderProps {
  showGrabber?: boolean;
}

/**
 * Adaptive DrawerHeader Atom matching @astryxdesign/core/Drawer:
 * Displays a sheet grabber handle on Mobile bottom/side sheets while keeping Desktop docked compact.
 */
export function PraxisDrawerHeader({
  title,
  subtitle,
  onOpenChange,
  startContent,
  endContent,
  hasDivider = true,
  showGrabber = true,
}: PraxisDrawerHeaderProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <div {...stylex.props(styles.headerWrap, hasDivider && styles.headerDivider)}>
      {isMobile && showGrabber && (
        <div {...stylex.props(styles.grabberWrap)}>
          <span {...stylex.props(styles.grabberBar)} aria-hidden="true" />
        </div>
      )}
      <div
        {...stylex.props(
          styles.headerRow,
          isMobile ? styles.headerMobile : isDesktop ? styles.headerDesktop : styles.headerWeb,
        )}
      >
        <div {...stylex.props(styles.titleGroup)}>
          {startContent}
          <div style={{ minWidth: 0 }}>
            <h2
              {...stylex.props(
                isMobile ? styles.titleMobile : isDesktop ? styles.titleDesktop : styles.titleWeb,
              )}
            >
              {title}
            </h2>
            {subtitle && <p {...stylex.props(styles.subtitle)}>{subtitle}</p>}
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {endContent}
          {onOpenChange && (
            <button
              type="button"
              aria-label="Close drawer"
              onClick={() => onOpenChange(false)}
              {...stylex.props(
                styles.closeBtn,
                isMobile ? styles.closeMobile : isDesktop ? styles.closeDesktop : styles.closeWeb,
              )}
            >
              <X size={isMobile ? 18 : 14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export interface PraxisDropdownMenuItemProps {
  label: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  endContent?: React.ReactNode;
  shortcut?: string | string[];
  tone?: 'default' | 'destructive';
  isDisabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Adaptive DropdownMenuItem Atom:
 * - Desktop: 28px Fluent row with regular weight & inline shortcut cap
 * - Mobile: 44px clean touch row (no pill clutter)
 * - Web: 32px monochrome studio row
 */
export function PraxisDropdownMenuItem({
  label,
  description,
  icon,
  endContent,
  shortcut,
  tone = 'default',
  isDisabled = false,
  onClick,
}: PraxisDropdownMenuItemProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="menuitem"
      disabled={isDisabled}
      onClick={onClick}
      {...stylex.props(
        styles.menuItem,
        isMobile
          ? styles.menuItemMobile
          : isDesktop
            ? styles.menuItemDesktop
            : styles.menuItemWeb,
        tone === 'destructive' && styles.menuItemDestructive,
        isDisabled && styles.menuItemDisabled,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        {icon && (
          <span
            {...stylex.props(styles.leadSlot)}
            style={tone === 'destructive' ? { color: '#ef4444' } : undefined}
          >
            {icon}
          </span>
        )}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
          <span>{label}</span>
          {description && (
            <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>{description}</span>
          )}
        </span>
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        {endContent}
        {shortcut && showKeyboardHints && !isMobile && <PraxisKbd keys={shortcut} />}
      </span>
    </button>
  );
}

export interface PraxisDropdownMenuCheckboxItemProps {
  label: React.ReactNode;
  description?: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  shortcut?: string | string[];
  isDisabled?: boolean;
  onChange?: (checked: boolean) => void;
}

/**
 * Adaptive DropdownMenuCheckboxItem Atom with clean leading check slot & keyboard shortcut.
 */
export function PraxisDropdownMenuCheckboxItem({
  label,
  description,
  checked: controlledChecked,
  defaultChecked = false,
  shortcut,
  isDisabled = false,
  onChange,
}: PraxisDropdownMenuCheckboxItemProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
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
      role="menuitemcheckbox"
      aria-checked={checked}
      disabled={isDisabled}
      onClick={toggle}
      {...stylex.props(
        styles.menuItem,
        isMobile
          ? styles.menuItemMobile
          : isDesktop
            ? styles.menuItemDesktop
            : styles.menuItemWeb,
        isDisabled && styles.menuItemDisabled,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <span
          {...stylex.props(styles.leadSlot)}
          style={{ color: checked ? 'var(--praxis-accent-primary)' : 'transparent' }}
        >
          <Check size={isMobile ? 15 : 13} strokeWidth={2.5} />
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span>{label}</span>
          {description && (
            <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>{description}</span>
          )}
        </span>
      </span>
      {shortcut && showKeyboardHints && !isMobile && <PraxisKbd keys={shortcut} />}
    </button>
  );
}

export interface PraxisDropdownMenuRadioItemProps {
  label: React.ReactNode;
  description?: React.ReactNode;
  checked: boolean;
  shortcut?: string | string[];
  isDisabled?: boolean;
  onSelect: () => void;
}

/**
 * Adaptive DropdownMenuRadioItem Atom with exclusive leading radio dot.
 */
export function PraxisDropdownMenuRadioItem({
  label,
  description,
  checked,
  shortcut,
  isDisabled = false,
  onSelect,
}: PraxisDropdownMenuRadioItemProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked}
      disabled={isDisabled}
      onClick={onSelect}
      {...stylex.props(
        styles.menuItem,
        isMobile
          ? styles.menuItemMobile
          : isDesktop
            ? styles.menuItemDesktop
            : styles.menuItemWeb,
        isDisabled && styles.menuItemDisabled,
      )}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <span {...stylex.props(styles.leadSlot)}>
          {checked && (
            <span
              style={{
                width: isMobile ? 8 : 6,
                height: isMobile ? 8 : 6,
                borderRadius: 9999,
                background: isDesktop
                  ? 'var(--praxis-accent-primary)'
                  : 'var(--praxis-text-primary)',
              }}
            />
          )}
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <span style={{ fontWeight: checked ? 500 : 400 }}>{label}</span>
          {description && (
            <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>{description}</span>
          )}
        </span>
      </span>
      {shortcut && showKeyboardHints && !isMobile && <PraxisKbd keys={shortcut} />}
    </button>
  );
}

export interface PraxisDropdownMenuDividerProps {
  label?: string;
}

/**
 * Adaptive DropdownMenuDivider Atom with optional uppercase section caption.
 */
export function PraxisDropdownMenuDivider({ label }: PraxisDropdownMenuDividerProps) {
  return (
    <div role="separator" {...stylex.props(styles.dividerWrap)}>
      <div {...stylex.props(styles.dividerLine)} />
      {label && <span {...stylex.props(styles.dividerLabel)}>{label}</span>}
    </div>
  );
}
