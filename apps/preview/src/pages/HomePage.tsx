import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ArrowRight, Check, Copy, Globe, Layers, Monitor, Sliders, Smartphone, Sparkles } from 'lucide-react';
import {
  AdaptiveCommandSurface,
  ColorSwatchPicker,
  CurveEditor,
  InspectorPanel,
  PraxisButton,
  PraxisSlider,
  RotaryKnob,
  VectorPad,
  getComponentStats,
  usePraxisBehavior,
  type VectorValue,
} from '@praxis/core';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { DeviceFrame } from '../components/DeviceFrame.tsx';
import type { PreviewRoute } from '../components/TopBar.tsx';

const styles = stylex.create({
  page: {
    maxWidth: '1320px',
    marginInline: 'auto',
    padding: '36px 20px 72px',
    display: 'flex',
    flexDirection: 'column',
    gap: '36px',
  },
  heroHeader: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '16px',
    maxWidth: '820px',
    marginInline: 'auto',
  },
  logoPill: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '10px 18px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: '#09090c',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.32)',
  },
  eyebrow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    paddingInline: '10px',
    paddingBlock: '4px',
    borderRadius: praxisVars.radiusPill,
    fontSize: '11.5px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  h1: {
    margin: 0,
    fontSize: 'clamp(32px, 4.4vw, 52px)',
    lineHeight: 1.06,
    letterSpacing: '-0.03em',
    fontWeight: 700,
    color: praxisVars.textPrimary,
  },
  lead: {
    margin: 0,
    fontSize: '15.5px',
    lineHeight: 1.6,
    color: praxisVars.textSecondary,
    maxWidth: '62ch',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '10px',
    alignItems: 'center',
  },
  cliPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    height: praxisVars.controlHeight,
    paddingInline: '12px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfacePanel,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontFamily: praxisVars.fontMono,
    fontSize: '12px',
    color: praxisVars.textSecondary,
    cursor: 'pointer',
  },
  storyCallout: {
    padding: '14px 18px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    fontSize: '13px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
    textAlign: 'left',
  },
  sectionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '14px',
  },
  featureCard: {
    padding: '18px',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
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
    margin: 0,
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
    borderRadius: praxisVars.radiusPanel,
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
  const [swatch, setSwatch] = useState('#0C8CE9');
  const [statusMsg, setStatusMsg] = useState('Double-click controls to reset');
  const [copiedCli, setCopiedCli] = useState(false);

  const cliCmd = 'pnpm add @praxis/core @praxis/themes';

  return (
    <div {...stylex.props(styles.page)}>
      <header {...stylex.props(styles.heroHeader)}>
        <div {...stylex.props(styles.logoPill)}>
          <img src="/praxis-logo.png" alt="Praxis Design System" style={{ height: 40, width: 'auto', display: 'block' }} />
        </div>

        <span {...stylex.props(styles.eyebrow)}>
          <Sparkles size={13} />
          <span>Praxis v0.1 · Astryx + StyleX + Toolcraft Studio Craft</span>
        </span>

        <h1 {...stylex.props(styles.h1)}>
          Enacted behavioral UI across Desktop, Mobile &amp; Web.
        </h1>

        <p {...stylex.props(styles.lead)}>
          <strong>Praxis Design System</strong> by <em>Epic and Zen Yonder (EaZY)</em> pairs Meta Astryx&rsquo;s 174+
          accessible primitives with Toolcraft-grade studio controls and three platform-native behavioral languages:
          <strong> Fluent 2 × Liquid Glass</strong> on Desktop, <strong>Material Design 3 Expressive</strong> on
          Mobile, and <strong>Toolcraft × shadcn/ui</strong> on Web.
        </p>

        <div {...stylex.props(styles.ctaRow)}>
          <PraxisButton
            label="Get started"
            variant="primary"
            icon={<ArrowRight size={14} />}
            onClick={() => onNavigate('docs')}
          />
          <PraxisButton
            label={`Browse ${stats.total} components`}
            variant="secondary"
            icon={<Layers size={14} />}
            shortcut={['mod', 'k']}
            touchHint="Tap"
            onClick={() => onNavigate('components')}
          />
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(cliCmd);
              setCopiedCli(true);
              setTimeout(() => setCopiedCli(false), 1200);
            }}
            {...stylex.props(styles.cliPill)}
          >
            <span>{cliCmd}</span>
            {copiedCli ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>

        <div {...stylex.props(styles.storyCallout)}>
          <strong style={{ color: 'var(--praxis-text-primary)' }}>Why Praxis?</strong>{' '}
          <em>
            &ldquo;While an axiom is a theory or a truth, praxis is the actual enactment or physical realization of that
            truth.&rdquo;
          </em>{' '}
          Switch platforms in the header to watch full-screen pro tools like a Script Editor condense into a 1/4-screen
          Mobile AI Command Bar, slider handles morph per platform, and swatches summon a live Color Wheel.
        </div>
      </header>

      <DeviceFrame
        platform={platform}
        colorMode={colorMode}
        posture={posture}
        touchCapable={touchCapable}
        title={`Live Behavioral Stage · ${platform}`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <AdaptiveCommandSurface
            onApplyCommand={(effect) => {
              setStatusMsg(effect.label);
              if (typeof effect.roughness === 'number') setOpacity(effect.roughness);
              if (effect.accent) setSwatch(effect.accent);
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: platform === 'mobile' ? '1fr' : 'repeat(3, minmax(0, 1fr))',
              gap: 12,
            }}
          >
            <InspectorPanel
              title="Master Controls"
              subtitle={statusMsg}
              pattern="none"
              onReset={() => {
                setOpacity(75);
                setRange([25, 50]);
                setStatusMsg('Reset to defaults');
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <PraxisSlider label="Opacity" value={opacity} defaultValue={75} onChange={setOpacity} />
                <PraxisSlider
                  label="Input range"
                  variant="discrete"
                  ticks={11}
                  step={10}
                  value={range}
                  defaultValue={[25, 50]}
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

            <InspectorPanel title="Curves" pattern="none">
              <CurveEditor />
            </InspectorPanel>
          </div>
        </div>
      </DeviceFrame>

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
          <span {...stylex.props(styles.statLabel)}>(NEW) Studio &amp; Toolcraft Controls</span>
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
            <span>Desktop: Fluent 2 × Liquid Glass</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Translucent frosted glass panels with specular top rims, tight 4/6/10px radii, circular Fluent/macOS
            slider handles, <code>Shift</code>+drag 10× fine scrubbing, and multi-touch desktop screen support.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Smartphone size={16} />
            <span>Mobile: Material Design 3 Expressive</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Tonal surface containers, filled pill &amp; tonal buttons, 14px slider tracks with gapped vertical handles,
            bottom sheets, and a 1/4-screen AI Command Bar abstracting heavy script editors.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Globe size={16} />
            <span>Web: Toolcraft × shadcn/ui</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Crisp monochrome precision, Toolcraft 8×14px handles and dot-matrix stages that inherit Desktop precision on
            wide monitors and Mobile sheets on compact touch viewports.
          </p>
        </div>
        <div {...stylex.props(styles.featureCard)}>
          <div {...stylex.props(styles.featureTitle)}>
            <Sliders size={16} />
            <span>Color Wheel, Curves &amp; Gradients</span>
          </div>
          <p {...stylex.props(styles.featureBody)}>
            Summonable Color Wheel popover on swatches and gradient stops, Smooth vs Linear curves, inline-editable
            readouts, and double-click to reset across all continuous controls.
          </p>
        </div>
      </section>
    </div>
  );
}
