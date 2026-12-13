import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from '../PraxisKbd.tsx';
import { mergeSx } from '../../utils/mergeSx.ts';

const styles = stylex.create({
  inputShell: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    transitionProperty: 'border-color, background-color, box-shadow',
    transitionDuration: '140ms',
  },
  inputDesktop: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: '4px',
    backgroundColor: praxisVars.surfaceInset,
    fontSize: '12.5px',
  },
  inputDesktopFocus: {
    borderColor: praxisVars.borderStrong,
    boxShadow: `inset 0 -2px 0 ${praxisVars.accentPrimary}`,
  },
  inputMobile: {
    height: '46px',
    paddingInline: '14px',
    borderRadius: '14px',
    backgroundColor: praxisVars.surfaceTonal,
    borderColor: 'transparent',
    fontSize: '14px',
  },
  inputMobileFocus: {
    backgroundColor: praxisVars.surfaceElevated,
    borderColor: praxisVars.accentPrimary,
  },
  inputWeb: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: '6px',
    backgroundColor: praxisVars.surfaceInset,
    fontSize: '13px',
  },
  inputWebFocus: {
    borderColor: praxisVars.textPrimary,
  },
  inputInvalid: {
    borderColor: '#ef4444',
    boxShadow: 'inset 0 -2px 0 #ef4444',
  },
  nativeInput: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    fontSize: 'inherit',
  },
  clearBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '9999px',
    borderWidth: 0,
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    flexShrink: 0,
  },
  clearBtnMobile: {
    width: '26px',
    height: '26px',
  },
  textareaWrap: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    transitionProperty: 'border-color, box-shadow, background-color',
    transitionDuration: '140ms',
    overflow: 'hidden',
  },
  textareaDesktop: {
    borderRadius: '4px',
    backgroundColor: praxisVars.surfaceInset,
  },
  textareaMobile: {
    borderRadius: '14px',
    backgroundColor: praxisVars.surfaceTonal,
    borderColor: 'transparent',
  },
  textareaWeb: {
    borderRadius: '6px',
    backgroundColor: praxisVars.surfaceInset,
  },
  nativeTextarea: {
    width: '100%',
    borderWidth: 0,
    outline: 'none',
    resize: 'vertical',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontUi,
    fontSize: '13px',
    lineHeight: 1.5,
    paddingInline: '12px',
    paddingBlock: '10px',
  },
  nativeTextareaMobile: {
    fontSize: '14px',
    paddingInline: '14px',
    paddingBlock: '12px',
  },
  textareaFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '10px',
    paddingBlock: '6px',
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: praxisVars.borderSubtle,
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  labelGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    width: '100%',
  },
  labelRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    width: '100%',
  },
  labelMain: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    minWidth: 0,
  },
  labelDesktop: {
    fontSize: '12px',
    fontWeight: 500,
    color: praxisVars.textPrimary,
  },
  labelMobile: {
    fontSize: '14px',
    fontWeight: 500,
    color: praxisVars.textPrimary,
  },
  labelWeb: {
    fontSize: '12.5px',
    fontWeight: 500,
    color: praxisVars.textPrimary,
  },
  labelDescription: {
    fontSize: '11.5px',
    lineHeight: 1.4,
    color: praxisVars.textMuted,
  },
  tooltipBtn: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '18px',
    height: '18px',
    padding: 0,
    borderWidth: 0,
    borderRadius: '4px',
    backgroundColor: 'transparent',
    color: praxisVars.textMuted,
    cursor: 'pointer',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  tooltipBox: {
    position: 'absolute',
    bottom: 'calc(100% + 6px)',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 80,
    minWidth: '180px',
    maxWidth: '240px',
    padding: '7px 9px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceElevated,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 8px 24px rgba(0,0,0,0.38)',
    color: praxisVars.textPrimary,
    fontSize: '11.5px',
    fontWeight: 400,
    lineHeight: 1.4,
    textAlign: 'left',
    whiteSpace: 'normal',
    pointerEvents: 'none',
  },
  statusRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    lineHeight: 1.35,
  },
  statusMobilePill: {
    paddingInline: '12px',
    paddingBlock: '7px',
    borderRadius: '10px',
    backgroundColor: praxisVars.surfaceTonal,
  },
  groupAddon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textSecondary,
    whiteSpace: 'nowrap',
    userSelect: 'none',
    flexShrink: 0,
  },
  groupAddonDesktop: {
    height: '32px',
    paddingInline: '9px',
    borderRadius: '4px',
    fontSize: '11.5px',
  },
  groupAddonMobile: {
    height: '46px',
    paddingInline: '14px',
    borderRadius: '14px',
    backgroundColor: praxisVars.surfaceTonal,
    fontSize: '13px',
  },
  groupAddonWeb: {
    height: '32px',
    paddingInline: '10px',
    borderRadius: '6px',
    fontSize: '12px',
  },
  disabled: {
    opacity: 0.48,
    pointerEvents: 'none',
  },
});

export interface PraxisTextInputProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (next: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onEnter?: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'search' | 'email' | 'password';
  leadingIcon?: React.ReactNode;
  trailingAddon?: React.ReactNode;
  clearable?: boolean;
  shortcut?: string | string[];
  isInvalid?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
  readOnly?: boolean;
  ariaLabel?: string;
}

/**
 * Adaptive TextInput Atom:
 * - Desktop: 32px Fluent 2 flat input with 2px bottom accent reveal + shortcut hint
 * - Mobile: 46px M3 Expressive rounded tonal container with large touch clear target
 * - Web: 32px crisp Toolcraft/shadcn hairline input
 */
export function PraxisTextInput({
  id,
  name,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onKeyDown,
  onKeyUp,
  onFocus,
  onBlur,
  onEnter,
  placeholder = 'Enter value...',
  type = 'text',
  leadingIcon,
  trailingAddon,
  clearable,
  shortcut,
  isInvalid = false,
  isDisabled = false,
  autoFocus = false,
  readOnly = false,
  ariaLabel,
}: PraxisTextInputProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const [internalVal, setInternalVal] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  const val = controlledValue ?? internalVal;
  const resolvedClearable = clearable ?? type === 'search';
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const commit = (next: string) => {
    if (controlledValue === undefined) setInternalVal(next);
    onChange?.(next);
  };

  return (
    <div
      {...mergeSx(
        stylex.props(
          styles.inputShell,
          isMobile ? styles.inputMobile : isDesktop ? styles.inputDesktop : styles.inputWeb,
          focused &&
            (isMobile
              ? styles.inputMobileFocus
              : isDesktop
                ? styles.inputDesktopFocus
                : styles.inputWebFocus),
          isInvalid && styles.inputInvalid,
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      {leadingIcon && (
        <span style={{ display: 'inline-flex', color: 'var(--praxis-text-muted)', flexShrink: 0 }}>
          {leadingIcon}
        </span>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={val}
        disabled={isDisabled}
        readOnly={readOnly}
        autoFocus={autoFocus}
        aria-label={ariaLabel}
        aria-invalid={isInvalid || undefined}
        placeholder={placeholder}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === 'Enter' && !e.nativeEvent.isComposing && !e.defaultPrevented) {
            onEnter?.(val);
          }
        }}
        onKeyUp={onKeyUp}
        onChange={(e) => commit(e.target.value)}
        {...stylex.props(styles.nativeInput)}
      />
      {resolvedClearable && val.length > 0 && !isDisabled && !readOnly && (
        <button
          type="button"
          aria-label="Clear input"
          onClick={() => commit('')}
          {...stylex.props(styles.clearBtn, isMobile && styles.clearBtnMobile)}
        >
          <X size={isMobile ? 13 : 11} />
        </button>
      )}
      {shortcut && showKeyboardHints && !isMobile && val.length === 0 && (
        <PraxisKbd keys={shortcut} />
      )}
      {trailingAddon}
    </div>
  );
}

export interface PraxisTextAreaProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (next: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
  ariaLabel?: string;
}

/**
 * Adaptive TextArea Atom:
 * - Desktop: Fluent 2 bottom-accent multiline surface + Ctrl/Cmd+Enter submit hint
 * - Mobile: M3 Expressive rounded container with 14px touch-friendly typography
 * - Web: Crisp Toolcraft studio textarea with tabular character counter
 */
export function PraxisTextArea({
  id,
  name,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onKeyDown,
  onFocus,
  onBlur,
  onSubmit,
  placeholder = 'Write notes or shader prompt...',
  rows = 3,
  maxLength,
  showCount,
  isInvalid = false,
  isDisabled = false,
  ariaLabel,
}: PraxisTextAreaProps) {
  const { buttonStyle, density, showKeyboardHints } = usePraxisBehavior();
  const [internalVal, setInternalVal] = useState(defaultValue);
  const [focused, setFocused] = useState(false);

  const val = controlledValue ?? internalVal;
  const resolvedShowCount = showCount ?? maxLength !== undefined;
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const commit = (next: string) => {
    if (controlledValue === undefined) setInternalVal(next);
    onChange?.(next);
  };

  return (
    <div
      {...mergeSx(
        stylex.props(
          styles.textareaWrap,
          isMobile
            ? styles.textareaMobile
            : isDesktop
              ? styles.textareaDesktop
              : styles.textareaWeb,
          focused &&
            (isMobile
              ? styles.inputMobileFocus
              : isDesktop
                ? styles.inputDesktopFocus
                : styles.inputWebFocus),
          isInvalid && styles.inputInvalid,
          isDisabled && styles.disabled,
        ),
        isMobile ? 'praxis-noise-subtle' : undefined,
      )}
    >
      <textarea
        id={id}
        name={name}
        rows={rows}
        maxLength={maxLength}
        value={val}
        disabled={isDisabled}
        aria-label={ariaLabel}
        placeholder={placeholder}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        onChange={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !e.defaultPrevented) {
            e.preventDefault();
            onSubmit?.(val);
          }
        }}
        {...stylex.props(styles.nativeTextarea, isMobile && styles.nativeTextareaMobile)}
      />
      {(resolvedShowCount || (showKeyboardHints && !isMobile)) && (
        <div {...stylex.props(styles.textareaFooter)}>
          <span>
            {showKeyboardHints && !isMobile ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <PraxisKbd keys={['mod', 'enter']} />
                <span>to apply</span>
              </span>
            ) : (
              'Multiline'
            )}
          </span>
          {resolvedShowCount && (
            <span>
              {maxLength !== undefined ? `${val.length}/${maxLength}` : `${val.length} chars`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export interface PraxisFieldLabelProps {
  label: string;
  inputID?: string;
  htmlFor?: string;
  labelID?: string;
  isGroupLabel?: boolean;
  isLabelHidden?: boolean;
  isDisabled?: boolean;
  isRequired?: boolean;
  isOptional?: boolean;
  optional?: boolean;
  labelIcon?: React.ReactNode;
  labelTooltip?: string;
  description?: React.ReactNode;
  descriptionID?: string;
  hint?: string;
}

/**
 * Adaptive FieldLabel Atom aligned with @astryxdesign/core/Field anatomy:
 * Supports leading icon, required/optional indicator, interactive Info tooltip (`About {label}`),
 * right-aligned parameter hint, and supporting description below.
 */
export function PraxisFieldLabel({
  label,
  inputID,
  htmlFor,
  labelID,
  isGroupLabel = false,
  isLabelHidden = false,
  isDisabled = false,
  isRequired = false,
  isOptional = false,
  optional = false,
  labelIcon,
  labelTooltip,
  description,
  descriptionID,
  hint,
}: PraxisFieldLabelProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const [tipOpen, setTipOpen] = useState(false);
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const resolvedFor = inputID ?? htmlFor;
  const showOptional = !isRequired && (isOptional || optional);

  if (isLabelHidden) {
    return (
      <span
        id={labelID}
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
        }}
      >
        {label}
      </span>
    );
  }

  const labelContent = (
    <span {...stylex.props(styles.labelMain)}>
      {labelIcon && (
        <span style={{ display: 'inline-flex', color: 'var(--praxis-text-muted)' }}>
          {labelIcon}
        </span>
      )}
      <span>{label}</span>
      {isRequired && (
        <span aria-hidden="true" style={{ color: 'var(--praxis-accent-primary)' }}>
          *
        </span>
      )}
      {showOptional && (
        <span style={{ color: 'var(--praxis-text-muted)', fontWeight: 400 }}>
          (Optional)
        </span>
      )}
    </span>
  );

  return (
    <div {...stylex.props(styles.labelGroup, isDisabled && styles.disabled)}>
      <div {...stylex.props(styles.labelRow)}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
          {isGroupLabel ? (
            <span
              id={labelID}
              {...stylex.props(
                isMobile ? styles.labelMobile : isDesktop ? styles.labelDesktop : styles.labelWeb,
              )}
            >
              {labelContent}
            </span>
          ) : (
            <label
              id={labelID}
              htmlFor={resolvedFor}
              {...stylex.props(
                isMobile ? styles.labelMobile : isDesktop ? styles.labelDesktop : styles.labelWeb,
              )}
            >
              {labelContent}
            </label>
          )}
          {labelTooltip && (
            <button
              type="button"
              aria-label={`About ${label}`}
              aria-expanded={tipOpen}
              onMouseEnter={() => setTipOpen(true)}
              onMouseLeave={() => setTipOpen(false)}
              onFocus={() => setTipOpen(true)}
              onBlur={() => setTipOpen(false)}
              onClick={() => setTipOpen((o) => !o)}
              {...stylex.props(styles.tooltipBtn)}
            >
              <Info size={isMobile ? 14 : 12} />
              {tipOpen && <span {...stylex.props(styles.tooltipBox)}>{labelTooltip}</span>}
            </button>
          )}
        </div>
        {hint && (
          <span
            style={{
              fontSize: isMobile ? 11.5 : 10.5,
              fontFamily: 'var(--praxis-font-mono)',
              color: 'var(--praxis-text-muted)',
              flexShrink: 0,
            }}
          >
            {hint}
          </span>
        )}
      </div>
      {description && (
        <div id={descriptionID} {...stylex.props(styles.labelDescription)}>
          {description}
        </div>
      )}
    </div>
  );
}

export interface PraxisFieldStatusProps {
  tone?: 'error' | 'warning' | 'success' | 'info';
  message: string;
}

/**
 * Adaptive FieldStatus Atom:
 * - Desktop/Web: crisp inline status line
 * - Mobile: tinted M3 rounded feedback chip
 */
export function PraxisFieldStatus({ tone = 'info', message }: PraxisFieldStatusProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';

  const colorMap: Record<NonNullable<PraxisFieldStatusProps['tone']>, string> = {
    error: '#ef4444',
    warning: '#f59e0b',
    success: '#22c55e',
    info: 'var(--praxis-accent-primary)',
  };

  const Icon =
    tone === 'error'
      ? AlertCircle
      : tone === 'warning'
        ? AlertTriangle
        : tone === 'success'
          ? CheckCircle2
          : Info;

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      {...stylex.props(styles.statusRow, isMobile && styles.statusMobilePill)}
      style={{ color: colorMap[tone] }}
    >
      <Icon size={isMobile ? 15 : 13} />
      <span>{message}</span>
    </div>
  );
}

export interface PraxisInputGroupTextProps {
  children: React.ReactNode;
  monospace?: boolean;
}

/**
 * Adaptive InputGroupText Atom matching PraxisTextInput heights across platforms.
 */
export function PraxisInputGroupText({
  children,
  monospace = true,
}: PraxisInputGroupTextProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  return (
    <span
      {...stylex.props(
        styles.groupAddon,
        isMobile
          ? styles.groupAddonMobile
          : isDesktop
            ? styles.groupAddonDesktop
            : styles.groupAddonWeb,
      )}
      style={{ fontFamily: monospace ? 'var(--praxis-font-mono)' : 'var(--praxis-font-ui)' }}
    >
      {children}
    </span>
  );
}
