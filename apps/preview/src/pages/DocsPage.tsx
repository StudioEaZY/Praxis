import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { BookOpen, Terminal, Layers, Palette, Sparkles, Cpu } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { DiffBlock } from '../components/DiffBlock.tsx';

type DocTopicId =
  | 'getting-started'
  | 'core'
  | 'cli'
  | 'theming'
  | 'stylex-swizzle'
  | 'behavioral-theming'
  | 'input-foldables'
  | 'micro-interactions';

const styles = stylex.create({
  layout: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '24px 20px 64px',
    display: 'grid',
    gridTemplateColumns: '260px minmax(0, 1fr)',
    gap: '24px',
    alignItems: 'start',
  },
  sidebar: {
    position: 'sticky',
    top: '76px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '12px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  sideHeading: {
    fontSize: '10.5px',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: praxisVars.textMuted,
    paddingInline: '8px',
    paddingTop: '8px',
    paddingBottom: '4px',
  },
  sideBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '10px',
    paddingBlock: '7px',
    borderRadius: '8px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '12.5px',
    fontWeight: 500,
    textAlign: 'left',
    cursor: 'pointer',
  },
  sideBtnActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    fontWeight: 600,
  },
  newTag: {
    fontSize: '9.5px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 700,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  docHeader: {
    padding: '20px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  h1: {
    margin: '0 0 8px',
    fontSize: '26px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: praxisVars.textPrimary,
  },
  sub: {
    margin: 0,
    fontSize: '14px',
    lineHeight: 1.6,
    color: praxisVars.textSecondary,
  },
  codeBlock: {
    margin: '10px 0',
    padding: '12px 14px',
    borderRadius: '8px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    lineHeight: 1.55,
    overflowX: 'auto',
    color: praxisVars.textPrimary,
  },
  card: {
    padding: '18px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '13.5px',
    lineHeight: 1.6,
    color: praxisVars.textPrimary,
  },
});

const TOPICS: Array<{ id: DocTopicId; label: string; group: 'cloned' | 'new'; icon: React.ReactNode }> = [
  { id: 'getting-started', label: 'Getting Started', group: 'cloned', icon: <BookOpen size={14} /> },
  { id: 'core', label: 'Core Library (174+)', group: 'cloned', icon: <Layers size={14} /> },
  { id: 'cli', label: 'CLI Reference', group: 'cloned', icon: <Terminal size={14} /> },
  { id: 'theming', label: 'Theming & Tokens', group: 'cloned', icon: <Palette size={14} /> },
  { id: 'stylex-swizzle', label: 'StyleX & Swizzling', group: 'cloned', icon: <Cpu size={14} /> },
  { id: 'behavioral-theming', label: 'Behavioral Theming', group: 'new', icon: <Sparkles size={14} /> },
  { id: 'input-foldables', label: 'Input & Foldables', group: 'new', icon: <Sparkles size={14} /> },
  { id: 'micro-interactions', label: 'Tactile Details', group: 'new', icon: <Sparkles size={14} /> },
];

export function DocsPage() {
  const [topic, setTopic] = useState<DocTopicId>('getting-started');

  return (
    <div {...stylex.props(styles.layout)}>
      <aside {...stylex.props(styles.sidebar)}>
        <span {...stylex.props(styles.sideHeading)}>Astryx Foundation (Cloned + Diffs)</span>
        {TOPICS.filter((t) => t.group === 'cloned').map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopic(t.id)}
            {...stylex.props(styles.sideBtn, topic === t.id && styles.sideBtnActive)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {t.icon}
              <span>{t.label}</span>
            </span>
          </button>
        ))}

        <span {...stylex.props(styles.sideHeading)}>Praxis Extensions</span>
        {TOPICS.filter((t) => t.group === 'new').map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTopic(t.id)}
            {...stylex.props(styles.sideBtn, topic === t.id && styles.sideBtnActive)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {t.icon}
              <span>{t.label}</span>
            </span>
            <span {...stylex.props(styles.newTag)}>NEW</span>
          </button>
        ))}
      </aside>

      <main {...stylex.props(styles.content)}>
        {topic === 'getting-started' && (
          <>
            <div {...stylex.props(styles.docHeader)}>
              <h1 {...stylex.props(styles.h1)}>Getting Started</h1>
              <p {...stylex.props(styles.sub)}>
                Cloned faithfully from <code>astryx.atmeta.com/docs/getting-started</code>. Sections heavily adapted by{' '}
                <strong>Praxis</strong> keep the original Astryx guide struck-through and collapsible while tagging new
                conventions with <strong>(NEW)</strong>.
              </p>
            </div>

            <DiffBlock
              title="Quick Start with AI (#quick-start-with-ai)"
              originalAstryx={
                <div>
                  <p>
                    Paste this into your AI coding tool and let it handle the setup:
                    <br />
                    <code>
                      Install @astryxdesign/core, @stylexjs/stylex, @astryxdesign/theme-neutral, and @astryxdesign/cli in
                      this project, then run `npx @astryxdesign/cli init` to set up agent docs. Read the generated files
                      to learn the conventions.
                    </code>
                  </p>
                  <p>
                    Give it a look: Ask me what look and feel this app should have. Run `pnpm exec astryx theme list`,
                    install the closest theme package, and run `theme add &lt;slug&gt;`.
                  </p>
                </div>
              }
              praxisContent={
                <div id="quick-start-with-ai">
                  <p>
                    In <strong>Praxis</strong>, AI setup provisions both the Astryx core catalog and the 3 behavioral
                    platform themes (<code>desktop</code>, <code>mobile</code>, <code>web</code>) plus StyleX tokens:
                  </p>
                  <pre {...stylex.props(styles.codeBlock)}>
                    {`Install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex @stylexjs/unplugin @praxis/core @praxis/themes.\nRun \`pnpm exec astryx init --all\` to generate AGENTS.md, then wrap your app in <PraxisProvider platform="web" colorMode="dark">.`}
                  </pre>
                </div>
              }
            />

            <div {...stylex.props(styles.card)}>
              <h2 style={{ margin: '0 0 8px', fontSize: 17 }}>Install (Preserved Astryx Base)</h2>
              <p style={{ margin: '0 0 8px', color: 'var(--praxis-text-secondary)' }}>
                Astryx and Praxis require <strong>React 19 or later</strong> (<code>react</code> and{' '}
                <code>react-dom &gt;= 19.0.0</code>) and <code>@stylexjs/stylex</code>.
              </p>
              <pre {...stylex.props(styles.codeBlock)}>
                {`# pnpm (Praxis workspace standard)\npnpm add @astryxdesign/core@0.7.17 @stylexjs/stylex @astryxdesign/theme-neutral@0.7.17\npnpm add -D @astryxdesign/cli@0.7.17 @stylexjs/unplugin\n\n# Initialize agent cheat sheets\npnpm exec astryx init --all`}
              </pre>
            </div>

            <DiffBlock
              title="Add Base CSS and Platform Themes"
              originalAstryx={
                <pre {...stylex.props(styles.codeBlock)}>
                  {`@import '@astryxdesign/core/reset.css';\n@import '@astryxdesign/core/astryx.css';\n<Theme theme={themes[defaultThemeSlug]}><App /></Theme>`}
                </pre>
              }
              praxisContent={
                <div>
                  <p>
                    Import Astryx&rsquo;s prebuilt layers alongside Praxis&rsquo;s tactile texture sheet (
                    <code>@praxis/themes/textures.css</code>), then use <code>&lt;PraxisProvider&gt;</code> instead of a
                    static single-platform <code>&lt;Theme&gt;</code>:
                  </p>
                  <pre {...stylex.props(styles.codeBlock)}>
                    {`import '@astryxdesign/core/reset.css';\nimport '@astryxdesign/core/astryx.css';\nimport '@astryxdesign/theme-neutral/theme.css';\nimport '@praxis/themes/textures.css';\n\nimport { PraxisProvider } from '@praxis/core';\n\n<PraxisProvider platform="desktop" colorMode="dark" posture="flat">\n  <App />\n</PraxisProvider>`}
                  </pre>
                </div>
              }
            />
          </>
        )}

        {topic === 'core' && (
          <>
            <div {...stylex.props(styles.docHeader)}>
              <h1 {...stylex.props(styles.h1)}>Core Library (174 Astryx + 11 Praxis New)</h1>
              <p {...stylex.props(styles.sub)}>
                Every component from <code>@astryxdesign/core</code> is imported and re-exported through{' '}
                <code>@praxis/core/astryx-all</code> so teams can adopt Praxis progressively.
              </p>
            </div>
            <DiffBlock
              title="Progressive Component Override Model"
              originalAstryx={
                <p>
                  Import each component directly from <code>@astryxdesign/core/&lt;Name&gt;</code>. Props follow
                  Astryx conventions: <code>label</code> for buttons/tabs/badges, <code>is*</code> booleans,{' '}
                  <code>value</code> + <code>onChange</code> for inputs.
                </p>
              }
              praxisContent={
                <div>
                  <p>
                    Praxis preserves Astryx&rsquo;s prop ergonomics while upgrading key primitives with cross-device
                    behavioral logic and tracking readiness in <code>PRAXIS_COMPONENT_REGISTRY</code>:
                  </p>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                    <li>
                      <strong>Praxis Ready</strong>: <code>Button</code>, <code>Slider</code>, <code>Switch</code>,{' '}
                      <code>SegmentedControl</code>, <code>Kbd</code>, <code>Dialog</code> / <code>BottomSheet</code>,{' '}
                      <code>Card</code>, <code>CommandPalette</code>, <code>ChatLayout</code>, <code>NumberInput</code>.
                    </li>
                    <li>
                      <strong>(NEW) Praxis Studio Controls</strong>: <code>RotaryKnob</code>, <code>VectorPad</code>,{' '}
                      <code>CurveEditor</code> (with Linear/Smooth toggle), <code>GradientPicker</code>,{' '}
                      <code>ColorPicker</code>, <code>ColorPalette</code>, <code>AnchorGrid</code>,{' '}
                      <code>InspectorPanel</code>, <code>ScrubNumberField</code>, <code>ColorSwatchPicker</code>,{' '}
                      <code>AdaptiveCommandSurface</code>.
                    </li>
                    <li>
                      <strong>Astryx Base</strong>: All remaining 160+ imported components are immediately usable and
                      themed by Desktop/Mobile/Web tokens while awaiting deep behavioral forks.
                    </li>
                  </ul>
                </div>
              }
            />
          </>
        )}

        {topic === 'cli' && (
          <div {...stylex.props(styles.card)}>
            <h1 {...stylex.props(styles.h1)}>Astryx CLI &amp; Praxis Sync</h1>
            <p style={{ color: 'var(--praxis-text-secondary)' }}>
              The Astryx CLI (<code>@astryxdesign/cli@0.7.17</code>) remains our authoritative source for component
              props, templates, and docs lookups inside the sandboxed workspace:
            </p>
            <pre {...stylex.props(styles.codeBlock)}>
              {`pnpm exec astryx component --list          # List all 174 @astryxdesign/core components\npnpm exec astryx component Button --detail full\npnpm exec astryx docs tokens/tokens-color\npnpm exec astryx template --list\npnpm sync-catalog                          # (NEW) Refresh Praxis's astryxCatalog.generated.ts`}
            </pre>
          </div>
        )}

        {topic === 'theming' && (
          <DiffBlock
            title="Single-Theme Tokens → 3 Behavioral Platform Themes"
            originalAstryx={
              <p>
                Create a theme with <code>defineTheme(&#123; extends: neutralTheme, tokens: ... &#125;)</code> to swap
                colors, radius, and spacing via CSS custom properties.
              </p>
            }
            praxisContent={
              <div>
                <p>
                  Praxis duplicates and extends <code>neutralTheme</code> into <strong>three parallel themes</strong>{' '}
                  plus a shared StyleX contract (<code>praxisVars</code> in{' '}
                  <code>@praxis/themes/tokens.stylex</code>):
                </p>
                <pre {...stylex.props(styles.codeBlock)}>
                  {`import { praxisDesktopTheme, praxisMobileTheme, praxisWebTheme } from '@praxis/themes';\nimport { praxisVars } from '@praxis/themes/tokens.stylex';`}
                </pre>
                <p>
                  Each theme pairs Light + Dark palettes with physical surface textures (fractalNoise grain, micro-dot
                  matrices, viewport grids, and dotted parameter leaders).
                </p>
              </div>
            }
          />
        )}

        {topic === 'stylex-swizzle' && (
          <div {...stylex.props(styles.card)}>
            <h1 {...stylex.props(styles.h1)}>StyleX &amp; Swizzling Setup</h1>
            <p style={{ color: 'var(--praxis-text-secondary)' }}>
              All Praxis components are authored with <code>@stylexjs/stylex</code> and compiled at build time via{' '}
              <code>@stylexjs/unplugin</code> in Vite (placed before <code>@vitejs/plugin-react</code>).
            </p>
            <pre {...stylex.props(styles.codeBlock)}>
              {`// apps/preview/vite.config.ts\nplugins: [\n  stylex.vite({\n    useCSSLayers: true,\n    unstable_moduleResolution: { type: 'commonJS', rootDir },\n  }),\n  react(),\n]`}
            </pre>
          </div>
        )}

        {topic === 'behavioral-theming' && (
          <DiffBlock
            isNewOnly
            title="Behavioral Theming: Same Container, Different Cognitive Load"
            praxisContent={
              <div>
                <p>
                  A theme in Praxis dictates <strong>how workflows restructure</strong> across form factors, not just
                  colors and corner radii. For example, <code>AdaptiveCommandSurface</code> renders a full Blender/C4D
                  Script Editor + AI Copilot on Desktop, but automatically abstracts the script editor behind a secondary
                  drawer on Mobile and elevates a fast <strong>1/4-screen AI Command Bar</strong>.
                </p>
                <p>
                  Meanwhile, <strong>Web</strong> dynamically inherits Desktop precision on wide fine-pointer viewports
                  and Mobile sheet/touch ergonomics on narrow or coarse-pointer devices.
                </p>
              </div>
            }
          />
        )}

        {topic === 'input-foldables' && (
          <DiffBlock
            isNewOnly
            title="Input Modalities, Touch Desktops & Foldable Postures"
            praxisContent={
              <div>
                <p>
                  <code>usePraxisBehavior()</code> resolves both platform and active input hardware:
                </p>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  <li>
                    <strong>Modifier keys (Desktop &amp; Web)</strong>: Hold <code>Shift</code> during pointer drag on{' '}
                    <code>PraxisSlider</code>, <code>RotaryKnob</code>, <code>VectorPad</code>, or{' '}
                    <code>ScrubNumberField</code> for 0.1× fine scrubbing.
                  </li>
                  <li>
                    <strong>Multi-touch Desktops &amp; Mobile</strong>: Pointer-capture controls automatically expand hit
                    areas to 44px+ when <code>touchCapable</code> is true, even on Desktop.
                  </li>
                  <li>
                    <strong>Foldable Posture</strong>: Setting <code>posture=&quot;foldable&quot;</code> activates
                    dual-pane hinge-aware splits inside <code>AdaptiveCommandSurface</code> and adaptive studio shells.
                  </li>
                </ul>
              </div>
            }
          />
        )}

        {topic === 'micro-interactions' && (
          <DiffBlock
            isNewOnly
            title="Tactile Micro-Interactions, Noise & Double-Click to Reset"
            praxisContent={
              <div>
                <p>
                  Every continuous Praxis control implements <code>useDoubleClickReset(defaultValue, onChange)</code>:
                </p>
                <pre {...stylex.props(styles.codeBlock)}>
                  {`const { justReset, resetHandlers } = useDoubleClickReset(defaultValue, onChange);\n// Triggers on double-click, double-tap (<300ms), or Alt+Click`}
                </pre>
                <p>
                  Combined with inline SVG <code>fractalNoise</code> grain, micro-dot coordinate grids, and brushed
                  metallic dial textures in <code>@praxis/themes/textures.css</code>, digital controls retain physical,
                  instrument-grade feedback without shipping bitmap assets.
                </p>
              </div>
            }
          />
        )}
      </main>
    </div>
  );
}
