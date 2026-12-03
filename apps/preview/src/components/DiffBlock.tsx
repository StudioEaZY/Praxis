import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronRight } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const styles = stylex.create({
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '14px',
    borderRadius: '10px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: '14px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  newBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    paddingInline: '7px',
    paddingBlock: '2px',
    borderRadius: '9999px',
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '0.04em',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    fontFamily: praxisVars.fontMono,
  },
  details: {
    borderRadius: '8px',
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceInset,
    paddingInline: '12px',
    paddingBlock: '8px',
  },
  summary: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 500,
    color: praxisVars.textSecondary,
    listStyle: 'none',
  },
  strikeBox: {
    marginTop: '8px',
    paddingTop: '8px',
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: praxisVars.borderSubtle,
    textDecoration: 'line-through',
    opacity: 0.72,
    fontSize: '12.5px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
  },
  praxisBody: {
    fontSize: '13.5px',
    lineHeight: 1.6,
    color: praxisVars.textPrimary,
  },
});

export interface DiffBlockProps {
  title: string;
  isNewOnly?: boolean;
  originalAstryx?: React.ReactNode;
  praxisContent: React.ReactNode;
}

/**
 * Preserves Astryx documentation verbatim: extensively edited sections appear struck-through
 * inside a collapsible disclosure alongside the new `(NEW)` Praxis specification.
 */
export function DiffBlock({ title, isNewOnly = false, originalAstryx, praxisContent }: DiffBlockProps) {
  return (
    <div {...stylex.props(styles.wrapper)}>
      <div {...stylex.props(styles.headerRow)}>
        <span {...stylex.props(styles.title)}>{title}</span>
        <span {...stylex.props(styles.newBadge)}>{isNewOnly ? '(NEW) PRAXIS' : '(NEW) PRAXIS OVERRIDE'}</span>
      </div>

      {originalAstryx && (
        <details {...stylex.props(styles.details)}>
          <summary {...stylex.props(styles.summary)}>
            <ChevronRight size={13} />
            <span style={{ textDecoration: 'line-through' }}>Original Astryx Documentation</span>
            <span style={{ fontSize: 11, opacity: 0.8 }}>(Superseded — click to expand)</span>
          </summary>
          <div {...stylex.props(styles.strikeBox)}>{originalAstryx}</div>
        </details>
      )}

      <div {...stylex.props(styles.praxisBody)}>{praxisContent}</div>
    </div>
  );
}
