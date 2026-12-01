import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { materials } from "@/content/materials";
import { toCard } from "@/lib/material-view";
import { MaterialCard } from "@/components/materials/MaterialCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Editorial rhythm per position: grid placement + image proportion. */
const LAYOUT = [
  { cell: "md:col-span-7", aspect: "aspect-[5/4]" },
  { cell: "md:col-span-4 md:col-start-9 md:mt-40", aspect: "aspect-[4/5]" },
  { cell: "md:col-span-4 md:mt-8", aspect: "aspect-[4/5]" },
  { cell: "md:col-span-4 md:mt-36", aspect: "aspect-[3/4]" },
  { cell: "md:col-span-4", aspect: "aspect-[4/5]" },
  { cell: "md:col-span-6 md:col-start-6 md:-mt-10", aspect: "aspect-[16/10]" },
];

/** 02 — Stone collection: asymmetric editorial grid of featured materials. */
export function Collection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.collection;
  const featured = materials.filter((m) => m.featured && m.image).slice(0, LAYOUT.length);

  return (
    <section aria-labelledby="collection-title" className="bg-bone py-24 md:py-40">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionIntro index={t.index} eyebrow={t.eyebrow} title={t.title} lead={t.lead} id="collection-title" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:justify-self-end">
            <ButtonLink href={localePath(locale, "/materials")} variant="outline">
              {t.cta}
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-16 md:mt-28 md:grid-cols-12">
          {featured.map((m, i) => (
            <li key={m.slug} className={LAYOUT[i].cell}>
              <MaterialCard
                data={toCard(m, locale, dict, i)}
                aspect={LAYOUT[i].aspect}
                noImageLabel={dict.materials.noImage}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
