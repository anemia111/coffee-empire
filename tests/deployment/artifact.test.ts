import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { normalizeBasePath } from '../../src/deployment/base-path.ts';

test('publishes JavaScript and stylesheet assets under the configured path', async () => {
  const base = normalizeBasePath(process.env.VITE_BASE_PATH ?? '/');
  const markup = await readFile('dist/index.html', 'utf8');
  const moduleUrl = markup.match(/<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/)?.[1];
  const stylesheetUrl = markup.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"/)?.[1];
  for (const url of [moduleUrl, stylesheetUrl]) {
    if (!url) throw new Error('The build must reference its generated assets');
    expect(url.startsWith(`${base}assets/`)).toBe(true);
    const relative = url.slice(base.length);
    expect(relative).toMatch(/^assets\/[\w.-]+\.(?:js|css)$/);
    expect((await stat(resolve('dist', relative))).isFile()).toBe(true);
  }
  expect(markup).not.toContain('/src/entry.tsx');
  const licenses = await readFile('dist/THIRD-PARTY-LICENSES.md', 'utf8');
  for (const name of ['react', 'react-dom', 'scheduler']) {
    const notice = licenses.split('\n## ').find((section) => section.startsWith(`${name} - `));
    expect(notice).toContain('Permission is hereby granted');
  }
});
