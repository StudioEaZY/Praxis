import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { PLATFORM_PROFILES, type PraxisPlatform } from '@praxis/themes';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import {
  PraxisButton,
  PraxisProvider,
  PraxisSlider,
  PraxisSwitch,
  RotaryKnob,
  mergeSx,
  usePraxisBehavior,
} from '@praxis/core';

const styles = stylex.create({
  page: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '24px 20px 64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  header: {
    padding: '20px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  compareGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '16px',
  },
  themeCard: {
    borderRadius: praxisVars.radiusPanel,
    padding: '16px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    boxShadow: praxisVars.panelShadow,
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  textureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
  },
  textureTile: {
    height: '116px',
    borderRadius: praxisVars.radiusPanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceStage,
    padding: '12px',
    display: 'flex',
    alignItems: 'flex-end',
    fontSize: '12px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
  },
  matrixTable: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '12.5px',
  },
});

export function ThemesPage() {
  const { colorMode } = usePraxisBehavior();
  const [val, setVal] = useState(60);
  const [steps, setSteps] = useState(60);
  const [knob, setKnob] = useState(50);
  const [enabled, setEnabled] = useState(true);

  const platforms: PraxisPlatform[] = ['desktop', 'mobile', 'web'];

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.header)}>
        <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700 }}>
          Three Platform Themes (Desktop · Mobile · Web)
        </h1>
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--praxis-text-secondary)', lineHeight: 1.55 }}>
          Desktop pairs <strong>Windows Fluent 2 × Apple Liquid Glass (WWDC25)</strong>, Mobile embodies{' '}
          <strong>Material Design 3 Expressive</strong>, and Web unifies <strong>Toolcraft × shadcn/ui</strong>.
        </p>
      </div>

      <div {...stylex.props(styles.compareGrid)}>
        {platforms.map((p) => {
          const meta = PLATFORM_PROFILES[p];
          return (
            <PraxisProvider key={p} platform={p} colorMode={colorMode}>
              <div {...mergeSx(stylex.props(styles.themeCard), p === 'mobile' ? 'praxis-noise-subtle' : undefined)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{meta.label} Theme</div>
                    <div style={{ fontSize: 11.5, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
                      {meta.designLanguage}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontFamily: 'var(--praxis-font-mono)',
                      padding: '3px 8px',
                      borderRadius: 9999,
                      background: 'var(--praxis-accent-soft)',
                      color: 'var(--praxis-accent-primary)',
                    }}
                  >
                    {meta.controlHeightPx}px
                  </span>
                </div>

                <PraxisSlider label="Contrast" value={val} defaultValue={60} onChange={setVal} />
                <PraxisSlider label="Steps" variant="discrete" ticks={6} step={20} value={steps} defaultValue={60} onChange={setSteps} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <PraxisSwitch label="Tactile Mode" checked={enabled} onChange={setEnabled} />
                  <RotaryKnob label="Grain" value={knob} defaultValue={50} size={48} onChange={setKnob} />
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <PraxisButton label="Primary Action" variant="primary" shortcut={['mod', 's']} touchHint="Tap" />
                  <PraxisButton label="Secondary" variant="secondary" />
                </div>

                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: 'var(--praxis-text-secondary)', lineHeight: 1.55 }}>
                  {meta.inputHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </PraxisProvider>
          );
        })}
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>Built-in Tactile Texture Layers (CSS + SVG)</h2>
        <div {...stylex.props(styles.textureGrid)}>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-noise-subtle')}>
            .praxis-noise-subtle (fractalNoise)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-noise-metallic')}>
            .praxis-noise-metallic (Dial surface)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-dot-matrix')}>
            .praxis-dot-matrix (Vector &amp; Orb pads)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-grid-pattern')}>
            .praxis-grid-pattern (3D Viewport)
          </div>
          <div {...mergeSx(stylex.props(styles.textureTile), 'praxis-checkerboard')}>
            .praxis-checkerboard (Material preview)
          </div>
        </div>
      </section>

      <section
        style={{
          padding: 18,
          borderRadius: 12,
          background: 'var(--praxis-surface-panel)',
          border: '1px solid var(--praxis-border-subtle)',
          overflowX: 'auto',
        }}
      >
        <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 700 }}>Cross-Platform Behavioral Matrix</h2>
        <table {...stylex.props(styles.matrixTable)}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--praxis-border-subtle)' }}>
              <th style={{ padding: '8px 10px' }}>Capability</th>
              <th style={{ padding: '8px 10px' }}>Desktop</th>
              <th style={{ padding: '8px 10px' }}>Mobile</th>
              <th style={{ padding: '8px 10px' }}>Web (Inherited)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Script Editor', 'Docked full editor + AI copilot', 'Abstracted drawer + 1/4 AI bar', 'Desktop on wide; AI bar on compact'],
              ['Fine Scrubbing', 'Shift + Drag (0.1× precision)', 'Multi-touch pointer capture', 'Both Shift & touch supported'],
              ['Reset Gesture', 'Double-click or Alt+Click', 'Double-tap (<300ms)', 'Double-click / Double-tap / Alt+Click'],
              ['Overlays', 'Centered Dialog modal', 'BottomSheet with drag handle', 'Modal on wide; BottomSheet on narrow'],
              ['Foldable Posture', 'Multi-pane studio split', 'Dual-pane hinge split', 'Adapts to viewport hinge'],
            ].map((row) => (
              <tr key={row[0]} style={{ borderBottom: '1px solid var(--praxis-border-subtle)' }}>
                <td style={{ padding: '8px 10px', fontWeight: 600 }}>{row[0]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[1]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[2]}</td>
                <td style={{ padding: '8px 10px', color: 'var(--praxis-text-secondary)' }}>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
