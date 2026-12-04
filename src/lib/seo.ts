import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

function normalizePath(path: string): string {
  if (!path || path === "/") return "";
  return path.startsWith("/") ? path : `/${path}`;
}

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = ""): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl}${normalizePath(path)}`;
}

/** Locale-prefixed path (always prefixed, per routing config). */
export function localizedPath(locale: string, path = ""): string {
  return `/${locale}${normalizePath(path)}`;
}

/** Canonical absolute URL for a locale + path, e.g. https://site/en/jyotirlinga/somnath */
export function canonicalUrl(locale: string, path = ""): string {
  return absoluteUrl(localizedPath(locale, path));
}

/**
 * hreflang alternates for Next.js Metadata `alternates.languages`.
 * Includes `x-default` pointing at the default locale.
 */
export function hreflangAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = canonicalUrl(locale, path);
  }
  languages["x-default"] = canonicalUrl(routing.defaultLocale, path);
  return languages;
}

/** Ready-to-spread `alternates` object for `generateMetadata`. */
export function buildAlternates(locale: string, path = "") {
  return {
    canonical: canonicalUrl(locale, path),
    languages: hreflangAlternates(path),
  };
}
