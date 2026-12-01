import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { company, productTypes } from "@/content/company";
import { sectionMedia } from "@/content/media";
import { tr } from "@/content/types";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValidationTag } from "@/components/ui/ValidationTag";

/** 04 — Industrial excellence: verified figures, made-to-measure range. */
export function Industrial({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.industrial;
  const stats = [
    { v: String(company.founded), k: t.stats.founded },
    { v: String(company.quarriesCount), k: t.stats.quarries },
    { v: String(company.factoriesCount), k: t.stats.factories },
    { v: `~${company.staffApprox}`, k: t.stats.staff },
  ];

  return (
    <section aria-labelledby="industrial-title" className="bg-ivory py-24 md:py-40">
      <div className="shell">
        <SectionIntro
          index={t.index}
          eyebrow={t.eyebrow}
          title={t.title}
          lead={t.lead}
          id="industrial-title"
          className="max-w-4xl"
        />

        <dl className="mt-20 grid grid-cols-2 border-t border-charcoal/15 md:mt-28 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.k}
              data-reveal
              className="flex flex-col-reverse justify-end border-b border-charcoal/15 py-8 pr-4 pl-4 odd:border-r odd:pl-0 md:border-r md:border-b-0 md:pl-6 md:odd:pl-6 md:first:pl-0 md:last:border-r-0"
            >
              <dt className="eyebrow mt-4 text-stone">{s.k}</dt>
              <dd className="font-serif text-[3.6rem] leading-none md:text-[5.2rem]">{s.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.7rem] text-stone">
          {dict.common.source}: {dict.common.sourceSite}
        </p>

        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-7">
            <div data-reveal-image className="relative aspect-[16/11] overflow-hidden bg-limestone">
              <Image
                src={sectionMedia.facility}
                alt={t.imageAlt}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover object-[78%_60%]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-stone">{dict.common.imageCompany}</figcaption>
          </figure>

          <div className="md:col-span-4 md:col-start-9">
            <h3 data-reveal className="font-serif text-title">
              {t.capabilitiesTitle}
            </h3>
            <p data-reveal className="mt-5 leading-relaxed text-stone">
              {t.capabilitiesText}
            </p>
            <ul data-reveal className="mt-8 columns-2 gap-6 text-sm leading-7">
              {tr(productTypes, locale).map((p) => (
                <li key={p} className="break-inside-avoid border-b border-charcoal/10">
                  {p}
                </li>
              ))}
            </ul>
            <dl data-reveal className="mt-8 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt>{t.capacityLabel}</dt>
                <dd>
                  <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
                </dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt>{t.equipmentLabel}</dt>
                <dd>
                  <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
                </dd>
              </div>
            </dl>
            <div data-reveal className="mt-10">
              <ButtonLink href={localePath(locale, "/production")} variant="text">
                {t.cta}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
