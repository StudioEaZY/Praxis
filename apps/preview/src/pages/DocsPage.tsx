import React, { useEffect, useMemo, useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import {
  ASTRYX_DOCS_INDEX,
  DOCS_SECTIONS,
  type DocIndexEntry,
  type DocSectionKey,
} from '../data/docsIndex.generated.ts';
import {
  PRAXIS_DOC_DIFFS,
  PRAXIS_NEW_DOC_BODY,
  PRAXIS_NEW_DOC_ENTRIES,
} from '../data/praxisDocOverrides.tsx';
import { MarkdownView } from '../components/MarkdownView.tsx';

interface LoadedDocPayload {
  id: string;
  section: string;
  title: string;
  markdown: string;
  sourceUrl: string;
  upstreamPath: string;
}

const sectionCache = new Map<string, Record<string, LoadedDocPayload>>();

const ALL_DOCS: DocIndexEntry[] = [...PRAXIS_NEW_DOC_ENTRIES, ...ASTRYX_DOCS_INDEX];

const styles = stylex.create({
  layout: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '24px 20px 64px',
    display: 'grid',
    gridTemplateColumns: '300px minmax(0, 1fr)',
    gap: '24px',
    alignItems: 'start',
  },
  sidebar: {
    position: 'sticky',
    top: '76px',
    maxHeight: 'calc(100vh - 104px)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    paddingInline: '10px',
    height: '32px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontSize: '12.5px',
  },
  filterRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
    flexShrink: 0,
  },
  filterPill: {
    paddingInline: '7px',
    paddingBlock: '3px',
    borderRadius: praxisVars.radiusInner,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  filterPillActive: {
    borderColor: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  treeScroll: {
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    paddingRight: '4px',
  },
  sectionToggle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    width: '100%',
    paddingInline: '6px',
    paddingBlock: '5px',
    borderWidth: 0,
    borderRadius: praxisVars.radiusInner,
    backgroundColor: 'transparent',
    color: praxisVars.textMuted,
    fontSize: '10.5px',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    textAlign: 'left',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  sideList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    paddingLeft: '4px',
  },
  sideBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    paddingInline: '9px',
    paddingBlock: '6px',
    borderRadius: '6px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12px',
    fontWeight: 500,
    textAlign: 'left',
    cursor: 'pointer',
    ':hover': {
      color: praxisVars.textPrimary,
      backgroundColor: praxisVars.surfaceInset,
    },
  },
  sideBtnActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
  badgeNew: {
    fontSize: '9px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 700,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
    flexShrink: 0,
  },
  badgeDiff: {
    fontSize: '9px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 700,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: 'rgba(34, 197, 94, 0.16)',
    color: '#22c55e',
    flexShrink: 0,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    minWidth: 0,
  },
  docHeader: {
    padding: '20px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  headerTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap',
  },
  h1: {
    margin: 0,
    fontSize: '25px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: praxisVars.textPrimary,
  },
  sub: {
    margin: 0,
    fontSize: '13.5px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
  },
  sourceLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '9px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusInner,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontFamily: praxisVars.fontMono,
    textDecoration: 'none',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      color: praxisVars.textPrimary,
    },
  },
  card: {
    padding: '20px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
});

export function DocsPage() {
  const [selectedId, setSelectedId] = useState<string>('cli/getting-started');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'praxis' | 'base'>('all');
  const [openSections, setOpenSections] = useState<Record<DocSectionKey, boolean>>({
    praxis: true,
    cli: true,
    architecture: true,
    design: false,
    families: false,
    contributing: false,
    specs: false,
  });

  const [loadedDoc, setLoadedDoc] = useState<LoadedDocPayload | null>(null);
  const [loading, setLoading] = useState(false);

  const selectedEntry = useMemo(
    () => ALL_DOCS.find((d) => d.id === selectedId) ?? ALL_DOCS[0],
    [selectedId],
  );

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_DOCS.filter((d) => {
      const isPraxis = d.section === 'praxis' || Boolean(PRAXIS_DOC_DIFFS[d.id]);
      if (statusFilter === 'praxis' && !isPraxis) return false;
      if (statusFilter === 'base' && isPraxis) return false;
      if (
        q &&
        !d.title.toLowerCase().includes(q) &&
        !d.id.toLowerCase().includes(q) &&
        !d.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, statusFilter]);

  useEffect(() => {
    if (!selectedEntry || selectedEntry.section === 'praxis') {
      setLoadedDoc(null);
      setLoading(false);
      return;
    }

    const sec = selectedEntry.section;
    const cached = sectionCache.get(sec);
    if (cached) {
      setLoadedDoc(cached[selectedEntry.id] ?? null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetch(`/docs/${sec}.json`)
      .then((res) => res.json())
      .then((bucket: Record<string, LoadedDocPayload>) => {
        sectionCache.set(sec, bucket);
        if (!cancelled) {
          setLoadedDoc(bucket[selectedEntry.id] ?? null);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedDoc(null);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedEntry]);

  const toggleSection = (key: DocSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const diffOverride = PRAXIS_DOC_DIFFS[selectedEntry.id];
  const praxisBody = PRAXIS_NEW_DOC_BODY[selectedEntry.id];

  const diffOrNewCount = useMemo(
    () => ALL_DOCS.filter((d) => d.section === 'praxis' || Boolean(PRAXIS_DOC_DIFFS[d.id])).length,
    [],
  );

  return (
    <div {...stylex.props(styles.layout)}>
      <aside {...stylex.props(styles.sidebar)}>
        <div {...stylex.props(styles.searchBox)}>
          <Search size={13} color="var(--praxis-text-muted)" />
          <input
            type="search"
            value={query}
            placeholder={`Search ${ALL_DOCS.length} docs...`}
            onChange={(e) => setQuery(e.target.value)}
            {...stylex.props(styles.searchInput)}
          />
        </div>

        <div {...stylex.props(styles.filterRow)}>
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            {...stylex.props(styles.filterPill, statusFilter === 'all' && styles.filterPillActive)}
          >
            All ({ALL_DOCS.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('praxis')}
            {...stylex.props(styles.filterPill, statusFilter === 'praxis' && styles.filterPillActive)}
          >
            Praxis ({diffOrNewCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('base')}
            {...stylex.props(styles.filterPill, statusFilter === 'base' && styles.filterPillActive)}
          >
            Astryx Base
          </button>
        </div>

        <div {...stylex.props(styles.treeScroll)}>
          {DOCS_SECTIONS.map((sec) => {
            const entries = filteredDocs.filter((d) => d.section === sec.key);
            if (entries.length === 0) return null;
            const isExpanded = Boolean(query.trim()) || openSections[sec.key];

            return (
              <div key={sec.key}>
                <button
                  type="button"
                  onClick={() => toggleSection(sec.key)}
                  {...stylex.props(styles.sectionToggle)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    <span>{sec.label}</span>
                  </span>
                  <span style={{ fontFamily: 'var(--praxis-font-mono)', opacity: 0.75 }}>{entries.length}</span>
                </button>

                {isExpanded && (
                  <div {...stylex.props(styles.sideList)}>
                    {entries.map((entry) => {
                      const active = entry.id === selectedEntry.id;
                      const isNew = entry.section === 'praxis';
                      const hasDiff = Boolean(PRAXIS_DOC_DIFFS[entry.id]);

                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => setSelectedId(entry.id)}
                          {...stylex.props(styles.sideBtn, active && styles.sideBtnActive)}
                        >
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {entry.title}
                          </span>
                          {isNew && <span {...stylex.props(styles.badgeNew)}>NEW</span>}
                          {!isNew && hasDiff && <span {...stylex.props(styles.badgeDiff)}>DIFF</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      <main {...stylex.props(styles.content)}>
        <div {...stylex.props(styles.docHeader)}>
          <div {...stylex.props(styles.headerTop)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 {...stylex.props(styles.h1)}>{selectedEntry.title}</h1>
              {selectedEntry.section === 'praxis' && <span {...stylex.props(styles.badgeNew)}>NEW</span>}
              {selectedEntry.section !== 'praxis' && diffOverride && (
                <span {...stylex.props(styles.badgeDiff)}>PRAXIS DIFF + ASTRYX BASE</span>
              )}
            </div>
            <a
              href={selectedEntry.sourceUrl}
              target="_blank"
              rel="noreferrer"
              {...stylex.props(styles.sourceLink)}
            >
              <span>{selectedEntry.upstreamPath}</span>
              <ExternalLink size={12} />
            </a>
          </div>
          <p {...stylex.props(styles.sub)}>
            {selectedEntry.section === 'praxis'
              ? selectedEntry.summary
              : `Mirrored directly from upstream Astryx (${selectedEntry.upstreamPath}). Customized topics display struck-through collapsible diffs above the full reference so original Astryx documentation is never lost.`}
          </p>
        </div>

        {/* New Praxis-exclusive extension guides */}
        {praxisBody}

        {/* Progressive Praxis Diff layered above the canonical Astryx markdown */}
        {diffOverride}

        {/* Lazily loaded full Astryx markdown content */}
        {selectedEntry.section !== 'praxis' && (
          <div {...stylex.props(styles.card)}>
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--praxis-text-muted)' }}>
                <Sparkles size={14} />
                <span>Loading upstream Astryx documentation ({selectedEntry.section})...</span>
              </div>
            ) : loadedDoc ? (
              <MarkdownView markdown={loadedDoc.markdown} />
            ) : (
              <div style={{ color: 'var(--praxis-text-muted)' }}>
                Unable to load markdown content for <code>{selectedEntry.id}</code>. Run <code>pnpm sync-docs</code> to
                refresh local mirrors.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
