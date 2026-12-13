import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import stylex from '@stylexjs/unplugin';
import { createPraxisVitePlugins, getPraxisViteResolve } from '../../packages/praxis-themes/vite.mjs';

export default defineConfig({
  plugins: [
    // StyleX MUST run before React/Fast Refresh so stylex.create() compiles cleanly
    ...createPraxisVitePlugins(stylex),
    react(),
  ],
  ...getPraxisViteResolve(),
});
