import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ArrowRight, Layers, Sparkles, Sliders, Cpu, Smartphone, Monitor, Globe } from 'lucide-react';
import {
  AdaptiveCommandSurface,
  ColorSwatchPicker,
  InspectorPanel,
  PraxisButton,
  PraxisSlider,
  RotaryKnob,
  VectorPad,
  getComponentStats,
  mergeSx,
  usePraxisBehavior,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { DeviceFrame } from '../components/DeviceFrame.tsx';
import type { PreviewRoute } from '../components/TopBar.tsx';

const styles = stylex.create({
  page: {
    maxWidth: '1400px',
    marginInline: 'auto',
    padding: '28px 20px 64px',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  heroGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '24px',
    alignItems: 'start',
  },
  heroCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    paddingTop: '8px',
  },
  eyebrow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    alignSelf: 'flex-start',
    paddingInline: '10px',
    paddingBlock: '4px',
    borderRadius: '9999px',
    fontSize: '11.5px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  h1: {
    margin: 0,
    fontSize: 'clamp(30px, 4.2vw, 48px)',
    lineHeight: 1.08,
    letterSpacing: '-0.03em',
    fontWeight: 700,
    color: praxisVars.textPrimary,
  },
  lead: {
    margin: 0,
    fontSize: '15.5px',
    lineHeight: 1.6,
    color: praxisVars.textSecondary,
    maxWidth: '58ch',
  },
  storyBox: {
    padding: '14px 16px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '13px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    alignItems: 'center',
  },
  sectionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '16px',
  },
  featureCard: {
    padding: '18px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  featureTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  featureBody: {
    fontSize: '13px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
  },
  statsStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
  },
  statTile: {
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  statNumber: {
    fontSize: '26px',
    fontWeight: 700,
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textPrimary,
  },
  statLabel: {
    fontSize: '12px',
    color: praxisVars.textSecondary,
  },
});

export interface HomePageProps {
  onNavigate: (route: PreviewRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { platform, colorMode, posture, touchCapable, resetGestureLabel } = usePraxisBehavior();
  const stats = getComponentStats();

  const [opacity, setOpacity] = useState(75);
  const [range, setRange] = useState<[number, number]>([25, 50]);
  const [knob, setKnob] = useState(64);
  const [vec, setVec] = useState<VectorValue>({ x: 0.25, y: -0.15 });
  const [swatch, setSwatch] = useState('#0076FF');
  const [statusMsg, setStatusMsg] = useState('Try double-clicking any slider, knob, or vector pad to reset.');

  return (
    <div {...stylex.props(styles.page)}>
      <section {...stylex.props(styles.heroGrid)}>
        <div {...stylex.props(styles.heroCopy)}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              padding: '10px 16px',
              borderRadius: 14,
              background: '#09090c',
              border: '1px solid var(--praxis-border-strong)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            }}
          >
            <img src="/praxis-logo.png" alt="Praxis Design System" style={{ height: 42, width: 'auto', display: 'block' }} />
          </div>

          <span {...stylex.props(styles.eyebrow)}>
            <Sparkles size={13} />
            <span>Praxis v0.1 · Astryx + StyleX + Toolcraft Studio Controls</span>
          </span>

          <h1 {...stylex.props(styles.h1)}>
            Not just visual tokens. Enacted behavioral logic.
          </h1>

          <p {...stylex.props(styles.lead)}>
            <strong>Praxis Design System</strong> by <em>Epic and Zen Yonder (EaZY)</em> forks and extends
            Astryx&rsquo;s 174+ component foundation into three deeply adaptive platform themes —{' '}
            <strong>Desktop</strong>, <strong>Mobile</strong>, and <strong>Web</strong> — authored in{' '}
            <code>@stylexjs/stylex</code>.
          </p>

          <div {...mergeSx(stylex.props(styles.storyBox), 'praxis-noise-subtle')}>
            <strong style={{ color: 'var(--praxis-text-primary)' }}>Why Praxis?</strong>{' '}
            <em>
              &ldquo;While an axiom is a theory or a truth, praxis is the actual enactment or physical realization of
              that truth.&rdquo;
            </em>{' '}
            Switch between Desktop, Mobile, Web, and Foldable in the top bar and watch full-screen pro tools like a
            Blender Script Editor abstract gracefully into a 1/4-screen Mobile AI Command Bar.
          </div>

          <div {...stylex.props(styles.ctaRow)}>
            <PraxisButton
              label={`Explore ${stats.total} Components`}
              variant="primary"
              icon={<Layers size={14} />}
              shortcut={['mod', 'k']}
              touchHint="Tap to browse"
              onClick={() => onNavigate('components')}
            />
            <PraxisButton
              label="Read Docs (Astryx Clone + Diffs)"
              variant="secondary"
              icon={<ArrowRight size={14} />}
              onClick={() => onNavigate('docs')}
            />
            <PraxisButton
              label="Live Studio Templates"
              variant="ghost"
              onClick={() => onNavigate('templates')}
            />
          </div>
        </div>

        <DeviceFrame
          platform={platform}
          colorMode={colorMode}
          posture={posture}
          touchCapable={touchCapable}
          title={`Live Behavior Morph (${platform})`}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <AdaptiveCommandSurface
              onApplyCommand={(effect) => {
                setStatusMsg(`Scene updated: ${effect.label}`);
                if (typeof effect.roughness === 'number') setOpacity(effect.roughness);
                if (effect.accent) setSwatch(effect.accent);
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: platform === 'mobile' ? '1fr' : '1.15fr 0.85fr',
                gap: 12,
              }}
            >
              <InspectorPanel
                title="Tactile Controls"
                subtitle={statusMsg.slice(0, 28)}
                pattern={platform === 'mobile' ? 'noise' : 'dots'}
                onReset={() => {
                  setOpacity(75);
                  setRange([25, 50]);
                  setKnob(64);
                  setVec({ x: 0, y: 0 });
                  setStatusMsg('Panel reset to defaults');
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <PraxisSlider label="Opacity" value={opacity} defaultValue={75} onChange={setOpacity} />
                  <PraxisSlider
                    label="Input range"
                    value={range}
                    defaultValue={[25, 50]}
                    ticks={9}
                    onChange={setRange}
                  />
                  <ColorSwatchPicker value={swatch} onChange={setSwatch} />
                  <div style={{ fontSize: 11, color: 'var(--praxis-text-muted)', fontFamily: 'var(--praxis-font-mono)' }}>
                    {resetGestureLabel}
                  </div>
                </div>
              </InspectorPanel>

              <InspectorPanel
                title="Knob & Vector"
                pattern="dots"
                onReset={() => {
                  setKnob(64);
                  setVec({ x: 0, y: 0 });
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <RotaryKnob label="Grain" value={knob} defaultValue={64} onChange={setKnob} />
                  <div style={{ width: '100%' }}>
                    <VectorPad value={vec} onChange={setVec} />
                  </div>
                </div>
              </InspectorPanel>
            </div>
          </div>
        </DeviceFrame>
      </section>

      <section {...stylex.props(styles.statsStrip)}>
        <div {...stylex.props(styles.statTile)}>
          <span {...stylex.props(styles.statNumber)}>{stats.total}</span>
          <span {...stylex.props(styles.statLabel)}>Total cataloged components</span>
        </div>
        <div {...stylex.props(styles.statTile)}>
          <span {...stylex.props(styles.statNumber)} style={{ color: '#22c55e' }}>
            {stats.ready}
          </span>
          <span {...stylex.props(styles.statLabel)}>Praxis Ready (Behavioral Overrides)</span>
        </div>
        <div {...stylex.props(styles.statTile)}>
          <span {...stylex.props(styles.statNumber)} style={{ color: 'var(--praxis-accent-primary)' }}>
            {stats.newCount}
          </span>
          <span {...stylex.props(styles.statLabel)}>(NEW) Praxis Studio Primitives</span>
        </div>
        <div {...stylex.props(styles.statTile)}>
          <span {...stylex.props(styles.statNumber)}>{stats.base}</span>
          <span {...stylex.props(styles.statLabel)}>Astryx Base Imported (Progressive Queue)</span>
        </div>
      </section>

      <section {...stylex.props(styles.sectionGrid)}>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Monitor size={16} />
            <span>Desktop: Precision Chrome</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Inspired by Cinema 4D &amp; Blender on macOS. 26px control heights, monospace numeric readouts,{' '}
            <code>Shift</code>+drag 10× fine scrubbing, keyboard shortcut caps, and multi-touch screen support.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Smartphone size={16} />
            <span>Mobile: Material You × iOS Craft</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Frosted ceramic grain, micro-dot matrices, 44px+ multi-touch targets, wavy sinusoidal sliders, bottom sheets,
            and AI-first 1/4-screen command bars that abstract heavy desktop editors.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Globe size={16} />
            <span>Web: Adaptive Inheritance</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Matte obsidian &amp; crisp paper surfaces that dynamically inherit Desktop precision on wide fine-pointer
            monitors and Mobile ergonomics on compact or foldable touch screens.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Sliders size={16} />
            <span>Tactile Micro-Interactions</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Double-click / double-tap / <code>Alt+Click</code> resets continuous controls cleanly, paired with SVG
            fractalNoise surfaces, brushed metallic knobs, and zero-runtime StyleX compilation.
          </p>
        </div>
      </section>
    </div>
  );
}
