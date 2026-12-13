import { useState, type CSSProperties, type ReactNode } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../../behavior/usePraxisBehavior.ts';

const styles = stylex.create({
  headingBase: {
    margin: 0,
    fontFamily: praxisVars.fontUi,
    letterSpacing: '-0.02em',
    lineHeight: 1.25,
  },
  textBase: {
    fontFamily: praxisVars.fontUi,
    lineHeight: 1.45,
  },
  codeChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: praxisVars.fontMono,
    fontSize: '0.88em',
    paddingInline: '6px',
    paddingBlock: '2px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textPrimary,
    verticalAlign: 'baseline',
  },
  codeDesktop: {
    borderRadius: '4px',
  },
  codeMobile: {
    borderRadius: '6px',
    paddingInline: '8px',
    paddingBlock: '3px',
    backgroundColor: praxisVars.surfaceTonal,
    borderColor: 'transparent',
  },
  codeWeb: {
    borderRadius: '5px',
  },
  blockquoteBase: {
    margin: 0,
    paddingLeft: '14px',
    paddingRight: '12px',
    paddingBlock: '8px',
    borderLeftWidth: '3px',
    borderLeftStyle: 'solid',
    borderLeftColor: praxisVars.accentPrimary,
    color: praxisVars.textSecondary,
    fontSize: '13px',
    lineHeight: 1.55,
  },
  blockquoteMobile: {
    paddingBlock: '10px',
    borderTopRightRadius: '10px',
    borderBottomRightRadius: '10px',
    backgroundColor: praxisVars.surfaceTonal,
  },
  citeCaption: {
    display: 'block',
    marginTop: '6px',
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textMuted,
  },
  citationWrap: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
  },
  citationBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '18px',
    paddingInline: '5px',
    borderRadius: '4px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '10.5px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  citationPopover: {
    position: 'absolute',
    bottom: 'calc(100% + 6px)',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 120,
    minWidth: '190px',
    maxWidth: '250px',
    padding: '8px 10px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceElevated,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.44)',
    color: praxisVars.textPrimary,
    fontSize: '11.5px',
    lineHeight: 1.45,
    whiteSpace: 'normal',
  },
});

export interface PraxisHeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  type?: 'display-1' | 'display-2' | 'display-3';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'primary' | 'secondary' | 'muted' | 'accent' | 'inherit';
  maxLines?: number;
  justify?: 'start' | 'center' | 'end';
  style?: CSSProperties;
  children: ReactNode;
}

const HEADING_SIZE_PX: Record<NonNullable<PraxisHeadingProps['level']>, number> = {
  1: 28,
  2: 22,
  3: 18,
  4: 15,
  5: 13.5,
  6: 12,
};

const DISPLAY_SIZE_PX: Record<NonNullable<PraxisHeadingProps['type']>, number> = {
  'display-1': 42,
  'display-2': 34,
  'display-3': 28,
};

const WEIGHT_MAP = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

const COLOR_MAP = {
  primary: 'var(--praxis-text-primary)',
  secondary: 'var(--praxis-text-secondary)',
  muted: 'var(--praxis-text-muted)',
  disabled: 'var(--praxis-text-muted)',
  accent: 'var(--praxis-accent-primary)',
  inherit: 'inherit',
} as const;

/**
 * Adaptive Heading Atom (Batch 3):
 * Scales optical size slightly for Mobile touch readability while keeping Fluent 2 / Apple HIG weights crisp.
 */
export function PraxisHeading({
  level = 3,
  type,
  weight,
  color = 'primary',
  maxLines = 0,
  justify = 'start',
  style,
  children,
}: PraxisHeadingProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const basePx = type ? DISPLAY_SIZE_PX[type] : HEADING_SIZE_PX[level];
  const resolvedPx = isMobile ? Math.round(basePx * 1.06) : isDesktop ? Math.max(12, basePx - 1) : basePx;
  const resolvedWeight = weight ? WEIGHT_MAP[weight] : isDesktop ? 500 : 600;

  const Tag = (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');
  const clampStyle: CSSProperties =
    maxLines > 0
      ? {
          display: '-webkit-box',
          WebkitLineClamp: maxLines,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }
      : {};

  return (
    <Tag
      {...stylex.props(styles.headingBase)}
      style={{
        fontSize: resolvedPx,
        fontWeight: resolvedWeight,
        color: COLOR_MAP[color],
        textAlign: justify,
        ...clampStyle,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export type PraxisTextSize = '2xs' | 'xs' | 'xsm' | 'sm' | 'md' | 'base' | 'lg' | 'xl';

export interface PraxisTextProps {
  type?: 'body' | 'large' | 'label' | 'supporting' | 'code';
  size?: PraxisTextSize;
  color?: 'primary' | 'secondary' | 'muted' | 'disabled' | 'accent' | 'inherit';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  as?: 'span' | 'p' | 'div' | 'label';
  mono?: boolean;
  tabularNums?: boolean;
  maxLines?: number;
  htmlFor?: string;
  style?: CSSProperties;
  children: ReactNode;
}

const TEXT_SIZE_PX: Record<PraxisTextSize, number> = {
  '2xs': 10,
  xs: 11,
  xsm: 11.5,
  sm: 12,
  md: 13.5,
  base: 14,
  lg: 16,
  xl: 18,
};

const TYPE_DEFAULT_SIZE: Record<NonNullable<PraxisTextProps['type']>, PraxisTextSize> = {
  body: 'md',
  large: 'lg',
  label: 'sm',
  supporting: 'xs',
  code: 'sm',
};

/**
 * Adaptive Text Atom (Batch 3):
 * Full semantic typography replacing Astryx Text fallback—explicitly supports `xs` (`11px`) and `2xs` (`10px`)
 * for compact desktop inspector metadata, notes, and tabular readouts.
 */
export function PraxisText({
  type = 'body',
  size,
  color = type === 'supporting' ? 'muted' : 'primary',
  weight,
  as = 'span',
  mono = type === 'code',
  tabularNums = false,
  maxLines = 0,
  htmlFor,
  style,
  children,
}: PraxisTextProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';

  const resolvedSize = size ?? TYPE_DEFAULT_SIZE[type];
  const basePx = TEXT_SIZE_PX[resolvedSize];
  const resolvedPx = isMobile && basePx < 15 ? basePx + 1 : basePx;

  const Tag = as;
  const clampStyle: CSSProperties =
    maxLines > 0
      ? {
          display: '-webkit-box',
          WebkitLineClamp: maxLines,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }
      : {};

  return (
    <Tag
      htmlFor={as === 'label' ? htmlFor : undefined}
      {...stylex.props(styles.textBase)}
      style={{
        fontSize: resolvedPx,
        fontWeight: weight ? WEIGHT_MAP[weight] : type === 'label' ? 500 : 400,
        color: COLOR_MAP[color],
        fontFamily: mono ? 'var(--praxis-font-mono)' : 'var(--praxis-font-ui)',
        fontVariantNumeric: tabularNums ? 'tabular-nums' : undefined,
        ...clampStyle,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export interface PraxisCodeProps {
  children: ReactNode;
  copyable?: boolean;
  copyText?: string;
}

/**
 * Adaptive inline Code Atom (Batch 3) with optional 1-click copy micro-feedback.
 */
export function PraxisCode({ children, copyable = false, copyText }: PraxisCodeProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const [copied, setCopied] = useState(false);
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';
  const isDesktop = buttonStyle === 'fluent-flat';

  const handleCopy = () => {
    if (!copyable) return;
    const text = copyText ?? (typeof children === 'string' ? children : '');
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <code
      role={copyable ? 'button' : undefined}
      tabIndex={copyable ? 0 : undefined}
      onClick={copyable ? handleCopy : undefined}
      onKeyDown={
        copyable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCopy();
              }
            }
          : undefined
      }
      {...stylex.props(
        styles.codeChip,
        isMobile ? styles.codeMobile : isDesktop ? styles.codeDesktop : styles.codeWeb,
      )}
      style={{ cursor: copyable ? 'pointer' : undefined }}
    >
      <span>{children}</span>
      {copyable && (copied ? <Check size={11} color="#22c55e" /> : <Copy size={11} />)}
    </code>
  );
}

export interface PraxisBlockquoteProps {
  children: ReactNode;
  cite?: string;
}

/**
 * Adaptive Blockquote Atom (Batch 3) with accent border bar and Mobile tonal callout container.
 */
export function PraxisBlockquote({ children, cite }: PraxisBlockquoteProps) {
  const { buttonStyle, density } = usePraxisBehavior();
  const isMobile = buttonStyle === 'm3-pill' || density === 'spacious';

  return (
    <blockquote {...stylex.props(styles.blockquoteBase, isMobile && styles.blockquoteMobile)}>
      <div>{children}</div>
      {cite && <cite {...stylex.props(styles.citeCaption)}>— {cite}</cite>}
    </blockquote>
  );
}

export interface PraxisCitationProps {
  index: number | string;
  source: string;
  href?: string;
}

/**
 * Adaptive Citation Atom (Batch 3): inline attribution reference revealing source card on hover/tap.
 */
export function PraxisCitation({ index, source, href }: PraxisCitationProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      {...stylex.props(styles.citationWrap)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-label={`Citation ${index}: ${source}`}
        onClick={() => setOpen((o) => !o)}
        {...stylex.props(styles.citationBtn)}
      >
        [{index}]
      </button>
      {open && (
        <span role="tooltip" {...stylex.props(styles.citationPopover)}>
          <span style={{ display: 'block', marginBottom: href ? 4 : 0 }}>{source}</span>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                color: 'var(--praxis-accent-primary)',
                fontSize: 11,
                textDecoration: 'underline',
              }}
            >
              <span>Open source</span>
              <ExternalLink size={10} />
            </a>
          )}
        </span>
      )}
    </span>
  );
}
