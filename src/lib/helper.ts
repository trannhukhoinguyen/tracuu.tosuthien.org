export function isExternalHref(href?: string, currentOrigin = window.location.origin): boolean {
  if (!href) return false;
  if (href.startsWith('//')) return true; // protocol-relative external

  try {
    const url = new URL(href, currentOrigin);
    if (!['http:', 'https:'].includes(url.protocol)) return false;
    return url.origin !== currentOrigin;
  } catch {
    return false;
  }
}
