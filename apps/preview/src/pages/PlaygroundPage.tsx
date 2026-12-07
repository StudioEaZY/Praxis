import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Code2, Cpu, Columns2, Terminal } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { PraxisButton, mergeSx } from '@praxis/core';
import type { PreviewRoute } from '../components/TopBar.tsx';

const styles = stylex.create({
  page: {
    maxWidth: '960px',
    marginInline: 'auto',
    padding: '48px 20px 80px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '20px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    paddingInline: '12px',
    paddingBlock: '5px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    fontWeight: 700,
  },
  title: {
    margin: 0,
    fontSize: '36px',
    fontWeight: 700,
    letterSpacing: '-0.03em',
    color: praxisVars.textPrimary,
  },
  desc: {
    margin: 0,
    maxWidth: '58ch',
    fontSize: '15px',
    lineHeight: 1.6,
    color: praxisVars.textSecondary,
  },
  previewCard: {
    width: '100%',
    padding: '22px',
    borderRadius: '16px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.borderStrong,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px',
    textAlign: 'left',
  },
  item: {
    padding: '14px',
    borderRadius: '10px',
    backgroundColor: praxisVars.surfaceInset,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
});

export function PlaygroundPage({ onNavigate }: { onNavigate: (r: PreviewRoute) => void }) {
  return (
    <div {...stylex.props(styles.page)}>
      <span {...stylex.props(styles.badge)}>
        <Terminal size={13} />
        <span>PLAYGROUND · COMING SOON</span>
      </span>

      <h1 {...stylex.props(styles.title)}>Live Multi-Device StyleX Sandbox</h1>

      <p {...stylex.props(styles.desc)}>
        We are building an interactive split-screen Praxis Playground where you can author JSX +{' '}
        <code>stylex.create()</code> rules and inspect Desktop, Mobile, Foldable, and Web behavioral adaptations side by
        side in real time.
      </p>

      <div {...mergeSx(stylex.props(styles.previewCard), 'praxis-dot-matrix')}>
        <div {...stylex.props(styles.item)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
            <Code2 size={14} />
            <span>In-Browser StyleX Compiler</span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Edit Praxis tokens and atomic StyleX styles with instant hot preview.
          </div>
        </div>
        <div {...stylex.props(styles.item)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
            <Columns2 size={14} />
            <span>Simultaneous Posture Diffs</span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Test Desktop mouse+Shift, Mobile multi-touch, and Foldable hinge states simultaneously.
          </div>
        </div>
        <div {...stylex.props(styles.item)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
            <Cpu size={14} />
            <span>One-Click Export</span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--praxis-text-secondary)' }}>
            Export ready-to-paste TypeScript + StyleX recipes or Astryx CLI kits.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <PraxisButton label="Try Live Components Now" variant="primary" onClick={() => onNavigate('components')} />
        <PraxisButton label="Open Studio Templates" variant="secondary" onClick={() => onNavigate('templates')} />
      </div>
    </div>
  );
}
