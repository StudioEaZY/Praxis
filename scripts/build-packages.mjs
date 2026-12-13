import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load Vite, React plugin, and StyleX unplugin from apps/preview's resolved workspace deps
const previewRequire = createRequire(path.join(rootDir, 'apps/preview/package.json'));
const { build } = previewRequire('vite');
const reactPlugin = previewRequire('@vitejs/plugin-react').default ?? previewRequire('@vitejs/plugin-react');
const stylex = previewRequire('@stylexjs/unplugin').default ?? previewRequire('@stylexjs/unplugin');
const { getPraxisStylexOptions, getPraxisViteResolve } = await import('../packages/praxis-themes/vite.mjs');

const EXTERNAL_RE = [
  /^react(\/.*)?$/,
  /^react-dom(\/.*)?$/,
  /^lucide-react(\/.*)?$/,
  /^@astryxdesign\/.*/,
  /^@stylexjs\/.*/,
];

function runTscEmitDts(rootFile, outDir) {
  const tscBin = path.join(rootDir, 'node_modules/typescript/bin/tsc');
  const tsconfigPath = path.join(rootDir, 'tsconfig.base.json');
  const tmpCfg = path.join(rootDir, `.tsconfig.dts.${path.basename(path.dirname(outDir))}.json`);
  fs.writeFileSync(
    tmpCfg,
    JSON.stringify({
      extends: './tsconfig.base.json',
      compilerOptions: {
        noEmit: false,
        declaration: true,
        emitDeclarationOnly: true,
        rewriteRelativeImportExtensions: true,
        outDir,
        rootDir: path.dirname(rootFile),
      },
      include: [path.dirname(rootFile)],
    }),
  );
  try {
    execFileSync(process.execPath, [tscBin, '-p', tmpCfg], { stdio: 'inherit', cwd: rootDir });
  } finally {
    if (fs.existsSync(tmpCfg)) fs.unlinkSync(tmpCfg);
  }
}

async function buildThemes() {
  const distDir = path.join(rootDir, 'packages/praxis-themes/dist');
  fs.rmSync(distDir, { recursive: true, force: true });

  await build({
    configFile: false,
    root: path.join(rootDir, 'packages/praxis-themes'),
    plugins: [stylex.vite(getPraxisStylexOptions()), reactPlugin()],
    ...getPraxisViteResolve(),
    build: {
      outDir: distDir,
      emptyOutDir: true,
      minify: false,
      lib: {
        entry: path.join(rootDir, 'packages/praxis-themes/src/index.ts'),
        formats: ['es'],
        fileName: () => 'index.mjs',
      },
      rollupOptions: {
        external: EXTERNAL_RE,
      },
    },
  });

  fs.copyFileSync(
    path.join(rootDir, 'packages/praxis-themes/src/textures.css'),
    path.join(distDir, 'textures.css'),
  );
  const themesCss = path.join(distDir, 'assets/stylex.css');
  if (fs.existsSync(themesCss)) {
    fs.copyFileSync(themesCss, path.join(distDir, 'praxis-themes.css'));
  }

  runTscEmitDts(path.join(rootDir, 'packages/praxis-themes/src/index.ts'), distDir);
}

async function buildCore() {
  const distDir = path.join(rootDir, 'packages/praxis-core/dist');
  fs.rmSync(distDir, { recursive: true, force: true });

  await build({
    configFile: false,
    root: path.join(rootDir, 'packages/praxis-core'),
    plugins: [stylex.vite(getPraxisStylexOptions()), reactPlugin()],
    ...getPraxisViteResolve(),
    build: {
      outDir: distDir,
      emptyOutDir: true,
      minify: false,
      lib: {
        entry: path.join(rootDir, 'packages/praxis-core/src/index.ts'),
        formats: ['es'],
        fileName: () => 'index.mjs',
        cssFileName: 'praxis-core',
      },
      rollupOptions: {
        external: [...EXTERNAL_RE, /^@praxis\/themes(\/.*)?$/],
      },
    },
  });

  const coreCss = path.join(distDir, 'assets/stylex.css');
  if (fs.existsSync(coreCss)) {
    fs.copyFileSync(coreCss, path.join(distDir, 'praxis-core.css'));
  }

  runTscEmitDts(path.join(rootDir, 'packages/praxis-core/src/index.ts'), distDir);
}

console.log('Building @praxis/themes dist...');
await buildThemes();
console.log('Building @praxis/core dist...');
await buildCore();
console.log('Done! Emitted dist/ bundles + StyleX CSS + .d.ts declarations.');
