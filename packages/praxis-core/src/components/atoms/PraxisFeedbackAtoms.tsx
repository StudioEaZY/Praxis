import React, { useEffect, useRef, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Image as ImageIcon, Info, X } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';

const spin = stylex.keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

const traceDash = stylex.keyframes({
  '0%': { strokeDashoffset: '100' },
  '100%': { strokeDashoffset: '0' },
});

const shimmer = stylex.keyframes({
  '0%': { opacity: 0.45 },
  '50%': { opacity: 0.85 },
  '100%': { opacity: 0.45 },
});

const styles = stylex.create({
  avatarOuter: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: praxisVars.surfaceTonal,
    color: praxisVars.textPrimary,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontFamily: praxisVars.fontUi,
    fontWeight: 600,
    userSelect: 'none',
    flexShrink: 0,
  },
  avatarStatusSlot: {
    position: 'absolute',
    bottom: '-1px',
    right: '-1px',
    display: 'inline-flex',
  },
  avatarDot: {
    borderRadius: '9999px',
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: praxisVars.surfacePanel,
    display: 'inline-block',
  },
  badgeBase: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  },
  badgeDesktop: {
    height: '20px',
    paddingInline: '7px',
    borderRadius: '4px',
    fontSize: '11px',
  },
  badgeMobile: {
    height: '24px',
    paddingInline: '9px',
    borderRadius: '8px',
    fontSize: '11.5px',
  },
  badgeWeb: {
    height: '22px',
    paddingInline: '8px',
    borderRadius: '6px',
    fontSize: '11px',
  },
  statusDotRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '12.5px',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
  },
  spinnerSvg: {
    animationName: spin,
    animationDuration: '800ms',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
  spinnerTracePath: {
    animationName: traceDash,
    animationDuration: '1400ms',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
  skeletonBase: {
    backgroundColor: praxisVars.surfaceElevated,
    animationName: shimmer,
    animationDuration: '1400ms',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },
  tokenBase: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    fontWeight: 500,
    whiteSpace: 'nowrap',
    lineHeight: 1,
  },
  tokenDesktop: {
    height: '24px',
    paddingInline: '8px',
    borderRadius: '4px',
    fontSize: '11.5px',
    fontWeight: 400,
  },
  tokenMobile: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: '8px',
    backgroundColor: praxisVars.surfaceTonal,
    fontSize: '12.5px',
  },
  tokenWeb: {
    height: '26px',
    paddingInline: '8px',
    borderRadius: '6px',
    fontSize: '12px',
  },
  tokenRemoveBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textMuted,
    padding: '2px',
    borderRadius: '4px',
    cursor: 'pointer',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  infoTipWrap: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  infoTipBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  infoTipPopover: {
    position: 'absolute',
    bottom: 'calc(100% + 6px)',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 120,
    minWidth: '190px',
    maxWidth: '240px',
    padding: '8px 10px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceElevated,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.44)',
    color: praxisVars.textPrimary,
    fontSize: '12px',
    lineHeight: 1.45,
    whiteSpace: 'normal',
  },
  thumbOuter: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textMuted,
    flexShrink: 0,
  },
  thumbRemove: {
    position: 'absolute',
    top: '4px',
    right: '4px',
    width: '18px',
    height: '18px',
    borderRadius: '9999px',
    borderWidth: 0,
    backgroundColor: 'rgba(9, 9, 11, 0.78)',
    color: '#ffffff',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
});

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export interface PraxisAvatarProps {
  name?: string;
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'circle' | 'rounded' | 'square';
  status?: React.ReactNode;
  onClick?: () => void;
}

/**
 * Adaptive Avatar Atom:
 * - Desktop: squircle-rounded (`6px`) Fluent avatar by default
 * - Mobile / Web: crisp circular avatar
 */
export function PraxisAvatar({
  name = 'EaZY User',
  src,
  alt,
  size = 'md',
  shape,
  status,
  onClick,
}: PraxisAvatarProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const resolvedShape = shape ?? (isDesktop ? 'rounded' : 'circle');
  const px =
    size === 'sm' ? (isMobile ? 32 : 24) : size === 'lg' ? (isMobile ? 52 : 44) : isMobile ? 40 : 34;
  const radius =
    resolvedShape === 'circle' ? '9999px' : resolvedShape === 'rounded' ? '8px' : '4px';

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      {...stylex.props(styles.avatarOuter)}
      style={{
        width: px,
        height: px,
        borderRadius: radius,
        fontSize: Math.round(px * 0.36),
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: radius }}
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
      {status && <span {...stylex.props(styles.avatarStatusSlot)}>{status}</span>}
    </div>
  );
}

export interface PraxisAvatarStatusDotProps {
  status?: 'online' | 'busy' | 'away' | 'offline';
  size?: 'sm' | 'md';
  ariaLabel?: string;
}

/**
 * Adaptive AvatarStatusDot Atom matching Astryx Avatar status corner ring.
 */
export function PraxisAvatarStatusDot({
  status = 'online',
  size = 'md',
  ariaLabel,
}: PraxisAvatarStatusDotProps) {
  const colorMap = {
    online: '#22c55e',
    busy: '#ef4444',
    away: '#f59e0b',
    offline: '#71717a',
  };
  const px = size === 'sm' ? 9 : 11;
  return (
    <span
      role="status"
      aria-label={ariaLabel ?? status}
      {...stylex.props(styles.avatarDot)}
      style={{ width: px, height: px, backgroundColor: colorMap[status] }}
    />
  );
}

export interface PraxisBadgeProps {
  label: React.ReactNode;
  variant?: 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'blue';
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'blue';
  icon?: React.ReactNode;
}

/**
 * Adaptive Badge Atom: compact 4px Fluent badge, 8px M3 tonal badge, or 6px Web badge.
 */
export function PraxisBadge({ label, variant, tone, icon }: PraxisBadgeProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';
  const resolvedVariant = variant ?? tone ?? 'neutral';

  const toneMap: Record<NonNullable<PraxisBadgeProps['variant']>, { bg: string; fg: string }> = {
    neutral: { bg: 'var(--praxis-surface-inset)', fg: 'var(--praxis-text-secondary)' },
    info: { bg: 'var(--praxis-accent-soft)', fg: 'var(--praxis-accent-primary)' },
    blue: { bg: 'var(--praxis-accent-soft)', fg: 'var(--praxis-accent-primary)' },
    success: { bg: 'rgba(34, 197, 94, 0.16)', fg: '#22c55e' },
    warning: { bg: 'rgba(245, 158, 11, 0.16)', fg: '#f59e0b' },
    error: { bg: 'rgba(239, 68, 68, 0.16)', fg: '#ef4444' },
  };

  return (
    <span
      {...stylex.props(
        styles.badgeBase,
        isMobile ? styles.badgeMobile : isDesktop ? styles.badgeDesktop : styles.badgeWeb,
      )}
      style={{
        background: toneMap[resolvedVariant].bg,
        color: toneMap[resolvedVariant].fg,
        border: '1px solid var(--praxis-border-subtle)',
      }}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

export interface PraxisStatusDotProps {
  status?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  tone?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  label?: string;
}

/**
 * Adaptive StatusDot Atom displaying semantic state dot + optional caption.
 */
export function PraxisStatusDot({ status, tone, label }: PraxisStatusDotProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const resolvedStatus = status ?? tone ?? 'success';

  const colorMap = {
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: 'var(--praxis-accent-primary)',
    neutral: '#71717a',
  };
  const dotPx = isMobile ? 9 : 7;

  return (
    <span {...stylex.props(styles.statusDotRow)}>
      <span
        style={{
          width: dotPx,
          height: dotPx,
          borderRadius: 9999,
          backgroundColor: colorMap[resolvedStatus],
          flexShrink: 0,
        }}
      />
      {label && <span style={{ fontSize: isMobile ? 13.5 : 12.5 }}>{label}</span>}
    </span>
  );
}

const DEFAULT_TRACE_PATH =
  'M 12 12 C 15.4 6, 21.5 6, 21.5 12 C 21.5 18, 15.4 18, 12 12 C 8.6 6, 2.5 6, 2.5 12 C 2.5 18, 8.6 18, 12 12 Z';

export interface PraxisSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  variant?: 'ring' | 'trace';
  tracePath?: string;
  traceViewBox?: string;
}

/**
 * Adaptive Spinner Atom:
 * - `ring` (default): thin Fluent 1.75px ring, M3 rounded 2.75px indicator, or monochrome Web ring
 * - `trace`: continuously traces a vector SVG path (default orbital loop or custom `tracePath`)
 */
export function PraxisSpinner({
  size = 'md',
  label,
  variant = 'ring',
  tracePath,
  traceViewBox = '0 0 24 24',
}: PraxisSpinnerProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const px = size === 'sm' ? 14 : size === 'lg' ? 28 : isMobile ? 22 : 18;
  const tracePx = size === 'sm' ? 18 : size === 'lg' ? 34 : isMobile ? 26 : 22;
  const stroke = isMobile ? 2.75 : isDesktop ? 1.75 : 2;
  const activeStrokeColor =
    isDesktop || isMobile ? 'var(--praxis-accent-primary)' : 'var(--praxis-text-primary)';
  const resolvedPath = tracePath ?? DEFAULT_TRACE_PATH;

  return (
    <span
      role="status"
      aria-label={label ?? 'Loading'}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
    >
      {variant === 'trace' ? (
        <svg width={tracePx} height={tracePx} viewBox={traceViewBox} fill="none">
          <path
            d={resolvedPath}
            pathLength={100}
            stroke="var(--praxis-border-subtle)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={resolvedPath}
            pathLength={100}
            stroke={activeStrokeColor}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="34 66"
            {...stylex.props(styles.spinnerTracePath)}
          />
        </svg>
      ) : (
        <svg
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          {...stylex.props(styles.spinnerSvg)}
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="var(--praxis-border-subtle)"
            strokeWidth={stroke}
          />
          <path
            d="M12 3a9 9 0 0 1 9 9"
            stroke={activeStrokeColor}
            strokeWidth={stroke}
            strokeLinecap="round"
          />
        </svg>
      )}
      {label && (
        <span style={{ fontSize: isMobile ? 13.5 : 12, color: 'var(--praxis-text-secondary)' }}>
          {label}
        </span>
      )}
    </span>
  );
}

export interface PraxisSkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
}

/**
 * Adaptive Skeleton Atom adapting corner geometry across Desktop, Mobile, and Web.
 */
export function PraxisSkeleton({
  variant = 'rect',
  width = '100%',
  height,
}: PraxisSkeletonProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const defaultHeight = variant === 'text' ? (isMobile ? 14 : 12) : variant === 'circle' ? 36 : 44;
  const radius =
    variant === 'circle' ? '9999px' : isMobile ? '10px' : isDesktop ? '4px' : '6px';

  return (
    <div
      aria-hidden="true"
      {...stylex.props(styles.skeletonBase)}
      style={{
        width: variant === 'circle' && width === '100%' ? defaultHeight : width,
        height: height ?? defaultHeight,
        borderRadius: radius,
      }}
    />
  );
}

export interface PraxisTokenProps {
  label: string;
  color?: 'default' | 'blue' | 'green' | 'orange' | 'red' | 'purple';
  icon?: React.ReactNode;
  isDisabled?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
}

/**
 * Adaptive Token Atom:
 * - Desktop: 24px Fluent 4px tag
 * - Mobile: 32px 8px M3 Input Chip (clean rectangular rounded chip, not over-pilled)
 * - Web: 26px crisp monochrome chip
 */
export function PraxisToken({
  label,
  color = 'default',
  icon,
  isDisabled = false,
  onRemove,
  onClick,
}: PraxisTokenProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const colorMap: Record<NonNullable<PraxisTokenProps['color']>, string | undefined> = {
    default: undefined,
    blue: '#3b82f6',
    green: '#22c55e',
    orange: '#f59e0b',
    red: '#ef4444',
    purple: '#a855f7',
  };

  return (
    <span
      onClick={isDisabled ? undefined : onClick}
      {...stylex.props(
        styles.tokenBase,
        isMobile ? styles.tokenMobile : isDesktop ? styles.tokenDesktop : styles.tokenWeb,
      )}
      style={{
        opacity: isDisabled ? 0.45 : 1,
        cursor: onClick && !isDisabled ? 'pointer' : 'default',
        borderColor: color !== 'default' ? colorMap[color] : undefined,
      }}
    >
      {icon}
      {color !== 'default' && !icon && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: 9999,
            backgroundColor: colorMap[color],
          }}
        />
      )}
      <span>{label}</span>
      {onRemove && !isDisabled && (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          {...stylex.props(styles.tokenRemoveBtn)}
        >
          <X size={isMobile ? 13 : 11} />
        </button>
      )}
    </span>
  );
}

export interface PraxisInfoTipProps {
  content: React.ReactNode;
  label?: string;
  size?: 'sm' | 'md';
}

/**
 * Adaptive InfoTip Atom faithfully implementing @astryxdesign/core/InfoTip toggletip semantics:
 * Hover/focus preview + click/tap pin + Escape dismissal.
 */
export function PraxisInfoTip({
  content,
  label = 'More information',
  size = 'sm',
}: PraxisInfoTipProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  const open = pinned || hovered;

  useEffect(() => {
    if (!pinned) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPinned(false);
    };
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setPinned(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [pinned]);

  const btnPx = isMobile ? 34 : size === 'md' ? 24 : 20;

  return (
    <span ref={wrapRef} {...stylex.props(styles.infoTipWrap)}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={pinned}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => setPinned((p) => !p)}
        {...stylex.props(styles.infoTipBtn)}
        style={{
          width: btnPx,
          height: btnPx,
          borderRadius: isMobile ? 8 : 4,
          borderColor: pinned ? 'var(--praxis-accent-primary)' : undefined,
        }}
      >
        <Info size={isMobile ? 16 : 13} />
      </button>
      {open && (
        <div role="tooltip" {...stylex.props(styles.infoTipPopover)}>
          {content}
        </div>
      )}
    </span>
  );
}

export interface PraxisThumbnailProps {
  src?: string;
  alt?: string;
  label?: string;
  isLoading?: boolean;
  size?: number;
  showRemoveOn?: 'hover' | 'always';
  onRemove?: () => void;
  onClick?: () => void;
}

/**
 * Adaptive Thumbnail Atom matching @astryxdesign/core/Thumbnail:
 * Loading shimmer, image surface, and hover/touch remove trigger.
 */
export function PraxisThumbnail({
  src,
  alt,
  label = 'Texture preview',
  isLoading = false,
  size = 64,
  showRemoveOn = 'hover',
  onRemove,
  onClick,
}: PraxisThumbnailProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';
  const [hovered, setHovered] = useState(false);

  const radius = isMobile ? 12 : isDesktop ? 4 : 6;
  const showRemove = Boolean(onRemove) && (isMobile || showRemoveOn === 'always' || hovered);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      aria-label={label}
      {...stylex.props(styles.thumbOuter)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {isLoading ? (
        <PraxisSkeleton variant="rect" width="100%" height="100%" />
      ) : src ? (
        <img
          src={src}
          alt={alt ?? label}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <ImageIcon size={Math.round(size * 0.34)} />
      )}

      {showRemove && (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          {...stylex.props(styles.thumbRemove)}
        >
          <X size={11} />
        </button>
      )}
    </div>
  );
}
