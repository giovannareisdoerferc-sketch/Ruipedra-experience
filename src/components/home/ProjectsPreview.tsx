import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { portfolio } from "@/content/projects";
import { tr } from "@/content/types";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValidationTag } from "@/components/ui/ValidationTag";

const PICKS = [
  { id: "02", cell: "md:col-span-7", aspect: "aspect-[4/3]" },
  { id: "05", cell: "md:col-span-4 md:col-start-9 md:mt-32", aspect: "aspect-[3/4]" },
  { id: "04", cell: "md:col-span-5 md:col-start-2", aspect: "aspect-[4/3]" },
  { id: "01", cell: "md:col-span-6 md:col-start-7 md:-mt-24", aspect: "aspect-[4/3]" },
];

/** 05 — Selected projects: asymmetric editorial gallery (identity unverified). */
export function ProjectsPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.projects;
  const items = PICKS.map((p) => ({ ...p, item: portfolio.find((x) => x.id === p.id)! }));

  return (
    <section aria-labelledby="projects-title" className="bg-limestone py-24 md:py-40">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <SectionIntro
            className="md:col-span-7"
            index={t.index}
            eyebrow={t.eyebrow}
            title={t.title}
            lead={t.lead}
            id="projects-title"
          />
          <div className="md:col-span-4 md:col-start-9 md:justify-self-end">
            <ButtonLink href={localePath(locale, "/projects")} variant="outline">
              {t.cta}
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-14 md:mt-28 md:grid-cols-12">
          {items.map(({ id, cell, aspect, item }) => (
            <li key={id} className={cell}>
              <figure className="group">
                <div data-reveal-image className={`zoom-frame relative ${aspect} bg-sand`}>
                  <Image
                    src={item.image.src}
                    alt={tr(item.image.alt, locale)}
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow text-stone">
                      {dict.projects.applications[item.application]} · {dict.projects.observed}
                    </p>
                    <p className="mt-2 font-serif text-2xl leading-tight">{dict.projects.projectTitle}</p>
                  </div>
                  <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
