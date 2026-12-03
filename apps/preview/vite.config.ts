import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import stylex from '@stylexjs/unplugin';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const tokensPath = path.resolve(rootDir, 'packages/praxis-themes/src/tokens.stylex.ts');
const stylexThemesPath = path.resolve(rootDir, 'packages/praxis-themes/src/stylexThemes.ts');
const texturesPath = path.resolve(rootDir, 'packages/praxis-themes/src/textures.css');
const themesEntry = path.resolve(rootDir, 'packages/praxis-themes/src/index.ts');
const coreEntry = path.resolve(rootDir, 'packages/praxis-core/src/index.ts');

export default defineConfig({
  plugins: [
    // StyleX MUST run before React/Fast Refresh so stylex.create() compiles cleanly
    stylex.vite({
      useCSSLayers: false,
      unstable_moduleResolution: {
        type: 'commonJS',
        rootDir,
      },
      aliases: {
        '@praxis/themes/tokens.stylex': [tokensPath],
        '@praxis/themes/stylexThemes': [stylexThemesPath],
        '@praxis/themes': [themesEntry],
        '@praxis/core': [coreEntry],
      },
    }),
    react(),
  ],
  resolve: {
    alias: [
      { find: '@praxis/themes/tokens.stylex', replacement: tokensPath },
      { find: '@praxis/themes/stylexThemes', replacement: stylexThemesPath },
      { find: '@praxis/themes/textures.css', replacement: texturesPath },
      { find: '@praxis/themes', replacement: themesEntry },
      { find: '@praxis/core', replacement: coreEntry },
    ],
  },
  optimizeDeps: {
    exclude: ['@praxis/core', '@praxis/themes'],
  },
});
