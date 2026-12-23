import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite-plus';
import { frameworkTestRuntime } from '../../scripts/framework-test-runtime.mts';

export default defineConfig({
  plugins: frameworkTestRuntime(),
  resolve: {
    alias: {
      superdoc: fileURLToPath(new URL('./test/superdoc.mock.ts', import.meta.url)),
    },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://release-v1-12-0-viteplus-dev.voidzero-docs.workers.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    environment: 'happy-dom',
  },
});
