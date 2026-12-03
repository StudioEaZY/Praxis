import React, { useEffect, useState } from 'react';
import { PraxisProvider } from '@praxis/core';
import type { PraxisColorMode, PraxisPlatform, PraxisPosture } from '@praxis/themes';
import { TopBar, type PreviewRoute } from './components/TopBar.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { DocsPage } from './pages/DocsPage.tsx';
import { ComponentsPage } from './pages/ComponentsPage.tsx';
import { TemplatesPage } from './pages/TemplatesPage.tsx';
import { ThemesPage } from './pages/ThemesPage.tsx';
import { PlaygroundPage } from './pages/PlaygroundPage.tsx';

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

export function App() {
  const [route, setRoute] = useState<PreviewRoute>(() => parseHashRoute());
  const [platform, setPlatform] = useState<PraxisPlatform>('web');
  const [colorMode, setColorMode] = useState<PraxisColorMode>('dark');
  const [posture, setPosture] = useState<PraxisPosture>('flat');
  const [touchCapable, setTouchCapable] = useState<boolean>(false);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-praxis-platform', platform);
    document.documentElement.setAttribute('data-praxis-mode', colorMode);
  }, [platform, colorMode]);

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
      onPlatformChange={(p) => {
        setPlatform(p);
        if (p === 'mobile') setTouchCapable(true);
        if (p === 'desktop') setTouchCapable(false);
      }}
      onColorModeChange={setColorMode}
      onPostureChange={setPosture}
      onTouchCapableChange={setTouchCapable}
      style={{ minHeight: '100vh', background: 'var(--praxis-surface-canvas)' }}
    >
      <TopBar
        route={route}
        onNavigate={navigate}
        platform={platform}
        onPlatformChange={(p) => {
          setPlatform(p);
          if (p === 'mobile') setTouchCapable(true);
          if (p === 'desktop') setTouchCapable(false);
        }}
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        posture={posture}
        onPostureChange={setPosture}
        touchCapable={touchCapable}
        onTouchCapableChange={setTouchCapable}
      />

      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'docs' && <DocsPage />}
      {route === 'components' && <ComponentsPage />}
      {route === 'templates' && <TemplatesPage />}
      {route === 'themes' && <ThemesPage />}
      {route === 'playground' && <PlaygroundPage onNavigate={navigate} />}
    </PraxisProvider>
  );
}
export default App;
