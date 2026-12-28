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
