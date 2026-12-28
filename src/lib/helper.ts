import { siteConfig } from '@/config/site.ts';

type ClassValue =
  | string
  | number
  | null
  | undefined
  | boolean
  | ClassValue[]
  | Record<string, boolean | null | undefined>;

export function cx(...inputs: ClassValue[]): string {
  const out: string[] = [];

  const push = (val: ClassValue) => {
    if (!val) return;
    if (typeof val === 'string' || typeof val === 'number') {
      out.push(String(val));
      return;
    }
    if (Array.isArray(val)) {
      val.forEach(push);
      return;
    }
    if (typeof val === 'object') {
      for (const [key, enabled] of Object.entries(val)) {
        if (enabled) out.push(key);
      }
    }
  };

  inputs.forEach(push);
  return out.join(' ');
}

export function cn(...inputs: ClassValue[]): string {
  return cx(inputs); // bản không phụ thuộc package ngoài
}

export function isExternalHref(href?: string, currentOrigin?: string): boolean {
  if (!href) return false;
  if (href.startsWith('//')) return true;

  if (!currentOrigin) {
    return /^https?:\/\//i.test(href);
  }

  try {
    const url = new URL(href, currentOrigin);
    if (!['http:', 'https:'].includes(url.protocol)) return false;
    return url.origin !== new URL(currentOrigin).origin;
  } catch {
    return false;
  }
}

const NORMALIZED_BASE: string = new URL(siteConfig.siteUrl).origin;

/**
 * Prefixes an internal path with Astro's configured base URL while leaving
 * external URLs, protocol links, and hash anchors untouched.
 */
export function withBase(path: string): string {
  if (!path || /^(?:[a-z][a-z\d+\-.]*:|\/\/|#)/i.test(path)) {
    return path;
  }

  const normalizedPath: string = path.startsWith("/") ? path : `/${path}`;
  if (!NORMALIZED_BASE) {
    return normalizedPath;
  }

  if (
    normalizedPath === NORMALIZED_BASE ||
    normalizedPath.startsWith(`${NORMALIZED_BASE}/`)
  ) {
    return normalizedPath;
  }

  return normalizedPath === "/"
    ? `${NORMALIZED_BASE}/`
    : `${NORMALIZED_BASE}${normalizedPath}`;
}

/**
 * Strips Astro's configured base URL prefix from a pathname so route matchers
 * always compare clean root-relative paths (e.g. "/", "/blog").
 */
export function stripBase(pathname: string): string {
  if (!pathname) return "/";
  const trimmed: string = pathname.replace(/\/+$/, "") || "/";
  if (!NORMALIZED_BASE) {
    return trimmed;
  }
  if (trimmed === NORMALIZED_BASE) {
    return "/";
  }
  if (trimmed.startsWith(`${NORMALIZED_BASE}/`)) {
    return trimmed.slice(NORMALIZED_BASE.length) || "/";
  }
  return trimmed;
}
