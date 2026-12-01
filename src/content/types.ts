import type { Locale } from "@/i18n/config";

/**
 * Localised string. Portuguese is required (default language);
 * other locales fall back to PT until translated.
 * Shaped so a headless CMS (e.g. Payload "localized" fields) can map 1:1.
 */
export type Localized<T = string> = { pt: T } & Partial<Record<Locale, T>>;

export function tr<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.pt;
}

/** Where a fact comes from — keeps content integrity auditable. */
export type SourceRef =
  | "ruipedra.pt"
  | "ALT20-01-0853-FEDER-046365"
  | "POCI-02-0853-FEDER-181020"
  | "COMPETE2030-FEDER-00354600";

export type ImageAsset = {
  src: string;
  alt: Localized;
  /**
   * company: photograph published by RUIPEDRA on ruipedra.pt
   * (authorisation for reuse still required — see ASSETS.md)
   * illustrative: not RUIPEDRA imagery
   */
  origin: "company" | "illustrative";
  width?: number;
  height?: number;
};
