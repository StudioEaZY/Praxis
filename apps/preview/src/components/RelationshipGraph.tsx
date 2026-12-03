import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { ArrowRight, GitBranch, Layers } from 'lucide-react';
import type { PraxisComponentRecord } from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';

const styles = stylex.create({
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '14px',
    borderRadius: '10px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12.5px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: '10px',
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '10px',
    borderRadius: '8px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  groupLabel: {
    fontSize: '10.5px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: praxisVars.textMuted,
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: '6px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    cursor: 'pointer',
  },
  empty: {
    fontSize: '11.5px',
    color: praxisVars.textMuted,
  },
});

export interface RelationshipGraphProps {
  component: PraxisComponentRecord;
  onSelectComponent: (name: string) => void;
}

export function RelationshipGraph({ component, onSelectComponent }: RelationshipGraphProps) {
  const { relationships } = component;
  const groups = [
    {
      label: 'Astryx Base Origin',
      items: relationships.extendsAstryx ? [relationships.extendsAstryx] : [],
      emptyLabel: 'Original Praxis primitive',
    },
    {
      label: 'Cross-Platform Morphs',
      items: relationships.morphsTo ?? [],
      emptyLabel: 'Consistent layout across platforms',
    },
    {
      label: 'Composed Of',
      items: relationships.composedOf ?? [],
      emptyLabel:
        component.name === 'InspectorPanel' || component.name === 'Card'
          ? 'Slot container (accepts any children)'
          : 'Atomic primitive (no sub-controls)',
    },
    {
      label: 'Used Inside',
      items: relationships.usedIn ?? [],
      emptyLabel: 'Top-level / standalone control',
    },
  ];

  return (
    <div {...stylex.props(styles.card)}>
      <div {...stylex.props(styles.header)}>
        <span {...stylex.props(styles.title)}>
          <GitBranch size={14} />
          <span>Component Relationship Map</span>
        </span>
        <span style={{ fontSize: 11, color: 'var(--praxis-text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Layers size={12} /> Click any node to inspect
        </span>
      </div>

      <div {...stylex.props(styles.grid)}>
        {groups.map((g) => (
          <div key={g.label} {...stylex.props(styles.group)}>
            <span {...stylex.props(styles.groupLabel)}>{g.label}</span>
            {g.items.length > 0 ? (
              <div {...stylex.props(styles.chips)}>
                {g.items.map((target) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => onSelectComponent(target)}
                    {...stylex.props(styles.chip)}
                  >
                    <span>{target}</span>
                    <ArrowRight size={11} />
                  </button>
                ))}
              </div>
            ) : (
              <span {...stylex.props(styles.empty)}>{g.emptyLabel}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
