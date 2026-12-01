import { locales, type Locale } from "@/i18n/config";

/** Public URL used for canonical/OG/sitemap. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * This is a concept prototype: search indexing is OFF unless explicitly enabled
 * (ALLOW_INDEXING=true) once the company has approved a public launch.
 */
export const ROBOTS_INDEX = process.env.ALLOW_INDEXING === "true";

/** Canonical + hreflang alternates for a locale-less path ("/materials"). */
export function alternates(locale: Locale, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: Object.fromEntries([
      ...locales.map((l) => [l, `/${l}${path}`]),
      ["x-default", `/pt${path}`],
    ]),
  };
}
