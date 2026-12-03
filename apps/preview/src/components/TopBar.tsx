import React from 'react';
import * as stylex from '@stylexjs/stylex';
import { Monitor, Smartphone, Globe, Sun, Moon, Columns2, Hand } from 'lucide-react';
import type { PraxisColorMode, PraxisPlatform, PraxisPosture } from '@praxis/themes';
import { praxisVars } from '@praxis/themes/tokens.stylex';

export type PreviewRoute = 'home' | 'docs' | 'components' | 'templates' | 'themes' | 'playground';

const styles = stylex.create({
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 60,
    backgroundColor: praxisVars.surfacePanel,
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: praxisVars.borderSubtle,
    backdropFilter: 'blur(12px)',
  },
  inner: {
    maxWidth: '1400px',
    marginInline: 'auto',
    paddingInline: '20px',
    minHeight: '56px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '14px',
    flexWrap: 'wrap',
    paddingBlock: '8px',
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textPrimary,
    padding: 0,
  },
  logoImg: {
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    objectFit: 'contain',
    backgroundColor: '#0b0b0e',
    padding: '2px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  brandText: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    lineHeight: 1.15,
  },
  brandName: {
    fontSize: '14.5px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },
  brandSub: {
    fontSize: '10px',
    color: praxisVars.textMuted,
    fontFamily: praxisVars.fontMono,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flexWrap: 'wrap',
  },
  navBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    paddingInline: '11px',
    paddingBlock: '6px',
    borderRadius: '8px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
  },
  navBtnActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    boxShadow: '0 1px 3px rgba(0,0,0,0.14)',
  },
  soonPill: {
    fontSize: '9.5px',
    fontFamily: praxisVars.fontMono,
    fontWeight: 600,
    paddingInline: '5px',
    paddingBlock: '1px',
    borderRadius: '9999px',
    backgroundColor: praxisVars.accentSoft,
    color: praxisVars.accentPrimary,
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  switcher: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '2px',
    padding: '3px',
    borderRadius: '8px',
    backgroundColor: praxisVars.surfaceInset,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
  },
  switchBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    paddingInline: '8px',
    paddingBlock: '4px',
    borderRadius: '6px',
    borderWidth: 0,
    backgroundColor: 'transparent',
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    fontWeight: 500,
    cursor: 'pointer',
  },
  switchBtnActive: {
    backgroundColor: praxisVars.surfaceElevated,
    color: praxisVars.textPrimary,
    boxShadow: '0 1px 2px rgba(0,0,0,0.16)',
  },
  toolBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    height: '30px',
    paddingInline: '9px',
    borderRadius: '8px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: praxisVars.borderSubtle,
    backgroundColor: praxisVars.surfaceInset,
    color: praxisVars.textSecondary,
    fontSize: '11.5px',
    cursor: 'pointer',
  },
  toolBtnActive: {
    borderColor: praxisVars.accentPrimary,
    color: praxisVars.accentPrimary,
    backgroundColor: praxisVars.accentSoft,
  },
});

const NAV_ITEMS: Array<{ id: PreviewRoute; label: string; badge?: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'docs', label: 'Docs' },
  { id: 'components', label: 'Components' },
  { id: 'templates', label: 'Templates' },
  { id: 'themes', label: 'Themes' },
  { id: 'playground', label: 'Playground', badge: 'Soon' },
];

export interface TopBarProps {
  route: PreviewRoute;
  onNavigate: (route: PreviewRoute) => void;
  platform: PraxisPlatform;
  onPlatformChange: (p: PraxisPlatform) => void;
  colorMode: PraxisColorMode;
  onColorModeChange: (m: PraxisColorMode) => void;
  posture: PraxisPosture;
  onPostureChange: (posture: PraxisPosture) => void;
  touchCapable: boolean;
  onTouchCapableChange: (touch: boolean) => void;
}

export function TopBar({
  route,
  onNavigate,
  platform,
  onPlatformChange,
  colorMode,
  onColorModeChange,
  posture,
  onPostureChange,
  touchCapable,
  onTouchCapableChange,
}: TopBarProps) {
  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(styles.inner)}>
        <button type="button" onClick={() => onNavigate('home')} {...stylex.props(styles.brand)}>
          <img src="/praxis-icon.png" alt="Praxis" width={30} height={30} {...stylex.props(styles.logoImg)} />
          <span {...stylex.props(styles.brandText)}>
            <span {...stylex.props(styles.brandName)}>Praxis</span>
            <span {...stylex.props(styles.brandSub)}>by Epic &amp; Zen Yonder (EaZY)</span>
          </span>
        </button>

        <nav aria-label="Primary" {...stylex.props(styles.nav)}>
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                {...stylex.props(styles.navBtn, active && styles.navBtnActive)}
              >
                <span>{item.label}</span>
                {item.badge && <span {...stylex.props(styles.soonPill)}>{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div {...stylex.props(styles.controls)}>
          <div role="group" aria-label="Target Platform" {...stylex.props(styles.switcher)}>
            {(
              [
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
                { id: 'web', label: 'Web', icon: Globe },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onPlatformChange(id)}
                {...stylex.props(styles.switchBtn, platform === id && styles.switchBtnActive)}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            title="Toggle Foldable Posture"
            onClick={() => onPostureChange(posture === 'foldable' ? 'flat' : 'foldable')}
            {...stylex.props(styles.toolBtn, posture === 'foldable' && styles.toolBtnActive)}
          >
            <Columns2 size={13} />
            <span>Foldable</span>
          </button>

          <button
            type="button"
            title="Simulate Multi-Touch Screen (even on Desktop)"
            onClick={() => onTouchCapableChange(!touchCapable)}
            {...stylex.props(styles.toolBtn, touchCapable && styles.toolBtnActive)}
          >
            <Hand size={13} />
            <span>Touch</span>
          </button>

          <button
            type="button"
            aria-label="Toggle Light/Dark Color Mode"
            onClick={() => onColorModeChange(colorMode === 'dark' ? 'light' : 'dark')}
            {...stylex.props(styles.toolBtn)}
          >
            {colorMode === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
            <span>{colorMode === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
