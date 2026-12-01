import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { facilities, productTypes, quarries, verticalIntegration } from "@/content/company";
import { materials } from "@/content/materials";
import { sectionMedia } from "@/content/media";
import { tr } from "@/content/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { ValidationTag } from "@/components/ui/ValidationTag";
import { PageMotion } from "@/components/motion/PageMotion";

export async function generateMetadata({ params }: PageProps<"/[locale]/production">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).production;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/production"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/production` },
  };
}

export default async function ProductionPage({ params }: PageProps<"/[locale]/production">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.production;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <figure>
        <div data-expand className="relative h-[60vh] min-h-[340px] overflow-hidden md:h-[82vh]">
          <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
            <Image
              src={sectionMedia.facility}
              alt={dict.home.industrial.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[65%_40%]"
            />
          </div>
        </div>
        <figcaption className="shell mt-3 flex flex-wrap justify-between gap-3 text-xs text-stone">
          <span>{dict.common.imageCompany}</span>
          <ValidationTag>{t.quarryPhotoNote}</ValidationTag>
        </figcaption>
      </figure>

      <section className="shell py-20 md:py-32">
        <p data-reveal className="max-w-4xl font-serif text-[1.9rem] leading-[1.2] md:text-[2.6rem]">
          {tr(verticalIntegration, locale)}
        </p>
        <p className="mt-4 font-mono text-[0.65rem] text-stone">
          {dict.common.source}: ALT20-01-0853-FEDER-046365
        </p>
      </section>

      {/* Quarries */}
      <section className="bg-bone py-20 md:py-32" aria-labelledby="quarries-title">
        <div className="shell">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="quarries-title" className="font-serif text-headline md:col-span-6">
              {t.quarriesTitle}
            </h2>
            <p className="max-w-md text-stone md:col-span-5 md:col-start-8">{t.quarriesLead}</p>
          </div>
          <ol className="mt-14 border-t border-charcoal/20">
            {quarries.map((q, i) => {
              const linked = materials.filter((m) => m.quarryId === q.id);
              return (
                <li
                  key={q.id}
                  data-reveal
                  className="grid gap-4 border-b border-charcoal/20 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <span className="eyebrow text-stone md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-[2.4rem] leading-none md:col-span-4 md:text-[3.2rem]">{q.name}</h3>
                  <p className="text-sm md:col-span-2">
                    <span className="text-stone">{t.district} · </span>
                    {q.district}
                  </p>
                  <div className="md:col-span-5">
                    <p className="eyebrow text-stone">{t.stonesExtracted}</p>
                    <ul className="mt-2 text-sm leading-7">
                      {q.stones.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    {linked.length > 0 && (
                      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.72rem] tracking-[0.1em] uppercase">
                        {linked.map((m) => (
                          <Link key={m.slug} href={localePath(locale, `/materials/${m.slug}`)} className="link-underline">
                            {m.name}
                          </Link>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-[0.7rem] text-stone">
            {dict.common.source}: {dict.common.sourceSite}
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section className="shell py-20 md:py-32" aria-labelledby="facilities-title">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="facilities-title" className="font-serif text-headline md:col-span-6">
            {t.facilitiesTitle}
          </h2>
          <p className="max-w-md text-stone md:col-span-5 md:col-start-8">{t.facilitiesLead}</p>
        </div>
        <ul className="mt-14 grid gap-px bg-charcoal/15 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f) => (
            <li key={f.id} data-reveal className="flex flex-col bg-ivory p-6 pt-8">
              <p className="eyebrow text-bronze">{tr(f.milestone, locale)}</p>
              <h3 className="mt-4 font-serif text-[1.9rem] leading-tight">{f.name}</h3>
              <dl className="mt-auto space-y-1 pt-10 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-stone">{t.municipality}</dt>
                  <dd>{f.municipality}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone">{t.parish}</dt>
                  <dd>{f.parish}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone">{t.district}</dt>
                  <dd>{f.district}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      {/* Products + technology */}
      <section className="on-dark bg-charcoal py-20 text-ivory md:py-32" aria-labelledby="products-title">
        <div className="shell grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="products-title" className="font-serif text-headline">
              {t.productsTitle}
            </h2>
            <p className="mt-6 max-w-md text-ivory/70">{t.productsLead}</p>
            <div data-reveal-image className="relative mt-12 aspect-[4/3] overflow-hidden">
              <Image
                src={sectionMedia.workedSurface2}
                alt={locale === "pt" ? "Fachada em pedra com superfície trabalhada" : "Stone façade with a worked surface"}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-ivory/50">{dict.common.imageCompany}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="grid grid-cols-1 border-t border-ivory/15 sm:grid-cols-2">
              {tr(productTypes, locale).map((p, i) => (
                <li key={p} data-reveal className="flex items-baseline gap-4 border-b border-ivory/15 py-4">
                  <span className="font-mono text-[0.65rem] text-ivory/40">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg">{p}</span>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-14">
              <h3 className="font-serif text-title">{t.technologyTitle}</h3>
              <p className="mt-4 max-w-lg leading-relaxed text-ivory/70">{t.technologyText}</p>
              <ValidationTag className="mt-5">{dict.common.requiresValidation}</ValidationTag>
            </div>
          </div>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
