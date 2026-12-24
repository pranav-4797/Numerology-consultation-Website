/**
 * Tiny deterministic fingerprint for base64 image strings so we can map
 * static Cloudflare Pages WebP files without risking stale images when
 * an admin replaces a product photo.
 * Pure JS, zero Node-only APIs — works identically in Node scripts, SSR, and browsers.
 */
export function imageFingerprint(dataUri: string): string {
  let hash = 2166136261;
  // Sample length + evenly spaced characters for speed on large base64 strings
  const len = dataUri.length;
  const step = Math.max(1, Math.floor(len / 2048));
  for (let i = 0; i < len; i += step) {
    hash ^= dataUri.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${len}-${(hash >>> 0).toString(36)}`;
}

import imageMap from '@/data/productImageMap.json';

const map = imageMap as Record<string, string>;

export function resolveOptimizedImage(src?: string): string {
  if (!src) return '';
  if (!src.startsWith('data:image/')) return src;
  const key = imageFingerprint(src);
  return map[key] || src;
}
