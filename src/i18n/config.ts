/**
 * Locale configuration.
 * To add French or Spanish: add the code here, create the dictionary file
 * in ./dictionaries and add localized strings to src/content/*.
 */
export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const localeLabels: Record<Locale, { short: string; long: string; htmlLang: string; og: string }> = {
  pt: { short: "PT", long: "Português", htmlLang: "pt-PT", og: "pt_PT" },
  en: { short: "EN", long: "English", htmlLang: "en", og: "en_GB" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Build a locale-prefixed internal path. `path` must start with "/". */
export function localePath(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
