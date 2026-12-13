export interface PraxisPaths {
  rootDir: string;
  tokensPath: string;
  stylexThemesPath: string;
  texturesPath: string;
  themesEntry: string;
  coreEntry: string;
}

export interface PraxisStylexOptions {
  useCSSLayers?: boolean;
  extraAliases?: Record<string, string[]>;
  [key: string]: unknown;
}

export function getPraxisPaths(): PraxisPaths;

export function getPraxisStylexOptions(options?: PraxisStylexOptions): Record<string, unknown>;

export function createPraxisVitePlugins<
  TPlugin = unknown,
  TUnplugin extends { vite: (opts: Record<string, unknown>) => TPlugin } = {
    vite: (opts: Record<string, unknown>) => TPlugin;
  },
>(stylexUnplugin: TUnplugin, options?: PraxisStylexOptions): TPlugin[];

export function getPraxisViteResolve(
  extraAliases?: Array<{ find: string | RegExp; replacement: string }>,
): {
  resolve: {
    alias: Array<{ find: string | RegExp; replacement: string }>;
  };
  optimizeDeps: {
    exclude: string[];
  };
};
