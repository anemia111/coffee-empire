/** Validate an absolute URL path identifying a deployment directory. */
export function normalizeBasePath(value: string): string {
  if (value === '/') return value;
  if (value.trim() !== value || !/^\/(?:[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\/)+$/.test(value)) {
    throw new Error('Base path must be a root-relative directory path');
  }
  return value;
}
