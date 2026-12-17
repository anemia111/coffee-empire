import { defineConfig, devices } from '@playwright/test';
import { normalizeBasePath } from './src/deployment/base-path.ts';

const basePath = normalizeBasePath(process.env.VITE_BASE_PATH ?? '/');
const baseURL = `http://127.0.0.1:4173${basePath}`;

export default defineConfig({
  testDir: './tests/e2e',
  reporter: 'list',
  use: { baseURL },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
