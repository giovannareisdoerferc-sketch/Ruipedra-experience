import { PageMotion } from "@/components/motion/PageMotion";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { hasLocale, localePath } from "@/i18n/config";
import { format, getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { getMaterial, getRelatedMaterials, materials } from "@/content/materials";
import { productTypes } from "@/content/company";
import { tr } from "@/content/types";
import { quarryOf, toCard } from "@/lib/material-view";
import { WordReveal } from "@/components/motion/WordReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ValidationTag } from "@/components/ui/ValidationTag";
import { MaterialCard } from "@/components/materials/MaterialCard";
import { SaveToEnquiry } from "@/components/materials/SaveToEnquiry";
import { StoneShowcase } from "@/components/three/StoneShowcase";

export function generateStaticParams() {
  return materials.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/materials/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const m = getMaterial(slug);
  if (!hasLocale(locale) || !m) return {};
  const dict = await getDictionary(locale);
  const q = quarryOf(m);
  const description = format(dict.materials.detail.metaDescription, {
    name: m.name,
    quarry: q?.name ?? "",
    district: q?.district ?? "",
  });
  return {
    title: m.name,
    description,
    alternates: alternates(locale, `/materials/${m.slug}`),
    openGraph: {
      title: `${m.name} — RUIPEDRA`,
      description,
      url: `/${locale}/materials/${m.slug}`,
      images: m.image ? [{ url: m.image.src }] : undefined,
    },
  };
}

export default async function MaterialPage({ params }: PageProps<"/[locale]/materials/[slug]">) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const material = getMaterial(slug);
  if (!material) notFound();

  const dict = await getDictionary(locale);
  const t = dict.materials;
  const d = t.detail;
  const quarry = quarryOf(material);
  const related = getRelatedMaterials(material);
  const hero = material.image;
  const contactHref = `${localePath(locale, "/contact")}?material=${material.slug}`;

  const textures = materials
    .filter((m) => m.texture)
    .map((m) => ({ slug: m.slug, name: m.name, src: m.texture! }));

  const specs: { k: string; v: React.ReactNode }[] = [
    { k: d.category, v: t.categories[material.category] },
    { k: d.quarry, v: quarry?.name },
    { k: d.district, v: quarry?.district },
    { k: d.colour, v: t.colours[material.colour] },
    ...(material.grain ? [{ k: d.grain, v: t.grains[material.grain] }] : []),
    ...(material.grades ? [{ k: d.grades, v: material.grades.join(" · ") }] : []),
    {
      k: d.availability,
      v: (
        <span className="flex flex-wrap items-center gap-2">
          {t.availability[material.availabilityStatus]}
          <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
        </span>
      ),
    },
  ];

  return (
    <article>
      {/* Hero */}
      <header className="shell pt-28 md:pt-36">
        <Link
          href={localePath(locale, "/materials")}
          className="group inline-flex items-center gap-2 text-[0.72rem] tracking-[0.14em] text-stone uppercase hover:text-charcoal"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
          {d.back}
        </Link>
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow text-bronze">
              {t.categories[material.category]} · {quarry?.name} · {quarry?.district}
            </p>
            <WordReveal as="h1" className="mt-5 font-serif text-headline text-balance">
              {material.name}
            </WordReveal>
          </div>
          <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
            <SaveToEnquiry
              slug={material.slug}
              label={d.save}
              savedLabel={d.saved}
              note={dict.common.enquirySessionNote}
            />
          </div>
        </div>
      </header>

      <figure className="mt-12 md:mt-16">
        <div data-reveal-image className="relative h-[56vh] min-h-[340px] overflow-hidden bg-limestone md:h-[78vh]">
          {hero ? (
            <div data-parallax="5" className="absolute inset-x-0 -inset-y-[6%]">
              <Image src={hero.src} alt={tr(hero.alt, locale)} fill priority sizes="100vw" className="object-cover" />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(135deg,var(--color-bone)_0_1px,transparent_1px_16px)]">
              <ValidationTag>{t.noImage}</ValidationTag>
            </div>
          )}
        </div>
        {hero && <figcaption className="shell mt-3 text-xs text-stone">{dict.common.imageCompany}</figcaption>}
      </figure>

      {/* Description + specification */}
      <section className="shell grid gap-16 py-20 md:grid-cols-12 md:py-32" aria-labelledby="desc-title">
        <div className="md:col-span-6">
          <h2 id="desc-title" className="eyebrow text-stone">
            {d.description}
          </h2>
          <p data-reveal className="mt-6 font-serif text-[1.75rem] leading-[1.22] md:text-[2.15rem]">
            {tr(material.description, locale)}
          </p>
          {material.facts.length > 0 && (
            <div data-reveal className="mt-12">
              <h3 className="eyebrow text-stone">{d.facts}</h3>
              <ul className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {material.facts.map((f) => (
                  <li key={f.source + tr(f.text, locale)} className="py-4">
                    <p className="leading-relaxed">{tr(f.text, locale)}</p>
                    <p className="mt-1 font-mono text-[0.65rem] text-stone">
                      {dict.common.source}: {f.source}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <dl data-reveal className="border-t border-charcoal/15">
            {specs.map((s) => (
              <div key={s.k} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-charcoal/15 py-4 text-sm">
                <dt className="text-stone">{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-12">
            <h3 className="eyebrow text-stone">{d.finishes}</h3>
            {material.finishes.length ? (
              <p className="mt-3">{material.finishes.map((f) => t.finishes[f]).join(" · ")}</p>
            ) : (
              <p className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                {dict.common.infoOnRequest} <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
              </p>
            )}
          </div>

          <div data-reveal className="mt-10">
            <h3 className="eyebrow text-stone">{d.technical}</h3>
            {material.technicalData ? (
              <dl className="mt-3 text-sm">
                {Object.entries(material.technicalData).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-charcoal/10 py-2">
                    <dt className="text-stone">{k.replace(/([A-Z])/g, " $1").toLowerCase()}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <>
                <p className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  {dict.common.infoOnRequest} <ValidationTag>{dict.common.requiresValidation}</ValidationTag>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone">{d.technicalNote}</p>
              </>
            )}
          </div>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={contactHref}>{d.requestQuote}</ButtonLink>
            <ButtonLink href={contactHref} variant="outline">
              {d.requestTechnical}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Gallery + texture close-up */}
      {(material.gallery.length > 1 || material.closeup) && (
        <section className="bg-bone py-20 md:py-32" aria-labelledby="gallery-title">
          <div className="shell">
            <h2 id="gallery-title" className="eyebrow text-stone">
              {d.gallery}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-12">
              {material.closeup && (
                <figure className="md:col-span-7">
                  <div data-reveal-image className="relative aspect-square overflow-hidden bg-limestone">
                    <Image
                      src={material.closeup}
                      alt={`${material.name} — ${d.closeup}`}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-stone">
                    <span className="font-serif text-lg text-charcoal">{d.closeup}</span>
                    <span>{d.closeupCaption}</span>
                  </figcaption>
                </figure>
              )}
              <div className="grid content-start gap-6 md:col-span-5">
                {material.gallery.map((g, i) => (
                  <figure key={g.src} className={i === 0 ? "md:mt-24" : ""}>
                    <div data-reveal-image className="relative aspect-[4/3] overflow-hidden bg-limestone">
                      <Image src={g.src} alt={tr(g.alt, locale)} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3D demonstrator */}
      {material.texture && (
        <section className="on-dark bg-charcoal py-20 text-ivory md:py-32" aria-labelledby="viewer-title">
          <div className="shell">
            <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
              <h2 id="viewer-title" className="font-serif text-title md:col-span-5">
                {d.viewer}
              </h2>
              <p className="max-w-lg text-ivory/70 md:col-span-6 md:col-start-7">{d.viewerLead}</p>
            </div>
            <StoneShowcase
              textures={textures}
              initial={material.slug}
              fallback={material.closeup ?? material.texture}
              fallbackAlt={`${material.name} — ${d.closeup}`}
              labels={{
                load: d.viewerLoad,
                loading: d.viewerLoading,
                unavailable: d.viewerUnavailable,
                hint: d.viewerHint,
                switchLabel: d.viewerSwitch,
                reset: d.viewerReset,
                prototype: d.viewerPrototype,
              }}
            />
          </div>
        </section>
      )}

      {/* Applications */}
      <section className="shell py-20 md:py-32" aria-labelledby="apps-title">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 id="apps-title" className="font-serif text-title">
              {d.applications}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone">{d.applicationsNote}</p>
            {material.applications.length === 0 && (
              <ValidationTag className="mt-4">{dict.common.requiresValidation}</ValidationTag>
            )}
          </div>
          <ul data-reveal className="grid grid-cols-2 gap-x-8 text-sm sm:grid-cols-3 md:col-span-7 md:col-start-6">
            {tr(productTypes, locale).map((p) => (
              <li key={p} className="border-b border-charcoal/10 py-3">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-bone py-20 md:py-32" aria-labelledby="related-title">
          <div className="shell">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="font-serif text-title">
                {d.related}
              </h2>
              <ButtonLink href={localePath(locale, "/materials")} variant="text">
                {dict.common.viewAll}
              </ButtonLink>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((m) => (
                <li key={m.slug}>
                  <MaterialCard data={toCard(m, locale, dict)} noImageLabel={t.noImage} aspect="aspect-[4/3]" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="on-dark bg-ink py-20 text-ivory md:py-28">
        <div className="shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-3xl font-serif text-headline">{material.name}</p>
          <div className="flex flex-wrap items-start gap-4">
            <ButtonLink href={contactHref} variant="light">
              {d.requestQuote}
            </ButtonLink>
            <SaveToEnquiry slug={material.slug} label={d.save} savedLabel={d.saved} note="" dark />
          </div>
        </div>
      </section>
      <PageMotion />
    </article>
  );
}
