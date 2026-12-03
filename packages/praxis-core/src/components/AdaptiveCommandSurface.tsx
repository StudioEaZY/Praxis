import React, { useState } from 'react';
import * as stylex from '@stylexjs/stylex';
import { Bot, Code2, Play, Sparkles, Terminal, ChevronUp, ChevronDown } from 'lucide-react';
import { praxisVars } from '@praxis/themes/tokens.stylex';
import { usePraxisBehavior } from '../behavior/usePraxisBehavior.ts';
import { PraxisKbd } from './PraxisKbd.tsx';
import { mergeSx } from '../utils/mergeSx.ts';

const styles = stylex.create({
  shell: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: praxisVars.radiusPanel,
    backgroundColor: praxisVars.surfacePanel,
    backdropFilter: praxisVars.backdropFilter,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    overflow: 'hidden',
    boxShadow: praxisVars.panelShadow,
  },
  topStrip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    paddingInline: '12px',
    paddingBlock: '8px',
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceElevated,
  },
  stripTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '12px',
    fontWeight: 600,
    color: praxisVars.textPrimary,
  },
  modeTag: {
    fontSize: '10px',
    fontFamily: praxisVars.fontMono,
    paddingInline: '6px',
    paddingBlock: '2px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  desktopSplit: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 1fr',
    minHeight: '220px',
  },
  foldableSplit: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2px',
    backgroundColor: praxisVars.borderStrong,
    minHeight: '220px',
  },
  codePane: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: praxisVars.surfaceInset,
    borderRightWidth: '1px',
    borderRightStyle: 'solid',
    borderRightColor: praxisVars.borderSubtle,
  },
  codeArea: {
    flex: 1,
    width: '100%',
    minHeight: '148px',
    padding: '12px',
    borderWidth: 0,
    outline: 'none',
    resize: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontFamily: praxisVars.fontMono,
    fontSize: '11.5px',
    lineHeight: 1.55,
  },
  aiPane: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '12px',
    backgroundColor: praxisVars.surfacePanel,
  },
  mobileQuarterBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '12px',
    backgroundColor: praxisVars.surfacePanel,
  },
  chipsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '10px',
    paddingBlock: '6px',
    borderRadius: '9999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    fontSize: '11.5px',
    fontWeight: 500,
    cursor: 'pointer',
  },
  promptRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px',
    borderRadius: praxisVars.radiusControl,
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  promptInput: {
    flex: 1,
    minWidth: 0,
    borderWidth: 0,
    outline: 'none',
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    fontSize: '12.5px',
    paddingInline: '6px',
  },
  runBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '10px',
    paddingBlock: '5px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: 0,
    backgroundColor: praxisVars.buttonPrimaryBg,
    backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 100%)',
    color: praxisVars.buttonPrimaryText,
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  secondaryDisclosure: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingInline: '10px',
    paddingBlock: '7px',
    borderRadius: praxisVars.radiusControl,
    borderWidth: '1px',
    borderStyle: 'dashed',
    borderColor: praxisVars.borderStrong,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    cursor: 'pointer',
  },
  logLine: {
    fontSize: '11px',
    fontFamily: praxisVars.fontMono,
    color: praxisVars.textSecondary,
    paddingInline: '12px',
    paddingBlock: '6px',
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
  },
});

export interface CommandEffect {
  label: string;
  roughness?: number;
  subdiv?: number;
  accent?: string;
}

export interface AdaptiveCommandSurfaceProps {
  onApplyCommand?: (effect: CommandEffect) => void;
}

const DEFAULT_SCRIPT = `# Praxis Scene Script (Blender / C4D Node Bridge)
import praxis.scene as px

cube = px.active_object("Cube1")
cube.material.roughness = 0.35
cube.modifiers.add("BEVEL", segments=4)
px.timeline.set_range(0, 90)`;

const QUICK_INTENTS: Array<{ label: string; script: string; effect: CommandEffect }> = [
  {
    label: 'Bevel & Smooth',
    script: 'cube.modifiers.add("BEVEL", width=0.08, segments=6)',
    effect: { label: 'Applied 6-seg Bevel', subdiv: 2 },
  },
  {
    label: 'Chrome Shader',
    script: 'cube.material.roughness = 0.08; cube.material.metallic = 1.0',
    effect: { label: 'Set Chrome Roughness 8%', roughness: 8, accent: '#38bdf8' },
  },
  {
    label: 'Matte Clay',
    script: 'cube.material.roughness = 0.86; cube.material.color = "#E86848"',
    effect: { label: 'Set Matte Clay 86%', roughness: 86, accent: '#e86848' },
  },
];

/**
 * (NEW) AdaptiveCommandSurface:
 * Enacts Praxis's core behavioral philosophy:
 * - Desktop: Full docked Script Editor + AI Scripting Copilot + Ctrl+Enter shortcut
 * - Mobile: Abstracts the heavy Script Editor behind a secondary collapsed drawer and elevates
 *   a fast 1/4-screen AI Command Bar with one-tap intent chips
 * - Foldable: Splits visual AI command deck & live script pane across the hinge
 */
export function AdaptiveCommandSurface({ onApplyCommand }: AdaptiveCommandSurfaceProps) {
  const { commandPresentation } = usePraxisBehavior();
  const [script, setScript] = useState(DEFAULT_SCRIPT);
  const [prompt, setPrompt] = useState('');
  const [lastLog, setLastLog] = useState('Ready · Watching Cube1 (Mat.2)');
  const [showMobileScript, setShowMobileScript] = useState(false);

  const runPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const matched = QUICK_INTENTS.find((q) =>
      trimmed.toLowerCase().includes(q.label.split(' ')[0].toLowerCase()),
    );
    const snippet = matched
      ? matched.script
      : `# AI-generated from: "${trimmed}"\ncube.transform.auto_align(snap=True)`;
    setScript((prev) => `${prev}\n${snippet}`);
    setLastLog(`AI Executed: ${trimmed}`);
    onApplyCommand?.(matched ? matched.effect : { label: trimmed });
    setPrompt('');
  };

  const runScript = () => {
    setLastLog('Script evaluated · 0 errors (1.4ms)');
    onApplyCommand?.({ label: 'Evaluated script buffer' });
  };

  if (commandPresentation === 'ai-quarter-sheet') {
    return (
      <div {...mergeSx(stylex.props(styles.shell), 'praxis-noise-subtle')}>
        <div {...stylex.props(styles.topStrip)}>
          <span {...stylex.props(styles.stripTitle)}>
            <Bot size={14} />
            <span>AI Command Bar</span>
          </span>
          <span {...stylex.props(styles.modeTag)}>1/4-Screen Mobile Mode</span>
        </div>

        <div {...stylex.props(styles.mobileQuarterBar)}>
          <div {...stylex.props(styles.chipsRow)}>
            {QUICK_INTENTS.map((intent) => (
              <button
                key={intent.label}
                type="button"
                onClick={() => {
                  setScript((prev) => `${prev}\n${intent.script}`);
                  setLastLog(intent.effect.label);
                  onApplyCommand?.(intent.effect);
                }}
                {...stylex.props(styles.chip)}
              >
                <Sparkles size={12} />
                <span>{intent.label}</span>
              </button>
            ))}
          </div>

          <div {...stylex.props(styles.promptRow)}>
            <input
              type="text"
              value={prompt}
              placeholder="Tell AI what to script or adjust..."
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runPrompt(prompt);
              }}
              {...stylex.props(styles.promptInput)}
            />
            <button
              type="button"
              onClick={() => runPrompt(prompt || 'Optimize mesh bevel')}
              {...stylex.props(styles.runBtn)}
            >
              <Sparkles size={12} />
              <span>Apply</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowMobileScript((s) => !s)}
            {...stylex.props(styles.secondaryDisclosure)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Code2 size={13} />
              <span>Advanced Script Editor (Abstracted on Mobile)</span>
            </span>
            {showMobileScript ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {showMobileScript && (
            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--praxis-border-subtle)' }}>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                {...stylex.props(styles.codeArea)}
              />
            </div>
          )}
        </div>

        <div {...stylex.props(styles.logLine)}>{lastLog}</div>
      </div>
    );
  }

  return (
    <div {...stylex.props(styles.shell)}>
      <div {...stylex.props(styles.topStrip)}>
        <span {...stylex.props(styles.stripTitle)}>
          <Terminal size={14} />
          <span>
            {commandPresentation === 'split-foldable'
              ? 'Foldable Dual-Pane Script & AI Bridge'
              : 'Script Editor + AI Copilot'}
          </span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span {...stylex.props(styles.modeTag)}>
            {commandPresentation === 'split-foldable' ? 'Foldable Hinge Split' : 'Desktop Full Editor'}
          </span>
          <button type="button" onClick={runScript} {...stylex.props(styles.runBtn)}>
            <Play size={11} />
            <span>Run</span>
            <PraxisKbd keys="mod+enter" tone="onPrimary" />
          </button>
        </div>
      </div>

      <div
        {...stylex.props(
          commandPresentation === 'split-foldable' ? styles.foldableSplit : styles.desktopSplit,
        )}
      >
        <div {...stylex.props(styles.codePane)}>
          <textarea
            aria-label="Script Editor"
            value={script}
            onChange={(e) => setScript(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                runScript();
              }
            }}
            {...stylex.props(styles.codeArea)}
          />
        </div>

        <div {...stylex.props(styles.aiPane)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
              <Bot size={14} />
              <span>AI Scripting Copilot</span>
            </div>
            <div {...stylex.props(styles.chipsRow)}>
              {QUICK_INTENTS.map((intent) => (
                <button
                  key={intent.label}
                  type="button"
                  onClick={() => {
                    setScript((prev) => `${prev}\n${intent.script}`);
                    setLastLog(intent.effect.label);
                    onApplyCommand?.(intent.effect);
                  }}
                  {...stylex.props(styles.chip)}
                >
                  <Sparkles size={11} />
                  <span>{intent.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div {...stylex.props(styles.promptRow)}>
            <input
              type="text"
              value={prompt}
              placeholder="Ask AI to write scene script..."
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runPrompt(prompt);
              }}
              {...stylex.props(styles.promptInput)}
            />
            <button
              type="button"
              onClick={() => runPrompt(prompt || 'Add rim light')}
              {...stylex.props(styles.runBtn)}
            >
              <span>Insert</span>
            </button>
          </div>
        </div>
      </div>

      <div {...stylex.props(styles.logLine)}>{lastLog}</div>
    </div>
  );
}
