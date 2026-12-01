import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { quarries } from "@/content/company";
import type { Material } from "@/content/materials";
import { tr } from "@/content/types";
import type { MaterialCardData } from "@/components/materials/MaterialCard";

export function quarryOf(m: Pick<Material, "quarryId">) {
  return quarries.find((q) => q.id === m.quarryId);
}

/** First sentence of the localized description. */
export function excerptOf(m: Material, locale: Locale): string {
  const text = tr(m.description, locale);
  const end = text.indexOf(". ");
  return end > 0 ? text.slice(0, end + 1) : text;
}

export function toCard(m: Material, locale: Locale, dict: Dictionary, index?: number): MaterialCardData {
  return {
    slug: m.slug,
    name: m.name,
    href: localePath(locale, `/materials/${m.slug}`),
    eyebrow: `${dict.materials.categories[m.category]} · ${quarryOf(m)?.name ?? ""}`,
    excerpt: excerptOf(m, locale),
    image: m.image ? { src: m.image.src, alt: tr(m.image.alt, locale) } : null,
    index: index !== undefined ? String(index + 1).padStart(2, "0") : undefined,
  };
}
