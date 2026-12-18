import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite-plus';

const testPool = process.env.VITEST_POOL ?? 'threads';
const maxWorkers = process.env.VITEST_MAX_WORKERS ?? '75%';

export const publicTestProjectDirectories = [
  './packages/superdoc',
  './packages/layout-engine/layout-bridge',
  './packages/layout-engine/layout-resolved',
  './packages/layout-engine/measuring/dom',
  './packages/layout-engine/tests',
  './apps/vscode-ext',
];

export function publicSuperdocTestProject() {
  return {
    extends: fileURLToPath(new URL('./packages/superdoc/vite.config.ts', import.meta.url)),
    root: fileURLToPath(new URL('./packages/superdoc', import.meta.url)),
    resolve: {
      alias: [
        {
          find: /^vite-plus\/test$/,
          replacement: fileURLToPath(import.meta.resolve('vite-plus/test')),
        },
      ],
    },
  };
}

export default defineConfig({
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://release-v1-11-1-viteplus-dev.voidzero-docs.workers.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    pool: testPool,
    maxWorkers,
    projects: publicTestProjectDirectories.map((project) =>
      project === './packages/superdoc' ? publicSuperdocTestProject() : project,
    ),
    coverage: {
      exclude: [
        '**/index.js',
        '**/postcss.config.cjs',
        '**/postcss.config.mjs',
        '**/main.js',
        '**/main.ts',
        '**/types.js',
        '**/migration_after_0_4_14.js',
      ],
    },
  },
});
