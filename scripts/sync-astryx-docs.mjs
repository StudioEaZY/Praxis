import { execSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outIndexFile = resolve(rootDir, 'apps/preview/src/data/docsIndex.generated.ts');
const outPublicDocsDir = resolve(rootDir, 'apps/preview/public/docs');

const CLI_TOPICS = [
  { topic: 'getting-started', title: 'Getting Started' },
  { topic: 'working-with-ai', title: 'Working with AI' },
  { topic: 'principles', title: 'Principles' },
  { topic: 'theme', title: 'Themes Overview' },
  { topic: 'author-a-theme', title: 'Author a Theme' },
  { topic: 'use-a-theme', title: 'Use a Theme' },
  { topic: 'styling-overview', title: 'Styling Overview' },
  { topic: 'styling', title: 'Styling Guide' },
  { topic: 'layout', title: 'Layout System' },
  { topic: 'tokens', title: 'Design Tokens' },
  { topic: 'color', title: 'Color System' },
  { topic: 'typography', title: 'Typography' },
  { topic: 'spacing', title: 'Spacing' },
  { topic: 'shape', title: 'Shape & Radii' },
  { topic: 'elevation', title: 'Elevation & Shadows' },
  { topic: 'motion', title: 'Motion & Easing' },
  { topic: 'icons', title: 'Icons' },
  { topic: 'cli', title: 'CLI Reference' },
  { topic: 'migration', title: 'Migration Guide' },
  { topic: 'authoring', title: 'Authoring Integrations' },
  { topic: 'internationalization', title: 'Internationalization & RTL' },
  { topic: 'browser-support', title: 'Browser Support' },
  { topic: 'is-my-code-good', title: 'Quality Checklist' },
];

function extractTitle(md, fallbackTitle) {
  const m = md.match(/^#\s+(.+)$/m);
  if (m) return m[1].trim().replace(/[`*_]/g, '');
  return fallbackTitle;
}

function extractSummary(md) {
  const lines = md
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && !l.startsWith('```') && !l.startsWith('>') && !l.startsWith('|') && !l.startsWith('---'));
  const first = lines[0] ?? '';
  return first.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '').slice(0, 140);
}

function titleFromSlug(slug) {
  return slug
    .replace(/\.md$/i, '')
    .split(/[-/]/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function classifyRepoSection(path) {
  if (path.startsWith('docs/architecture/')) return 'architecture';
  if (path.startsWith('docs/design/')) return 'design';
  if (path.startsWith('docs/families/')) return 'families';
  if (path.startsWith('docs/contributing/')) return 'contributing';
  if (path.startsWith('docs/specs/')) return 'specs';
  return 'contributing';
}

async function fetchWithPool(paths, concurrency = 12) {
  const results = new Map();
  let cursor = 0;

  async function worker() {
    while (cursor < paths.length) {
      const idx = cursor++;
      const path = paths[idx];
      const url = `https://raw.githubusercontent.com/meta/astryx/main/${path}`;
      try {
        const res = await fetch(url);
        if (res.ok) {
          results.set(path, await res.text());
        } else {
          console.warn(`Warn: HTTP ${res.status} for ${path}`);
        }
      } catch (err) {
        console.warn(`Warn: failed fetching ${path}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return results;
}

async function main() {
  console.log('1. Extracting bundled @astryxdesign/cli consumer guides...');
  const cliDocs = {};
  const indexEntries = [];

  for (const item of CLI_TOPICS) {
    try {
      const raw = execSync(`pnpm exec astryx docs ${item.topic}`, {
        cwd: rootDir,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const id = `cli/${item.topic}`;
      cliDocs[id] = {
        id,
        section: 'cli',
        title: extractTitle(raw, item.title),
        markdown: raw,
        sourceUrl: `https://astryx.atmeta.com/docs/${item.topic}`,
        upstreamPath: `@astryxdesign/cli docs ${item.topic}`,
      };
      indexEntries.push({
        id,
        section: 'cli',
        title: cliDocs[id].title,
        summary: extractSummary(raw) || item.title,
        source: 'astryx-cli',
        sourceUrl: cliDocs[id].sourceUrl,
        upstreamPath: cliDocs[id].upstreamPath,
      });
    } catch {
      console.warn(`Warn: skipping CLI topic ${item.topic}`);
    }
  }

  console.log('2. Listing upstream meta/astryx/docs tree via GitHub...');
  let docPaths = [];
  try {
    const treeJson = execSync('gh api "repos/meta/astryx/git/trees/main?recursive=1"', {
      cwd: rootDir,
      encoding: 'utf8',
      maxBuffer: 25 * 1024 * 1024,
    });
    const parsed = JSON.parse(treeJson);
    docPaths = (parsed.tree || [])
      .filter((entry) => entry.type === 'blob' && typeof entry.path === 'string' && entry.path.startsWith('docs/') && entry.path.endsWith('.md'))
      .map((entry) => entry.path);
  } catch (err) {
    console.error('Failed querying gh api for meta/astryx tree:', err instanceof Error ? err.message : String(err));
    process.exit(1);
  }

  console.log(`3. Downloading ${docPaths.length} upstream markdown docs from meta/astryx...`);
  const downloaded = await fetchWithPool(docPaths, 12);

  const sectionBuckets = {
    cli: cliDocs,
    architecture: {},
    design: {},
    families: {},
    contributing: {},
    specs: {},
  };

  for (const path of docPaths) {
    const md = downloaded.get(path);
    if (!md) continue;
    const section = classifyRepoSection(path);
    const id = path.replace(/^docs\//, '').replace(/\.md$/i, '');
    const cleanId = id === 'README' ? 'contributing/overview' : id.replace(/\/README$/, '/overview');
    const fallback = titleFromSlug(cleanId.split('/').pop() || cleanId);
    const title = extractTitle(md, fallback);

    sectionBuckets[section][cleanId] = {
      id: cleanId,
      section,
      title,
      markdown: md,
      sourceUrl: `https://github.com/meta/astryx/blob/main/${path}`,
      upstreamPath: path,
    };

    indexEntries.push({
      id: cleanId,
      section,
      title,
      summary: extractSummary(md) || title,
      source: 'astryx-repo',
      sourceUrl: sectionBuckets[section][cleanId].sourceUrl,
      upstreamPath: path,
    });
  }

  rmSync(outPublicDocsDir, { recursive: true, force: true });
  mkdirSync(outPublicDocsDir, { recursive: true });

  for (const [sectionKey, bucket] of Object.entries(sectionBuckets)) {
    writeFileSync(resolve(outPublicDocsDir, `${sectionKey}.json`), JSON.stringify(bucket), 'utf8');
  }

  mkdirSync(dirname(outIndexFile), { recursive: true });
  const generatedTs = `// AUTO-GENERATED by scripts/sync-astryx-docs.mjs from meta/astryx/docs and @astryxdesign/cli
// Do not hand-edit; re-run \`pnpm sync-docs\` to refresh.

export type DocSectionKey =
  | 'praxis'
  | 'cli'
  | 'architecture'
  | 'design'
  | 'families'
  | 'contributing'
  | 'specs';

export interface DocSectionMeta {
  key: DocSectionKey;
  label: string;
  description: string;
}

export interface DocIndexEntry {
  id: string;
  section: DocSectionKey;
  title: string;
  summary: string;
  source: 'praxis' | 'astryx-cli' | 'astryx-repo';
  sourceUrl: string;
  upstreamPath: string;
}

export const DOCS_SECTIONS: DocSectionMeta[] = [
  { key: 'praxis', label: 'Praxis Extensions (NEW)', description: 'Open behavioral logic, custom OS authoring, Atomic composition & tactile craft' },
  { key: 'cli', label: 'Consumer Guides (@astryx/cli)', description: 'Getting started, tokens, styling, layout, CLI, migration & authoring guides' },
  { key: 'architecture', label: 'Architecture (meta/astryx)', description: 'Layer runtime, size cascade, interaction modality & theme compilation specs' },
  { key: 'design', label: 'Design System (meta/astryx)', description: 'Color emphasis, elevation, motion, control rhythm, typography & mobile guidelines' },
  { key: 'families', label: 'Component Families (meta/astryx)', description: 'Canonical contracts for buttons, inputs, overlays, navigation & layouts' },
  { key: 'contributing', label: 'Contributing & Releases', description: 'API conventions, CLI contracts, spec writing & release process' },
  { key: 'specs', label: 'RFC Specs (AST-001..142)', description: 'Complete upstream Astryx technical specifications' },
];

export const ASTRYX_DOCS_INDEX: DocIndexEntry[] = ${JSON.stringify(indexEntries, null, 2)};
`;

  writeFileSync(outIndexFile, generatedTs, 'utf8');
  console.log(`Synced ${indexEntries.length} Astryx docs across ${Object.keys(sectionBuckets).length} JSON sections!`);
}

main();
