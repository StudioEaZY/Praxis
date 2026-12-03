import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { ArrowRight, Check, Copy, Layers, Monitor, Play, Share2 } from 'lucide-react';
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
    maxWidth: '1240px',
    marginInline: 'auto',
    padding: '28px 24px 80px',
    display: 'flex',
    flexDirection: 'column',
    gap: '44px',
  },
  heroSection: {
    position: 'relative',
    paddingBlock: '36px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
    overflow: 'hidden',
    borderRadius: praxisVars.radiusPanel,
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
    maxWidth: '680px',
  },
  eyebrow: {
    fontSize: '11px',
    fontWeight: 600,
    fontFamily: praxisVars.fontMono,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: praxisVars.textMuted,
  },
  h1: {
    margin: 0,
    fontSize: 'clamp(36px, 4.9vw, 56px)',
    lineHeight: 1.07,
    letterSpacing: '-0.035em',
    fontWeight: 700,
    color: praxisVars.textPrimary,
  },
  lead: {
    margin: 0,
    fontSize: '16px',
    lineHeight: 1.6,
    color: praxisVars.textSecondary,
    maxWidth: '48ch',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '10px',
    marginTop: '4px',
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
    transitionProperty: 'border-color, color',
    transitionDuration: '120ms',
    ':hover': {
      borderColor: praxisVars.borderStrong,
      color: praxisVars.textPrimary,
    },
  },
  orbitalGraphic: {
    position: 'absolute',
    right: '-20px',
    top: '-10px',
    width: '480px',
    height: '440px',
    pointerEvents: 'none',
    zIndex: 1,
    opacity: 0.92,
  },
  principlesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '28px',
    paddingTop: '8px',
  },
  principleCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-start',
  },
  principleIcon: {
    color: praxisVars.textSecondary,
    marginBottom: '4px',
  },
  principleTitle: {
    fontSize: '16px',
    fontWeight: 600,
    letterSpacing: '-0.015em',
    color: praxisVars.textPrimary,
  },
  principleBody: {
    margin: 0,
    fontSize: '13.5px',
    lineHeight: 1.55,
    color: praxisVars.textSecondary,
  },
  hairlineDivider: {
    width: '100%',
    height: '1px',
    backgroundColor: praxisVars.borderSubtle,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    paddingLeft: '20px',
    borderLeftWidth: '1px',
    borderLeftStyle: 'solid',
    borderLeftColor: praxisVars.borderSubtle,
  },
  statItemFirst: {
    paddingLeft: 0,
    borderLeftWidth: 0,
  },
  statNum: {
    fontSize: '40px',
    fontWeight: 700,
    letterSpacing: '-0.03em',
    lineHeight: 1,
    color: praxisVars.textPrimary,
  },
  statLabel: {
    fontSize: '13px',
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
  const isLight = colorMode === 'light';

  return (
    <div {...stylex.props(styles.page)}>
      {/* Editorial Left-Aligned Hero + Celestial Orbital Grain Sphere Accent */}
      <section {...stylex.props(styles.heroSection)}>
        <svg
          aria-hidden="true"
          viewBox="0 0 480 440"
          fill="none"
          {...stylex.props(styles.orbitalGraphic)}
        >
          <defs>
            <clipPath id="praxis-sphere-clip">
              <circle cx="388" cy="316" r="192" />
            </clipPath>
            <radialGradient id="praxis-celestial-sphere" cx="32%" cy="32%" r="72%">
              <stop offset="0%" stopColor={isLight ? '#cbd5e1' : '#8fa093'} stopOpacity={isLight ? '0.62' : '0.48'} />
              <stop offset="48%" stopColor={isLight ? '#94a3b8' : '#3a423c'} stopOpacity={isLight ? '0.45' : '0.42'} />
              <stop offset="100%" stopColor={isLight ? '#e2e8f0' : '#090a0c'} stopOpacity="0.1" />
            </radialGradient>
            <filter id="praxis-hero-grain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.33 0.33 0.33 0 0"
              />
            </filter>
          </defs>

          {/* Outer precision orbital rings & construction lines */}
          <circle
            cx="370"
            cy="280"
            r="245"
            stroke={isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.16)'}
            strokeWidth="1"
          />
          <line
            x1="80"
            y1="96"
            x2="475"
            y2="96"
            stroke={isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.1)'}
            strokeWidth="1"
          />
          <line
            x1="80"
            y1="305"
            x2="475"
            y2="305"
            stroke={isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.14)'}
            strokeWidth="1"
          />
          <line
            x1="278"
            y1="14"
            x2="278"
            y2="420"
            stroke={isLight ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.1)'}
            strokeWidth="1"
          />

          {/* Crosshair ticks */}
          <path
            d="M174 86 V106 M164 96 H184 M332 295 V315 M322 305 H342"
            stroke={isLight ? 'rgba(15,23,42,0.28)' : 'rgba(255,255,255,0.34)'}
            strokeWidth="1"
          />

          {/* Illuminated celestial sphere with specular rim & grain */}
          <circle cx="388" cy="316" r="192" fill="url(#praxis-celestial-sphere)" />
          <g clipPath="url(#praxis-sphere-clip)">
            <rect
              x="196"
              y="124"
              width="384"
              height="384"
              filter="url(#praxis-hero-grain)"
              opacity={isLight ? '0.09' : '0.16'}
            />
          </g>
          <circle
            cx="388"
            cy="316"
            r="192"
            stroke={isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.32)'}
            strokeWidth="1"
          />
        </svg>

        <div {...stylex.props(styles.heroContent)}>
          <span {...stylex.props(styles.eyebrow)}>UI SYSTEM</span>

          <h1 {...stylex.props(styles.h1)}>
            A Behavioral UI System
            <br />
            for Desktop, Mobile and Web.
          </h1>

          <p {...stylex.props(styles.lead)}>
            Meta Astryx primitives, studio controls and three platform-native behavioral languages in one cohesive
            system.
          </p>

          <div {...stylex.props(styles.ctaRow)}>
            <PraxisButton
              label="Get started"
              variant="primary"
              icon={<ArrowRight size={14} />}
              onClick={() => onNavigate('docs')}
            />
            <PraxisButton
              label="Open Playground"
              variant="secondary"
              icon={<Play size={13} />}
              onClick={() => onNavigate('playground')}
            />
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(cliCmd);
                setCopiedCli(true);
                setTimeout(() => setCopiedCli(false), 1200);
              }}
              {...stylex.props(styles.cliPill)}
              title="Copy install command"
            >
              <span>{cliCmd}</span>
              {copiedCli ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        </div>
      </section>

      {/* Preserved Real Live Behavioral Stage (Desktop / Mobile / Web / Foldable live sandbox) */}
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

            <InspectorPanel title="Curves">
              <CurveEditor />
            </InspectorPanel>
          </div>
        </div>
      </DeviceFrame>

      {/* Clean 3-column Principles Strip */}
      <section {...stylex.props(styles.principlesGrid)}>
        <div {...stylex.props(styles.principleCol)}>
          <Layers size={18} {...stylex.props(styles.principleIcon)} />
          <div {...stylex.props(styles.principleTitle)}>Behavioral by Design</div>
          <p {...stylex.props(styles.principleBody)}>
            Real enacted interaction logic across inputs, dialogs, and shortcuts — not just static styles.
          </p>
        </div>

        <div {...stylex.props(styles.principleCol)}>
          <Monitor size={18} {...stylex.props(styles.principleIcon)} />
          <div {...stylex.props(styles.principleTitle)}>Studio Grade</div>
          <p {...stylex.props(styles.principleBody)}>
            Toolcraft-level studio controls, curves, gradients, and atomic scrubbers in one cohesive system.
          </p>
        </div>

        <div {...stylex.props(styles.principleCol)}>
          <Share2 size={18} {...stylex.props(styles.principleIcon)} />
          <div {...stylex.props(styles.principleTitle)}>Cross Platform</div>
          <p {...stylex.props(styles.principleBody)}>
            Fluent 2 × Liquid Glass on Desktop, M3 Expressive on Mobile, and responsive inheritance on Web.
          </p>
        </div>
      </section>

      <div {...stylex.props(styles.hairlineDivider)} />

      {/* Clean 3-column Architectural Stats Strip */}
      <section {...stylex.props(styles.statsGrid)}>
        <div {...stylex.props(styles.statItem, styles.statItemFirst)}>
          <span {...stylex.props(styles.statNum)}>{stats.total}</span>
          <span {...stylex.props(styles.statLabel)}>Components</span>
        </div>

        <div {...stylex.props(styles.statItem)}>
          <span {...stylex.props(styles.statNum)}>3</span>
          <span {...stylex.props(styles.statLabel)}>Behavioral Languages</span>
        </div>

        <div {...stylex.props(styles.statItem)}>
          <span {...stylex.props(styles.statNum)}>{stats.astryxTotal}+</span>
          <span {...stylex.props(styles.statLabel)}>Astryx Primitives</span>
        </div>
      </section>
    </div>
  );
}
