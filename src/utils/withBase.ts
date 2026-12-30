const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
const baseRoot = base === "" ? "/" : `${base}/`;

/** Normalize an Astro pathname for both navigation and breadcrumbs. */
export function getPagePath(pathname: string, locale: string): string {
  if (pathname === base) return "/";
  const path = pathname.startsWith(baseRoot)
    ? pathname.slice(base.length)
    : pathname;
  const normalized = path.replace(/\/+$/, "");
  const prefix = `/${locale}`;
  if (!normalized || normalized === prefix) return "/";
  return normalized.startsWith(`${prefix}/`)
    ? normalized.slice(prefix.length)
    : normalized;
}

/**
 * Prefix an asset/file path with the configured Astro `base`.
 * Does not force a trailing slash for empty paths.
 */
export function getAssetPath(path: string): string {
  const normalizedPath = path.replace(/^\/+/, "");

  return normalizedPath ? baseRoot + normalizedPath : base || "/";
}
