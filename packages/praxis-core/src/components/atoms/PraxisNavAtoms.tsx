import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../../utils/mergeSx.ts';

const styles = stylex.create({
  linkBase: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    cursor: 'pointer',
    textDecoration: 'none',
    transitionProperty: 'color, background-color, opacity',
    transitionDuration: '120ms',
  },
  linkDesktop: {
    fontSize: '12.5px',
    color: praxisVars.accentPrimary,
    ':hover': {
      textDecoration: 'underline',
    },
  },
  linkMobile: {
    fontSize: '14px',
    fontWeight: 600,
    color: praxisVars.accentPrimary,
    paddingInline: '10px',
    paddingBlock: '7px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
  },
  linkWeb: {
    fontSize: '13px',
    color: praxisVars.textPrimary,
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
    ':hover': {
      opacity: 0.78,
    },
  },
  linkAlwaysUnderline: {
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
  },
  linkNoUnderline: {
    textDecoration: 'none',
  },
  tabBase: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    borderWidth: 0,
    fontFamily: praxisVars.fontUi,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    position: 'relative',
    transitionProperty: 'background-color, color, border-radius, box-shadow',
    transitionDuration: '140ms',
  },
  tabDesktop: {
    height: '30px',
    paddingInline: '10px',
    borderRadius: '4px',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  tabDesktopActive: {
    color: praxisVars.textPrimary,
    boxShadow: `inset 0 -2px 0 ${praxisVars.accentPrimary}`,
  },
  tabMobile: {
    height: '40px',
    paddingInline: '16px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceTonal,
    color: praxisVars.textSecondary,
    fontSize: '13.5px',
  },
  tabMobileActive: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  tabWeb: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    ':hover': {
      color: praxisVars.textPrimary,
    },
  },
  tabWebActive: {
    color: praxisVars.textPrimary,
    boxShadow: `inset 0 -2px 0 ${praxisVars.textPrimary}`,
  },
  tabBadge: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textMuted,
  },
  crumbWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  },
  crumbBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontFamily: praxisVars.fontUi,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  crumbDesktop: {
    fontSize: '12px',
    paddingInline: '5px',
    paddingBlock: '2px',
    borderRadius: '4px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  crumbMobile: {
    fontSize: '12.5px',
    fontWeight: 600,
    height: '32px',
    paddingInline: '12px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.surfaceTonal,
  },
  crumbWeb: {
    fontSize: '12.5px',
    paddingInline: '2px',
    ':hover': {
      color: praxisVars.textPrimary,
    },
  },
  crumbCurrent: {
    color: praxisVars.textPrimary,
    fontWeight: 600,
    cursor: 'default',
  },
  segItemBase: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '5px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontFamily: praxisVars.fontUi,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transitionProperty: 'background-color, color, border-radius',
    transitionDuration: '120ms',
  },
  segItemDesktop: {
    height: '24px',
    paddingInline: '9px',
    borderRadius: '4px',
    fontSize: '11.5px',
  },
  segItemMobile: {
    height: '36px',
    paddingInline: '14px',
    borderRadius: '9999px',
    fontSize: '13px',
  },
  segItemWeb: {
    height: '28px',
    paddingInline: '10px',
    borderRadius: '5px',
    fontSize: '12px',
  },
  segItemActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
  },
  segItemMobileActive: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
  },
  disabled: {
    opacity: 0.45,
    pointerEvents: 'none',
  },
});

export interface PraxisLinkProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  underline?: 'hover' | 'always' | 'none';
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Adaptive Link Atom:
 * - Desktop: Fluent accent blue link
 * - Mobile: M3 Expressive pill touch chip
 * - Web: High-contrast shadcn underlined link
 */
export function PraxisLink({
  children,
  href = '#components',
  external = false,
  underline = 'hover',
  onClick,
}: PraxisLinkProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      onClick={(e) => {
        if (!external && href.startsWith('#')) {
          e.preventDefault();
        }
        onClick?.(e);
      }}
      {...stylex.props(
        styles.linkBase,
        isMobile ? styles.linkMobile : isDesktop ? styles.linkDesktop : styles.linkWeb,
        underline === 'always' && styles.linkAlwaysUnderline,
        underline === 'none' && styles.linkNoUnderline,
      )}
    >
      <span>{children}</span>
      {external && <ExternalLink size={isMobile ? 13 : 11} />}
    </a>
  );
}

export interface PraxisTabProps {
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  isActive?: boolean;
  isDisabled?: boolean;
  onClick?: () => void;
}

/**
 * Adaptive Tab Atom:
 * - Desktop: 30px Fluent tab with bottom accent bar
 * - Mobile: 40px M3 Expressive pill tab
 * - Web: 32px Toolcraft bottom hairline active tab
 */
export function PraxisTab({
  label,
  icon,
  badge,
  isActive = false,
  isDisabled = false,
  onClick,
}: PraxisTabProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      disabled={isDisabled}
      onClick={onClick}
      {...mergeSx(
        stylex.props(
          styles.tabBase,
          isMobile ? styles.tabMobile : isDesktop ? styles.tabDesktop : styles.tabWeb,
          isActive &&
            (isMobile
              ? styles.tabMobileActive
              : isDesktop
                ? styles.tabDesktopActive
                : styles.tabWebActive),
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {icon}
      <span>{label}</span>
      {badge !== undefined && <span {...stylex.props(styles.tabBadge)}>{badge}</span>}
    </button>
  );
}

export interface PraxisBreadcrumbItemProps {
  label: string;
  icon?: React.ReactNode;
  isCurrent?: boolean;
  showSeparator?: boolean;
  onClick?: () => void;
}

/**
 * Adaptive BreadcrumbItem Atom:
 * - Desktop: compact crumb + chevron separator
 * - Mobile: 32px M3 touch pill chip
 * - Web: crisp `/` slash crumb
 */
export function PraxisBreadcrumbItem({
  label,
  icon,
  isCurrent = false,
  showSeparator = true,
  onClick,
}: PraxisBreadcrumbItemProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <span {...stylex.props(styles.crumbWrap)}>
      <button
        type="button"
        aria-current={isCurrent ? 'page' : undefined}
        onClick={isCurrent ? undefined : onClick}
        {...stylex.props(
          styles.crumbBtn,
          isMobile ? styles.crumbMobile : isDesktop ? styles.crumbDesktop : styles.crumbWeb,
          isCurrent && styles.crumbCurrent,
        )}
      >
        {icon}
        <span>{label}</span>
      </button>
      {showSeparator && !isCurrent && (
        <span style={{ color: 'var(--praxis-text-muted)', display: 'inline-flex', fontSize: 11 }}>
          {isDesktop ? <ChevronRight size={12} /> : '/'}
        </span>
      )}
    </span>
  );
}

export interface PraxisSegmentedControlItemProps {
  label: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  isDisabled?: boolean;
  onClick?: () => void;
}

/**
 * Adaptive SegmentedControlItem Atom matching PraxisSegmented density across platforms.
 */
export function PraxisSegmentedControlItem({
  label,
  icon,
  isActive = false,
  isDisabled = false,
  onClick,
}: PraxisSegmentedControlItemProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      disabled={isDisabled}
      onClick={onClick}
      {...stylex.props(
        styles.segItemBase,
        isMobile
          ? styles.segItemMobile
          : isDesktop
            ? styles.segItemDesktop
            : styles.segItemWeb,
        isActive && (isMobile ? styles.segItemMobileActive : styles.segItemActive),
        isDisabled && styles.disabled,
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
