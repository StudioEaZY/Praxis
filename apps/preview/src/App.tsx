import React, { useEffect, useState } from 'react';
import {
  PraxisProvider,
  type PraxisBehaviorTraits,
  type PraxisPlatformDefinition,
  type PraxisPlatformId,
} from '@praxis/core';
import type { PraxisColorMode, PraxisPosture } from '@praxis/themes';
import { TopBar, type PreviewRoute } from './components/TopBar.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { DocsPage } from './pages/DocsPage.tsx';
import { ComponentsPage } from './pages/ComponentsPage.tsx';
import { TemplatesPage } from './pages/TemplatesPage.tsx';
import { ThemesPage } from './pages/ThemesPage.tsx';
import { PlaygroundPage } from './pages/PlaygroundPage.tsx';

const CUSTOM_PLATFORMS_STORAGE_KEY = 'praxis-custom-platforms-v1';

function parseHashRoute(): PreviewRoute {
  const raw = window.location.hash.replace(/^#/, '').split('/')[0].split('#')[0];
  if (
    raw === 'home' ||
    raw === 'docs' ||
    raw === 'components' ||
    raw === 'templates' ||
    raw === 'themes' ||
    raw === 'playground'
  ) {
    return raw;
  }
  return 'home';
}

function loadCustomPlatforms(): Record<string, PraxisPlatformDefinition> {
  try {
    const raw = localStorage.getItem(CUSTOM_PLATFORMS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, PraxisPlatformDefinition>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function App() {
  const [route, setRoute] = useState<PreviewRoute>(() => parseHashRoute());
  const [platform, setPlatform] = useState<PraxisPlatformId>('web');
  const [colorMode, setColorMode] = useState<PraxisColorMode>('dark');
  const [posture, setPosture] = useState<PraxisPosture>('flat');
  const [touchCapable, setTouchCapable] = useState<boolean>(false);
  const [customPlatforms, setCustomPlatforms] = useState<Record<string, PraxisPlatformDefinition>>(
    () => loadCustomPlatforms(),
  );
  const [behaviorOverrides, setBehaviorOverrides] = useState<Partial<PraxisBehaviorTraits>>({});

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PLATFORMS_STORAGE_KEY, JSON.stringify(customPlatforms));
    } catch {
      // ignore storage quota errors
    }
  }, [customPlatforms]);

  const activeBasePlatform =
    customPlatforms[platform]?.extends ??
    (platform === 'desktop' || platform === 'mobile' || platform === 'web' ? platform : 'web');

  useEffect(() => {
    document.documentElement.setAttribute('data-praxis-platform', activeBasePlatform);
    document.documentElement.setAttribute('data-praxis-platform-id', platform);
    document.documentElement.setAttribute('data-praxis-mode', colorMode);
  }, [activeBasePlatform, platform, colorMode]);

  const handlePlatformChange = (p: PraxisPlatformId) => {
    setPlatform(p);
    const customDef = customPlatforms[p];
    const base = customDef ? customDef.extends : p;
    if (customDef?.behaviors.inputModality === 'touch' || base === 'mobile') {
      setTouchCapable(true);
    } else if (customDef?.behaviors.inputModality === 'pointer-keyboard' || base === 'desktop') {
      setTouchCapable(false);
    }
  };

  const handleSaveCustomPlatform = (def: PraxisPlatformDefinition, activate = true) => {
    setCustomPlatforms((prev) => ({ ...prev, [def.id]: def }));
    if (activate) {
      setPlatform(def.id);
      setTouchCapable(def.behaviors.inputModality === 'touch');
    }
  };

  const handleDeleteCustomPlatform = (id: string) => {
    setCustomPlatforms((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    if (platform === id) {
      setPlatform('web');
    }
  };

  const navigate = (next: PreviewRoute) => {
    setRoute(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PraxisProvider
      platform={platform}
      colorMode={colorMode}
      posture={posture}
      touchCapable={touchCapable}
      customPlatforms={customPlatforms}
      behaviorOverrides={behaviorOverrides}
      onPlatformChange={handlePlatformChange}
      onColorModeChange={setColorMode}
      onPostureChange={setPosture}
      onTouchCapableChange={setTouchCapable}
      style={{ minHeight: '100vh', background: 'var(--praxis-surface-canvas)' }}
    >
      <TopBar
        route={route}
        onNavigate={navigate}
        platform={platform}
        onPlatformChange={handlePlatformChange}
        customPlatforms={customPlatforms}
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        posture={posture}
        onPostureChange={setPosture}
        touchCapable={touchCapable}
        onTouchCapableChange={setTouchCapable}
      />

      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'docs' && <DocsPage />}
      {route === 'components' && <ComponentsPage onNavigate={navigate} />}
      {route === 'templates' && <TemplatesPage />}
      {route === 'themes' && (
        <ThemesPage
          customPlatforms={customPlatforms}
          onSaveCustomPlatform={handleSaveCustomPlatform}
          onDeleteCustomPlatform={handleDeleteCustomPlatform}
          onActivatePlatform={handlePlatformChange}
          behaviorOverrides={behaviorOverrides}
          onBehaviorOverridesChange={setBehaviorOverrides}
        />
      )}
      {route === 'playground' && <PlaygroundPage onNavigate={navigate} />}
    </PraxisProvider>
  );
}
export default App;
