import { describe, expect, it } from 'vitest';
import { normalizeBasePath } from '../../src/deployment/base-path';

describe('normalizeBasePath', () => {
  it.each(['/', '/repo/', '/my-repo_1/', '/org/repo.name/'])('accepts %s', (path) => {
    expect(normalizeBasePath(path)).toBe(path);
  });

  it.each(['', 'repo/', '/repo', '//', '/a//b/', '/./', '/../', '/%2e%2e/', '/a\\b/', '/a?x/', '/a#x/', 'https://example.com/', '/a\nb/', '/repo/\n'])('rejects %s', (path) => {
    expect(() => normalizeBasePath(path)).toThrow();
  });
});
