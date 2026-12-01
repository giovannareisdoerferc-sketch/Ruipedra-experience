import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { company, verticalIntegration } from "@/content/company";
import { sectionMedia } from "@/content/media";
import { tr } from "@/content/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValidationTag } from "@/components/ui/ValidationTag";
import { PageMotion } from "@/components/motion/PageMotion";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).about;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/about"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/about` },
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.about;

  const blocks = [
    { title: t.locationTitle, text: t.locationText },
    { title: t.teamTitle, text: t.teamText },
    { title: t.clientsTitle, text: t.clientsText },
  ];

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <section className="shell grid gap-12 pb-20 md:grid-cols-12 md:pb-32">
        <figure className="md:col-span-7">
          <div data-reveal-image className="relative aspect-[4/3] overflow-hidden bg-limestone">
            <Image
              src={sectionMedia.facility}
              alt={dict.home.origin.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover object-[55%_35%]"
            />
          </div>
          <figcaption className="mt-3 text-xs text-stone">{dict.common.imageCompany}</figcaption>
        </figure>
        <div className="md:col-span-4 md:col-start-9">
          <p className="font-serif text-[6rem] leading-none md:text-[8rem]">{company.founded}</p>
          <div className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15">
            {blocks.map((b) => (
              <div key={b.title} data-reveal className="py-6">
                <h2 className="eyebrow text-stone">{b.title}</h2>
                <p className="mt-3 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.7rem] text-stone">
            {dict.common.source}: {dict.common.sourceSite}
          </p>
        </div>
      </section>

      <section className="bg-bone py-20 md:py-32">
        <div className="shell">
          <p data-reveal className="max-w-5xl font-serif text-[1.9rem] leading-[1.2] md:text-[2.8rem]">
            {tr(verticalIntegration, locale)}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="shell py-20 md:py-32" aria-labelledby="values-title">
        <h2 id="values-title" className="eyebrow text-bronze">
          {t.valuesTitle}
        </h2>
        <ul className="mt-10 border-t border-charcoal/15">
          {tr(company.values, locale).map((v, i) => (
            <li
              key={v}
              data-reveal
              className="flex items-baseline justify-between gap-6 border-b border-charcoal/15 py-5 md:py-7"
            >
              <span className="font-serif text-[2.4rem] leading-none md:text-[4.2rem]">{v}</span>
              <span className="eyebrow text-stone">{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4 text-sm">
          <span className="text-stone">{t.missionTitle}:</span>
          <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
        </div>
      </section>

      {/* Timeline */}
      <section className="on-dark bg-charcoal py-20 text-ivory md:py-32" aria-labelledby="timeline-title">
        <div className="shell">
          <h2 id="timeline-title" className="font-serif text-headline">
            {t.historyTitle}
          </h2>
          <ol className="mt-14 border-t border-ivory/15">
            {t.timeline.map((e) => (
              <li
                key={e.year}
                data-reveal
                className="grid gap-3 border-b border-ivory/15 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-serif text-3xl text-bronze-light md:col-span-3 md:text-4xl">{e.year}</span>
                <p className="text-lg text-ivory/85 md:col-span-8">{e.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <ButtonLink href={localePath(locale, "/production")} variant="outline-light">
              {dict.home.industrial.cta}
            </ButtonLink>
          </div>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
