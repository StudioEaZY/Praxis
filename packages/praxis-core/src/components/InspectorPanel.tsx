import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  panel: {
    flexShrink: 0,
    backgroundColor: praxisVars.surfacePanel,
    backgroundImage: praxisVars.panelGradient,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    borderRadius: praxisVars.radiusPanel,
    boxShadow: praxisVars.panelShadow,
    overflow: 'hidden',
    transitionProperty: 'border-radius, box-shadow, background-color',
    transitionDuration: '180ms',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingInline: '14px',
    paddingBlock: '10px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
  },
  headerCompact: {
    paddingInline: '10px',
    paddingBlock: '7px',
  },
  headerCollapsed: {
    borderBottomColor: 'transparent',
  },
  titleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  title: {
    fontSize: '13px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
    letterSpacing: '-0.01em',
  },
  titleCompact: {
    fontSize: '12px',
  },
  subtitle: {
    fontSize: '11px',
    color: praxisVars.textMuted,
    fontFamily: praxisVars.fontMono,
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  iconBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
    ':hover': {
      backgroundColor: praxisVars.surfaceInset,
      color: praxisVars.textPrimary,
    },
  },
  iconBtnTouch: {
    width: '34px',
    height: '34px',
  },
  body: {
    padding: '14px',
  },
  bodyCompact: {
    padding: '10px',
  },
});

export interface InspectorPanelProps {
  title: string;
  subtitle?: string;
  onReset?: () => void;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  pattern?: 'none' | 'dots' | 'noise';
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * (NEW) Praxis InspectorPanel: Studio parameter container inspired by Image 2 & 3.
 * Provides a Reset (↺) action, collapse toggle, optional micro-dot/noise texture,
 * and automatic density adaptation across Desktop, Mobile, and Web.
 */
export function InspectorPanel({
  title,
  subtitle,
  onReset,
  collapsible = true,
  defaultCollapsed = false,
  pattern = 'noise',
  headerExtra,
  children,
}: InspectorPanelProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const { density, touchCapable } = usePraxisBehavior();
  const isCompact = density === 'compact';

  const patternClass =
    pattern === 'dots' ? 'praxis-dot-matrix' : pattern === 'noise' ? 'praxis-noise-subtle' : undefined;

  return (
    <section {...mergeSx(stylex.props(styles.panel), patternClass)}>
      <header
        {...stylex.props(
          styles.header,
          isCompact && styles.headerCompact,
          collapsed && styles.headerCollapsed,
        )}
      >
        <div {...stylex.props(styles.titleGroup)}>
          <span {...stylex.props(styles.title, isCompact && styles.titleCompact)}>{title}</span>
          {subtitle && <span {...stylex.props(styles.subtitle)}>{subtitle}</span>}
        </div>
        <div {...stylex.props(styles.actions)}>
          {headerExtra}
          {onReset && (
            <button
              type="button"
              title="Reset panel parameters"
              aria-label={`Reset ${title}`}
              onClick={onReset}
              {...stylex.props(styles.iconBtn, touchCapable && styles.iconBtnTouch)}
            >
              <RotateCcw size={13} />
            </button>
          )}
          {collapsible && (
            <button
              type="button"
              aria-expanded={!collapsed}
              aria-label={collapsed ? `Expand ${title}` : `Collapse ${title}`}
              onClick={() => setCollapsed((c) => !c)}
              {...stylex.props(styles.iconBtn, touchCapable && styles.iconBtnTouch)}
            >
              {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </button>
          )}
        </div>
      </header>
      {!collapsed && (
        <div {...stylex.props(styles.body, isCompact && styles.bodyCompact)}>{children}</div>
      )}
    </section>
  );
}
