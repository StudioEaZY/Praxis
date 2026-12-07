import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  linkBase: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    cursor: 'pointer',
    textDecoration: 'none',
    transitionProperty: 'color, opacity',
    transitionDuration: '120ms',
  },
  linkDesktop: {
    fontSize: '13px',
    fontWeight: 400,
    color: praxisVars.accentPrimary,
    ':hover': {
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
    },
  },
  linkMobile: {
    fontSize: '14px',
    fontWeight: 500,
    color: praxisVars.accentPrimary,
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
    paddingBlock: '4px',
    ':active': {
      opacity: 0.7,
    },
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
  tabBarWrap: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  tabBase: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    fontFamily: praxisVars.fontUi,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transitionProperty: 'background-color, color',
    transitionDuration: '130ms',
  },
  tabDesktop: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: '4px',
    color: praxisVars.textSecondary,
    fontSize: '13px',
    fontWeight: 400,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  tabDesktopActive: {
    color: praxisVars.textPrimary,
    fontWeight: 500,
  },
  tabMobile: {
    height: '42px',
    paddingInline: '12px',
    borderRadius: '8px',
    color: praxisVars.textSecondary,
    fontSize: '14px',
    fontWeight: 500,
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  tabMobileActive: {
    color: praxisVars.accentPrimary,
    fontWeight: 600,
  },
  tabWeb: {
    height: '32px',
    paddingInline: '10px',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    fontWeight: 500,
    ':hover': {
      color: praxisVars.textPrimary,
    },
  },
  tabWebActive: {
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
  indicatorDesktop: {
    position: 'absolute',
    bottom: '1px',
    left: '10px',
    right: '10px',
    height: '2px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentPrimary,
    pointerEvents: 'none',
  },
  indicatorMobile: {
    position: 'absolute',
    bottom: 0,
    left: '14px',
    right: '14px',
    height: '3px',
    borderTopLeftRadius: '3px',
    borderTopRightRadius: '3px',
    backgroundColor: praxisVars.accentPrimary,
    pointerEvents: 'none',
  },
  indicatorWeb: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: praxisVars.textPrimary,
    pointerEvents: 'none',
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
    fontSize: '12.5px',
    fontWeight: 400,
    paddingInline: '5px',
    paddingBlock: '3px',
    borderRadius: '4px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  crumbMobile: {
    fontSize: '13.5px',
    fontWeight: 400,
    minHeight: '34px',
    paddingInline: '6px',
    borderRadius: '6px',
    ':active': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  crumbWeb: {
    fontSize: '12.5px',
    paddingInline: '3px',
    paddingBlock: '2px',
    ':hover': {
      color: praxisVars.textPrimary,
    },
  },
  crumbCurrent: {
    color: praxisVars.textPrimary,
    fontWeight: 600,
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
    fontWeight: 500,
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
    fontWeight: 400,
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
    fontWeight: 500,
  },
  segItemMobileActive: {
    backgroundColor: praxisVars.buttonPrimaryBg,
    color: praxisVars.buttonPrimaryText,
    fontWeight: 600,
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
 * - Desktop: Fluent accent blue link revealing underline on hover
 * - Mobile: clean inline accented text link with generous vertical tap area (no pill wrapper)
 * - Web: crisp high-contrast shadcn underlined link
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
 * - Desktop: Fluent 2 clean flat tab with centered 2px accent pill indicator
 * - Mobile: M3 Primary Tab (clean flat text + centered 3px top-rounded bottom bar, zero pill wrap)
 * - Web: Crisp bottom hairline active tab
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
      {...stylex.props(
        styles.tabBase,
        isMobile ? styles.tabMobile : isDesktop ? styles.tabDesktop : styles.tabWeb,
        isActive &&
          (isMobile
            ? styles.tabMobileActive
            : isDesktop
              ? styles.tabDesktopActive
              : styles.tabWebActive),
        isDisabled && styles.disabled,
      )}
    >
      {icon}
      <span>{label}</span>
      {badge !== undefined && <span {...stylex.props(styles.tabBadge)}>{badge}</span>}
      {isActive && (
        <span
          aria-hidden="true"
          {...stylex.props(
            isMobile
              ? styles.indicatorMobile
              : isDesktop
                ? styles.indicatorDesktop
                : styles.indicatorWeb,
          )}
        />
      )}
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
 * Preserves separators (`>` / `/`) across navigation history and highlights only the active crumb.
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
        onClick={onClick}
        {...stylex.props(
          styles.crumbBtn,
          isMobile ? styles.crumbMobile : isDesktop ? styles.crumbDesktop : styles.crumbWeb,
          isCurrent && styles.crumbCurrent,
        )}
      >
        {icon}
        <span>{label}</span>
      </button>
      {showSeparator && (
        <span style={{ color: 'var(--praxis-text-muted)', display: 'inline-flex', fontSize: 11 }}>
          {isDesktop || isMobile ? <ChevronRight size={13} /> : '/'}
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
 * Adaptive SegmentedControlItem Atom matching PraxisSegmented density and platform pill/radius geometry.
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
