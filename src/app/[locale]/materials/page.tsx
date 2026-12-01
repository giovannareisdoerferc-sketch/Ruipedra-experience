import { PageMotion } from "@/components/motion/PageMotion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { materials } from "@/content/materials";
import { quarries } from "@/content/company";
import { toCard, quarryOf } from "@/lib/material-view";
import { PageHeader } from "@/components/ui/PageHeader";
import { Catalogue, type CatalogueItem, type CatalogueLabels } from "@/components/materials/Catalogue";

export async function generateMetadata({ params }: PageProps<"/[locale]/materials">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).materials;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/materials"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/materials` },
  };
}

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

export default async function MaterialsPage({ params }: PageProps<"/[locale]/materials">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.materials;

  const items: CatalogueItem[] = materials.map((m) => {
    const card = toCard(m, locale, dict);
    const quarry = quarryOf(m)?.name ?? "";
    return {
      ...card,
      quarry,
      featured: m.featured,
      facets: {
        category: [m.category],
        quarry: [m.quarryId],
        colour: [m.colour],
        grain: m.grain ? [m.grain] : [],
        finish: m.finishes,
        application: m.applications,
      },
      searchText: fold([m.name, quarry, t.colours[m.colour], card.excerpt ?? "", ...(m.grades ?? [])].join(" ")),
    };
  });

  const labels: CatalogueLabels = {
    searchLabel: t.searchLabel,
    searchPlaceholder: t.searchPlaceholder,
    filters: t.filters,
    showFilters: t.showFilters,
    hideFilters: t.hideFilters,
    clearFilters: t.clearFilters,
    sortLabel: t.sortLabel,
    sortFeatured: t.sortFeatured,
    sortAZ: t.sortAZ,
    sortZA: t.sortZA,
    sortQuarry: t.sortQuarry,
    results: t.results,
    result: t.result,
    noResults: t.noResults,
    noImage: t.noImage,
    filterUnavailable: t.filterUnavailable,
    facetTitles: {
      category: t.filterCategory,
      quarry: t.filterQuarry,
      colour: t.filterColour,
      grain: t.filterGrain,
      finish: t.filterFinish,
      application: t.filterApplication,
    },
    optionLabels: {
      category: t.categories,
      quarry: Object.fromEntries(quarries.map((q) => [q.id, q.name])),
      colour: t.colours,
      grain: t.grains,
      finish: t.finishes,
      application: t.applications,
    },
  };

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="shell pb-28 md:pb-40" aria-label={t.title}>
        <Catalogue items={items} labels={labels} />
      </section>
      <PageMotion />
    </>
  );
}
