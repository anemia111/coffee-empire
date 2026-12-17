import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { normalizeBasePath } from './src/deployment/base-path.ts';

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH ?? '/'),
  appType: 'mpa',
  build: {
    modulePreload: { polyfill: false },
    license: { fileName: 'THIRD-PARTY-LICENSES.md' },
  },
  plugins: [react()],
});
