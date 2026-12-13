import { useEffect, useState, type ReactNode } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { useDoubleClickReset } from '../../behavior/useDoubleClickReset.ts';
import { FluentSelectionIndicator } from './FluentSelectionIndicator.tsx';

const styles = stylex.create({
  iconWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  navIconBtn: {
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '3px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontFamily: praxisVars.fontUi,
    cursor: 'pointer',
    position: 'relative',
  },
  navIconDesktop: {
    width: '36px',
    height: '44px',
    borderRadius: '4px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  navIconDesktopActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.accentPrimary,
  },
  navIconMobileWrap: {
    paddingInline: '14px',
    paddingBlock: '5px',
    borderRadius: '9999px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transitionProperty: 'background-color, color',
    transitionDuration: '140ms',
  },
  navIconMobileActivePill: {
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  navIconWeb: {
    paddingInline: '10px',
    height: '34px',
    borderRadius: '6px',
    flexDirection: 'row',
    gap: '6px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  navIconWebActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
  },
  itemRow: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    width: '100%',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    textAlign: 'left',
    cursor: 'pointer',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '120ms',
  },
  itemDesktop: {
    minHeight: '32px',
    paddingInline: '11px',
    paddingBlock: '4px',
    borderRadius: '4px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  itemDesktopSelected: {
    backgroundColor: praxisVars.surfaceElevated,
  },
  itemMobile: {
    minHeight: '50px',
    paddingInline: '12px',
    paddingBlock: '8px',
    borderRadius: '10px',
    ':active': {
      backgroundColor: praxisVars.surfaceTonal,
    },
  },
  itemMobileSelected: {
    backgroundColor: praxisVars.accentSoft,
  },
  itemWeb: {
    minHeight: '38px',
    paddingInline: '10px',
    paddingBlock: '6px',
    borderRadius: '6px',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  itemWebSelected: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.borderStrong,
  },
  stepBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    padding: 0,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    textAlign: 'left',
    cursor: 'pointer',
  },
  stepCircle: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 600,
    flexShrink: 0,
  },
  timerPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    userSelect: 'none',
  },
  timerMobileCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    width: '100%',
    paddingInline: '14px',
    paddingBlock: '10px',
    borderRadius: '16px',
    backgroundColor: praxisVars.surfaceTonal,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textPrimary,
    userSelect: 'none',
  },
  timerMobileBtn: {
    width: '38px',
    height: '38px',
    borderRadius: '12px',
    borderWidth: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    transitionProperty: 'background-color, color, transform',
    transitionDuration: '120ms',
  },
  timerBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    padding: '2px',
    borderRadius: '4px',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceElevated,
    },
  },
  timestampBtn: {
    borderWidth: 0,
    backgroundColor: 'transparent',
    padding: 0,
    fontFamily: praxisVars.fontMono,
    fontVariantNumeric: 'tabular-nums',
    fontSize: '12px',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    ':hover': {
      color: praxisVars.textPrimary,
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
    },
  },
});

export interface PraxisIconProps {
  icon: ReactNode;
  tone?: 'primary' | 'secondary' | 'muted' | 'accent' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const ICON_TONE_COLOR = {
  primary: 'var(--praxis-text-primary)',
  secondary: 'var(--praxis-text-secondary)',
  muted: 'var(--praxis-text-muted)',
  accent: 'var(--praxis-accent-primary)',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
} as const;

/**
 * Adaptive Icon wrapper Atom (Batch 3) calibrating optical box & tone across platforms.
 */
export function PraxisIcon({
  icon,
  tone = 'primary',
  size = 'md',
  label,
}: PraxisIconProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const boxPx = size === 'sm' ? 16 : size === 'lg' ? 24 : isMobile ? 22 : 18;

  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...stylex.props(styles.iconWrap)}
      style={{ width: boxPx, height: boxPx, color: ICON_TONE_COLOR[tone] }}
    >
      {icon}
    </span>
  );
}

export interface PraxisNavIconProps {
  icon: ReactNode;
  label: string;
  isActive?: boolean;
  badge?: number | string;
  onClick?: () => void;
}

/**
 * Adaptive NavIcon Atom (Batch 3):
 * - Desktop: Fluent left-accented compact tool rail icon
 * - Mobile: authentic M3 Navigation Bar active pill indicator around icon + label
 * - Web: crisp monochrome studio nav chip
 */
export function PraxisNavIcon({
  icon,
  label,
  isActive = false,
  badge,
  onClick,
}: PraxisNavIconProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  if (isMobile) {
    return (
      <button
        type="button"
        aria-current={isActive ? 'page' : undefined}
        onClick={onClick}
        {...stylex.props(styles.navIconBtn)}
        style={{ minWidth: 56, paddingBlock: 4 }}
      >
        <span
          {...stylex.props(
            styles.navIconMobileWrap,
            isActive && styles.navIconMobileActivePill,
          )}
        >
          {icon}
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: isActive ? 600 : 500,
            color: isActive ? 'var(--praxis-text-primary)' : 'var(--praxis-text-muted)',
          }}
        >
          {label}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}
      {...stylex.props(
        styles.navIconBtn,
        isDesktop ? styles.navIconDesktop : styles.navIconWeb,
        isActive && (isDesktop ? styles.navIconDesktopActive : styles.navIconWebActive),
      )}
    >
      {isDesktop && <FluentSelectionIndicator active={isActive} />}
      {icon}
      {!isDesktop && <span style={{ fontSize: 12.5, fontWeight: isActive ? 600 : 400 }}>{label}</span>}
      {badge !== undefined && (
        <span
          style={
            isDesktop
              ? {
                  position: 'absolute',
                  top: 3,
                  right: 3,
                  minWidth: 14,
                  height: 14,
                  paddingInline: 3,
                  borderRadius: 9999,
                  fontSize: 9,
                  fontFamily: 'var(--praxis-font-mono)',
                  fontWeight: 600,
                  lineHeight: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--praxis-accent-soft)',
                  color: 'var(--praxis-accent-primary)',
                }
              : {
                  fontSize: 9.5,
                  fontFamily: 'var(--praxis-font-mono)',
                  paddingInline: 4,
                  borderRadius: 9999,
                  background: 'var(--praxis-accent-soft)',
                  color: 'var(--praxis-accent-primary)',
                }
          }
        >
          {badge}
        </span>
      )}
    </button>
  );
}

export interface PraxisItemProps {
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  isSelected?: boolean;
  isDisabled?: boolean;
  onClick?: () => void;
}

/**
 * Adaptive Item Row Atom (Batch 3) scaling row density across Desktop (32px), Mobile (50px), Web (38px).
 */
export function PraxisItem({
  title,
  subtitle,
  leading,
  trailing,
  isSelected = false,
  isDisabled = false,
  onClick,
}: PraxisItemProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      {...stylex.props(
        styles.itemRow,
        isMobile ? styles.itemMobile : isDesktop ? styles.itemDesktop : styles.itemWeb,
        isSelected &&
          (isMobile
            ? styles.itemMobileSelected
            : isDesktop
              ? styles.itemDesktopSelected
              : styles.itemWebSelected),
      )}
      style={{ opacity: isDisabled ? 0.45 : 1 }}
    >
      {isDesktop && <FluentSelectionIndicator active={isSelected} />}
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
        {leading}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
          <span style={{ fontSize: isMobile ? 14 : 12.5, fontWeight: isSelected ? 600 : 500 }}>
            {title}
          </span>
          {subtitle && (
            <span style={{ fontSize: isMobile ? 12 : 11, color: 'var(--praxis-text-muted)' }}>
              {subtitle}
            </span>
          )}
        </span>
      </span>
      {trailing}
    </button>
  );
}

export interface PraxisStepProps {
  index: number;
  label: string;
  description?: string;
  status?: 'completed' | 'active' | 'upcoming';
  onClick?: () => void;
}

/**
 * Adaptive Stepper Node Atom (Batch 3) with completed/active/upcoming states.
 */
export function PraxisStep({
  index,
  label,
  description,
  status = 'upcoming',
  onClick,
}: PraxisStepProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const circlePx = isMobile ? 28 : 22;

  const isCompleted = status === 'completed';
  const isActive = status === 'active';

  return (
    <button
      type="button"
      aria-current={isActive ? 'step' : undefined}
      onClick={onClick}
      {...stylex.props(styles.stepBtn)}
    >
      <span
        {...stylex.props(styles.stepCircle)}
        style={{
          width: circlePx,
          height: circlePx,
          fontSize: isMobile ? 12 : 11,
          backgroundColor:
            isCompleted || isActive ? 'var(--praxis-accent-primary)' : 'var(--praxis-surface-inset)',
          color:
            isCompleted || isActive ? 'var(--praxis-accent-contrast)' : 'var(--praxis-text-muted)',
          border:
            isCompleted || isActive ? 'none' : '1px solid var(--praxis-border-strong)',
        }}
      >
        {isCompleted ? <Check size={isMobile ? 14 : 12} strokeWidth={2.5} /> : index}
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span
          style={{
            fontSize: isMobile ? 13.5 : 12.5,
            fontWeight: isActive ? 600 : 500,
            color: status === 'upcoming' ? 'var(--praxis-text-muted)' : 'var(--praxis-text-primary)',
          }}
        >
          {label}
        </span>
        {description && (
          <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)' }}>{description}</span>
        )}
      </span>
    </button>
  );
}

export interface PraxisTimerProps {
  initialSeconds?: number;
  autoStart?: boolean;
  label?: string;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Adaptive Timer Atom (Batch 3):
 * Live `tabular-nums` timer honoring Praxis `useDoubleClickReset` (double-click/tap resets to initialSeconds).
 */
export function PraxisTimer({
  initialSeconds = 42,
  autoStart = false,
  label,
}: PraxisTimerProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(autoStart);

  const { resetHandlers } = useDoubleClickReset(initialSeconds, (resetVal) => {
    setRunning(false);
    setSeconds(resetVal);
  });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (isMobile) {
    return (
      <div
        {...resetHandlers}
        title="Double-tap to reset timer"
        {...stylex.props(styles.timerMobileCard)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          {label && (
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--praxis-text-muted)',
              }}
            >
              {label}
            </span>
          )}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 9999,
                backgroundColor: running
                  ? 'var(--praxis-accent-primary)'
                  : 'var(--praxis-border-strong)',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: 20,
                fontWeight: 600,
                fontFamily: 'var(--praxis-font-mono)',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1.15,
              }}
            >
              {formatClock(seconds)}
            </span>
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <button
            type="button"
            aria-label={running ? 'Pause timer' : 'Start timer'}
            onClick={(e) => {
              e.stopPropagation();
              setRunning((r) => !r);
            }}
            {...stylex.props(styles.timerMobileBtn)}
            style={{
              backgroundColor: running
                ? 'var(--praxis-accent-primary)'
                : 'var(--praxis-accent-soft)',
              color: running
                ? 'var(--praxis-accent-contrast)'
                : 'var(--praxis-accent-primary)',
            }}
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            type="button"
            aria-label="Reset timer"
            onClick={(e) => {
              e.stopPropagation();
              setRunning(false);
              setSeconds(initialSeconds);
            }}
            {...stylex.props(styles.timerMobileBtn)}
            style={{
              backgroundColor: 'var(--praxis-surface-inset)',
              color: 'var(--praxis-text-secondary)',
            }}
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...resetHandlers}
      title="Double-click or Alt+Click to reset timer"
      {...stylex.props(styles.timerPill)}
      style={{
        height: 30,
        paddingInline: 9,
        borderRadius: isDesktop ? 4 : 6,
        fontSize: 12.5,
      }}
    >
      {label && <span style={{ color: 'var(--praxis-text-muted)', fontSize: 11 }}>{label}</span>}
      <span>{formatClock(seconds)}</span>
      <button
        type="button"
        aria-label={running ? 'Pause timer' : 'Start timer'}
        onClick={(e) => {
          e.stopPropagation();
          setRunning((r) => !r);
        }}
        {...stylex.props(styles.timerBtn)}
      >
        {running ? <Pause size={12} /> : <Play size={12} />}
      </button>
      <button
        type="button"
        aria-label="Reset timer"
        onClick={(e) => {
          e.stopPropagation();
          setRunning(false);
          setSeconds(initialSeconds);
        }}
        {...stylex.props(styles.timerBtn)}
      >
        <RotateCcw size={11} />
      </button>
    </div>
  );
}

export interface PraxisTimestampProps {
  date: Date | string | number;
  relativeLabel?: string;
  defaultMode?: 'relative' | 'exact';
}

/**
 * Adaptive Timestamp Atom (Batch 3):
 * Click or tap toggles between concise relative time (`2m ago`) and exact ISO/local timestamp.
 */
export function PraxisTimestamp({
  date,
  relativeLabel = '2m ago',
  defaultMode = 'relative',
}: PraxisTimestampProps) {
  const [mode, setMode] = useState<'relative' | 'exact'>(defaultMode);
  const d = date instanceof Date ? date : new Date(date);
  const exact = Number.isNaN(d.getTime())
    ? String(date)
    : d.toISOString().replace('T', ' ').slice(0, 16);

  return (
    <button
      type="button"
      title="Click to toggle relative / exact timestamp"
      onClick={() => setMode((m) => (m === 'relative' ? 'exact' : 'relative'))}
      {...stylex.props(styles.timestampBtn)}
    >
      {mode === 'relative' ? relativeLabel : exact}
    </button>
  );
}
