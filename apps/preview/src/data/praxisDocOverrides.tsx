import React from 'react';
import { DiffBlock } from '../components/DiffBlock.tsx';
import type { DocIndexEntry } from './docsIndex.generated.ts';

export const PRAXIS_NEW_DOC_ENTRIES: DocIndexEntry[] = [
  {
    id: 'praxis/behavioral-logic',
    section: 'praxis',
    title: 'Open Behavioral Logic (Mix & Match)',
    summary: 'Compose buttonStyle, switchStyle, sliderStyle, resetGesture, fineScrubModifier & commandPresentation independently.',
    source: 'praxis',
    sourceUrl: 'https://github.com/StudioEaZY/Praxis',
    upstreamPath: 'packages/praxis-core/src/behavior/platformRegistry.ts',
  },
  {
    id: 'praxis/custom-platforms',
    section: 'praxis',
    title: 'Author Unlimited Custom Platforms',
    summary: 'Define custom desktop OSes (Windows 11, macOS, Linux KDE, SteamOS) or device classes using definePraxisPlatform().',
    source: 'praxis',
    sourceUrl: 'https://github.com/StudioEaZY/Praxis',
    upstreamPath: 'packages/praxis-core/src/behavior/PraxisProvider.tsx',
  },
  {
    id: 'praxis/atomic-composition',
    section: 'praxis',
    title: 'Atomic Design & Reactive Composer',
    summary: 'Navigate Atoms, Molecules, Organisms, Templates & Pages, wire shared channels, and save custom composites.',
    source: 'praxis',
    sourceUrl: 'https://github.com/StudioEaZY/Praxis',
    upstreamPath: 'packages/praxis-core/src/registry/componentRegistry.ts',
  },
  {
    id: 'praxis/tactile-details',
    section: 'praxis',
    title: 'Tactile Craft, Scrubbing & Noise',
    summary: 'Atomic ScrubNumberField (left/right body scrub + dblclick reset vs unit stepper arrows) and subtle fractalNoise.',
    source: 'praxis',
    sourceUrl: 'https://github.com/StudioEaZY/Praxis',
    upstreamPath: 'packages/praxis-themes/src/textures.css',
  },
];

export const PRAXIS_NEW_DOC_BODY: Record<string, React.ReactNode> = {
  'praxis/behavioral-logic': (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DiffBlock
        isNewOnly
        title="Composable Behavioral Traits (No Fixed Lock-In)"
        praxisContent={
          <div>
            <p>
              Instead of hardcoding behaviors to <code>desktop | mobile | web</code>, Praxis exposes every behavioral
              decision as a mix-and-matchable trait in <code>PraxisBehaviorTraits</code>:
            </p>
            <pre
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: 'var(--praxis-surface-inset)',
                overflowX: 'auto',
                fontSize: 12,
              }}
            >
              {`<PraxisProvider
  platform="desktop"
  behaviorOverrides={{
    buttonStyle: 'fluent-flat',       // 'fluent-flat' | 'monochrome-studio' | 'm3-pill'
    switchStyle: 'm3-expressive',     // 'rectangular' | 'capsule' | 'm3-expressive'
    sliderStyle: 'toolcraft-bar',     // 'fluent-circle' | 'toolcraft-bar' | 'm3-thick' | 'wave'
    colorPickerLayout: 'hex-pills',   // 'inspector-sliders' | 'dot-carousel' | 'hex-pills'
    fineScrubModifier: 'Meta',        // 'Shift' | 'Alt' | 'Meta' | 'None'
    resetGesture: 'both',             // 'both' | 'double-click' | 'alt-click' | 'double-tap' | 'none'
    noiseIntensity: 0.8,              // multiplier on --praxis-noise-opacity
  }}
>
  <App />
</PraxisProvider>`}
            </pre>
            <p>
              You can customize any trait interactively in the <strong>Themes &amp; Behavior Studio</strong> or override
              them per subtree in React.
            </p>
          </div>
        }
      />
    </div>
  ),
  'praxis/custom-platforms': (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DiffBlock
        isNewOnly
        title="Create Unlimited Custom OS & Device Platforms with definePraxisPlatform()"
        praxisContent={
          <div>
            <p>
              Teams targeting multiple desktop OSes (e.g., Windows 11, macOS, Linux KDE, SteamOS) can extend any base
              theme and define their own platform definitions:
            </p>
            <pre
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: 'var(--praxis-surface-inset)',
                overflowX: 'auto',
                fontSize: 12,
              }}
            >
              {`import { definePraxisPlatform, PraxisProvider } from '@praxis/core';

const macosStudio = definePraxisPlatform({
  id: 'macos-studio',
  label: 'macOS Studio',
  extends: 'desktop',
  behaviors: {
    buttonStyle: 'm3-pill',
    switchStyle: 'capsule',
    sliderStyle: 'fluent-circle',
    fineScrubModifier: 'Meta',
  },
  tokenOverrides: {
    accentPrimary: '#0a84ff',
    radiusControl: '8px',
  },
});

<PraxisProvider platform="macos-studio" customPlatforms={{ 'macos-studio': macosStudio }}>
  <App />
</PraxisProvider>`}
            </pre>
          </div>
        }
      />
    </div>
  ),
  'praxis/atomic-composition': (
    <DiffBlock
      isNewOnly
      title="Atomic Hierarchy (Atoms → Molecules → Organisms → Templates → Pages)"
      praxisContent={
        <div>
          <p>
            Every imported Astryx primitive and Praxis studio control is classified by its Atomic level inside{' '}
            <code>Components</code>. Switch cleanly between <strong>Atoms</strong>, <strong>Molecules</strong>,{' '}
            <strong>Organisms</strong>, <strong>Templates</strong>, and <strong>Pages</strong>, or open the inline{' '}
            <strong>Compose (Builder)</strong> tab to drag blocks, wire reactive channels (<code>color</code>,{' '}
            <code>opacity</code>, <code>angle</code>, <code>valueA</code>), and save reusable custom composites directly
            into the catalog.
          </p>
        </div>
      }
    />
  ),
  'praxis/tactile-details': (
    <DiffBlock
      isNewOnly
      title="Tactile Details: Dual-Axis Scrubbing, Double-Click Reset & Subtle Grain"
      praxisContent={
        <div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>
              <strong>ScrubNumberField</strong>: Main container scrubs left/right (`ew-resize`) with double-click reset
              and fixed-width single-click text edit; the measuring unit slot reveals up/down stepper arrows for 1-pt
              stepping and vertical scrubbing (without double-click reset).
            </li>
            <li>
              <strong>Subtle Grain</strong>: <code>.praxis-noise-subtle</code> adds low-contrast tactile grain (0.09 dark
              / 0.07 light) scaled by <code>noiseIntensity</code>.
            </li>
          </ul>
        </div>
      }
    />
  ),
};

/**
 * Progressive Praxis Diffs layered directly on top of cloned Astryx docs.
 * Original Astryx content remains struck-through & collapsible alongside the synced upstream markdown below.
 */
export const PRAXIS_DOC_DIFFS: Record<string, React.ReactNode> = {
  'cli/getting-started': (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DiffBlock
        title="Quick Start with AI (#quick-start-with-ai)"
        originalAstryx={
          <div>
            <p>
              Install <code>@astryxdesign/core</code>, <code>@stylexjs/stylex</code>,{' '}
              <code>@astryxdesign/theme-neutral</code>, and <code>@astryxdesign/cli</code>, then wrap your app in a
              static single-platform <code>&lt;Theme&gt;</code>.
            </p>
          </div>
        }
        praxisContent={
          <div id="quick-start-with-ai">
            <p>
              In <strong>Praxis</strong>, provision Astryx + StyleX + Praxis&rsquo;s composable behavioral themes (
              <code>desktop</code>, <code>mobile</code>, <code>web</code>, or your own custom OSes):
            </p>
            <pre
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                background: 'var(--praxis-surface-inset)',
                overflowX: 'auto',
                fontSize: 12,
              }}
            >
              {`pnpm add @praxis/core @praxis/themes @astryxdesign/core @stylexjs/stylex\n\nimport '@astryxdesign/core/reset.css';\nimport '@astryxdesign/core/astryx.css';\nimport '@astryxdesign/theme-neutral/theme.css';\nimport '@praxis/themes/textures.css';\n\n<PraxisProvider platform="web" colorMode="dark">\n  <App />\n</PraxisProvider>`}
            </pre>
          </div>
        }
      />
    </div>
  ),
  'cli/theme': (
    <DiffBlock
      title="Single Theme → Composable Multi-Platform Behavioral Themes"
      originalAstryx={
        <p>
          Create one visual theme via <code>defineTheme(&#123; extends: neutralTheme &#125;)</code> and wrap your tree in{' '}
          <code>&lt;Theme&gt;</code>.
        </p>
      }
      praxisContent={
        <p>
          Praxis ships 3 behavioral themes (<code>desktop</code> Windows Fluent 2, <code>mobile</code> M3 Expressive,{' '}
          <code>web</code> Toolcraft × shadcn/ui) plus <code>definePraxisPlatform()</code> so you can author unlimited
          custom OS themes with mix-and-matchable behavioral traits.
        </p>
      }
    />
  ),
  'cli/styling-overview': (
    <DiffBlock
      title="StyleX Pipeline + Layer Priority"
      originalAstryx={
        <p>Use plain CSS tokens or StyleX depending on app build setup.</p>
      }
      praxisContent={
        <p>
          All Praxis components are authored with <code>@stylexjs/stylex</code> (`useCSSLayers: false` alongside{' '}
          <code>@astryxdesign/core/reset.css</code> so atomic overrides always win cleanly).
        </p>
      }
    />
  ),
  'cli/cli': (
    <DiffBlock
      title="Astryx CLI + Praxis Catalog & Docs Sync Scripts"
      originalAstryx={
        <p>
          Run <code>pnpm exec astryx component --list</code> and <code>pnpm exec astryx docs &lt;topic&gt;</code>.
        </p>
      }
      praxisContent={
        <pre
          style={{
            padding: '10px 12px',
            borderRadius: 6,
            background: 'var(--praxis-surface-inset)',
            overflowX: 'auto',
            fontSize: 12,
            margin: 0,
          }}
        >
          {`pnpm sync-catalog   # Refresh all 174+ Astryx components into PRAXIS_COMPONENT_REGISTRY\npnpm sync-docs      # Mirror meta/astryx/docs + @astryxdesign/cli guides into Docs`}
        </pre>
      }
    />
  ),
  'architecture/interaction-modality': (
    <DiffBlock
      title="Upstream Interaction Modality → Praxis Open Behavior Traits"
      originalAstryx={
        <p>Astryx tracks coarse vs fine pointer modalities internally across components.</p>
      }
      praxisContent={
        <p>
          Praxis elevates modality into explicit composable props inside <code>PraxisBehaviorTraits</code>:{' '}
          <code>inputModality</code>, <code>fineScrubModifier</code>, <code>resetGesture</code>,{' '}
          <code>commandPresentation</code>, and <code>dialogPresentation</code> — inspectable and overrideable via{' '}
          <code>usePraxisBehavior()</code>.
        </p>
      }
    />
  ),
  'families/buttons': (
    <DiffBlock
      title="Button Family → Trait-Driven Fluent 2 / M3 Pill / Studio Monochrome"
      originalAstryx={
        <p>Buttons follow single-theme variant and size tokens.</p>
      }
      praxisContent={
        <p>
          <code>PraxisButton</code> adapts via <code>buttonStyle</code> (<code>fluent-flat</code>,{' '}
          <code>m3-pill</code>, or <code>monochrome-studio</code>) and automatically attaches{' '}
          <code>PraxisKbd</code> shortcuts or mobile touch hints based on <code>showKeyboardHints</code>.
        </p>
      }
    />
  ),
};
