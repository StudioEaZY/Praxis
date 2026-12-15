import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as stylex from '@stylexjs/stylex';
import { Check, ChevronDown } from 'lucide-react';
import { praxisStylexThemes } from '@praxis/themes/stylexThemes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  trigger: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    height: praxisVars.controlHeight,
    paddingInline: '9px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    outline: 'none',
    transitionProperty: 'border-color, background-color',
    transitionDuration: '120ms',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      backgroundColor: praxisVars.surfaceElevated,
    },
    ':focus-visible': {
      borderColor: praxisVars.accentPrimary,
    },
  },
  triggerSm: {
    height: '26px',
    paddingInline: '8px',
    borderRadius: praxisVars.radiusInner,
    fontSize: '11.5px',
  },
  triggerMono: {
    fontFamily: praxisVars.fontMono,
  },
  triggerFullWidth: {
    width: '100%',
  },
  triggerOpen: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.surfaceElevated,
  },
  triggerDisabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },
  labelSpan: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    minWidth: 0,
    textAlign: 'left',
  },
  chevron: {
    flexShrink: 0,
    color: praxisVars.textSecondary,
    transitionProperty: 'transform',
    transitionDuration: '120ms',
  },
  chevronOpen: {
    transform: 'rotate(180deg)',
  },
  menu: {
    position: 'fixed',
    zIndex: 140,
    minWidth: '120px',
    maxHeight: '260px',
    overflowY: 'auto',
    padding: '4px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
    paddingInline: '8px',
    paddingBlock: '6px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12px',
    fontWeight: 500,
    textAlign: 'left',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  optionActive: {
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
});

export interface PraxisSelectOption<T extends string = string> {
  value: T;
  label: string;
  previewStyle?: React.CSSProperties;
}

export interface PraxisSelectProps<T extends string = string> {
  value: T;
  options: ReadonlyArray<PraxisSelectOption<T>>;
  onChange: (next: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  monospace?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
}

/**
 * Custom StyleX-authored PraxisSelect Dropdown:
 * - Single-line ellipsis label + fixed right ChevronDown (fixes alignment & wrapping)
 * - Portaled menu scoped cleanly to the active Praxis platform & light/dark tokens
 * - Keyboard Escape / Enter / Arrow navigation
 */
export function PraxisSelect<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  size = 'md',
  monospace = false,
  fullWidth = false,
  disabled = false,
}: PraxisSelectProps<T>) {
  const { basePlatform, colorMode } = usePraxisBehavior();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; minWidth: number }>({
    top: 0,
    left: 0,
    minWidth: 120,
  });
  const [portalHost, setPortalHost] = useState<HTMLElement | null>(null);

  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggleOpen = () => {
    if (disabled) return;
    if (!open && btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const estH = Math.min(260, options.length * 32 + 10);
      const minWidth = Math.max(rect.width, 112);
      const left = Math.min(window.innerWidth - minWidth - 12, Math.max(12, rect.left));
      const top =
        rect.bottom + estH + 8 < window.innerHeight
          ? rect.bottom + 4
          : Math.max(12, rect.top - estH - 4);
      setCoords({ top, left, minWidth });
      // A modal <dialog> makes everything outside it inert. Port the menu into
      // the nearest open dialog so its options remain mouse-clickable.
      const dialogHost = btnRef.current.closest('dialog[open]');
      setPortalHost(dialogHost instanceof HTMLElement ? dialogHost : document.body);
    }
    setOpen((o) => !o);
  };

  const activeTheme = praxisStylexThemes[basePlatform][colorMode];

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          toggleOpen();
        }}
        onKeyDown={(e) => {
          if (disabled) return;
          const idx = options.findIndex((o) => o.value === value);
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            onChange(options[(idx + 1) % options.length].value);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            onChange(options[(idx - 1 + options.length) % options.length].value);
          }
        }}
        {...stylex.props(
          styles.trigger,
          size === 'sm' && styles.triggerSm,
          monospace && styles.triggerMono,
          fullWidth && styles.triggerFullWidth,
          open && styles.triggerOpen,
          disabled && styles.triggerDisabled,
        )}
      >
        <span {...stylex.props(styles.labelSpan)} style={selectedOption?.previewStyle}>
          {selectedOption?.label ?? value}
        </span>
        <ChevronDown
          size={size === 'sm' ? 12 : 13}
          {...stylex.props(styles.chevron, open && styles.chevronOpen)}
        />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            data-praxis-platform={basePlatform}
            data-praxis-mode={colorMode}
            onClick={(e) => e.stopPropagation()}
            {...mergeSx(stylex.props(activeTheme, styles.menu), undefined, {
              top: coords.top,
              left: coords.left,
              minWidth: coords.minWidth,
            })}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  {...stylex.props(styles.option, isSelected && styles.optionActive)}
                >
                  <span style={opt.previewStyle}>{opt.label}</span>
                  {isSelected && <Check size={12} color="var(--praxis-accent-primary)" />}
                </button>
              );
            })}
          </div>,
          portalHost ?? document.body,
        )}
    </>
  );
}
