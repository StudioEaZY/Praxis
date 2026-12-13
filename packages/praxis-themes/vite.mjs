import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Resolves absolute paths to Praxis source packages relative to this module.
 * Works both inside the Praxis monorepo and from external sibling repos (e.g. Tauri desktop apps).
 */
export function getPraxisPaths() {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const rootDir = path.resolve(here, '../..');
  return {
    rootDir,
    tokensPath: path.resolve(rootDir, 'packages/praxis-themes/src/tokens.stylex.ts'),
    stylexThemesPath: path.resolve(rootDir, 'packages/praxis-themes/src/stylexThemes.ts'),
    texturesPath: path.resolve(rootDir, 'packages/praxis-themes/src/textures.css'),
    themesEntry: path.resolve(rootDir, 'packages/praxis-themes/src/index.ts'),
    coreEntry: path.resolve(rootDir, 'packages/praxis-core/src/index.ts'),
  };
}

/**
 * Returns StyleX unplugin options pre-wired with Praxis `rootDir` and token aliases.
 */
export function getPraxisStylexOptions(options = {}) {
  const paths = getPraxisPaths();
  const { useCSSLayers = false, extraAliases = {}, ...rest } = options;
  return {
    useCSSLayers,
    unstable_moduleResolution: {
      type: 'commonJS',
      rootDir: paths.rootDir,
    },
    aliases: {
      '@praxis/themes/tokens.stylex': [paths.tokensPath],
      '@praxis/themes/stylexThemes': [paths.stylexThemesPath],
      '@praxis/themes': [paths.themesEntry],
      '@praxis/core': [paths.coreEntry],
      ...extraAliases,
    },
    ...rest,
  };
}

/**
 * Creates the StyleX Vite plugin configured for Praxis.
 * Pass the consumer's `@stylexjs/unplugin` default export so plugin resolution stays single-instance.
 * Place the returned plugin(s) BEFORE `react()` in `vite.config.ts`.
 */
export function createPraxisVitePlugins(stylexUnplugin, options = {}) {
  return [stylexUnplugin.vite(getPraxisStylexOptions(options))];
}

/**
 * Returns Vite `resolve` and `optimizeDeps` config slices for consuming Praxis source packages.
 */
export function getPraxisViteResolve(extraAliases = []) {
  const paths = getPraxisPaths();
  return {
    resolve: {
      alias: [
        { find: '@praxis/themes/tokens.stylex', replacement: paths.tokensPath },
        { find: '@praxis/themes/stylexThemes', replacement: paths.stylexThemesPath },
        { find: '@praxis/themes/textures.css', replacement: paths.texturesPath },
        { find: '@praxis/themes', replacement: paths.themesEntry },
        { find: '@praxis/core', replacement: paths.coreEntry },
        ...extraAliases,
      ],
    },
    optimizeDeps: {
      exclude: ['@praxis/core', '@praxis/themes'],
    },
  };
}
