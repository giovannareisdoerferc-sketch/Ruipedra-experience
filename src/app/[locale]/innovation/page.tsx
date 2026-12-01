import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { fundedProjects, type FundedProject } from "@/content/company";
import { tr } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { PageHeader } from "@/components/ui/PageHeader";
import { ValidationTag } from "@/components/ui/ValidationTag";
import { WordReveal } from "@/components/motion/WordReveal";
import { PageMotion } from "@/components/motion/PageMotion";

export async function generateMetadata({ params }: PageProps<"/[locale]/innovation">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).innovation;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/innovation"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/innovation` },
  };
}

function ProjectFacts({ p, t, dark }: { p: FundedProject; t: Dictionary["innovation"]; dark?: boolean }) {
  const rows = [
    { k: t.code, v: p.code },
    { k: t.programme, v: p.programme },
    ...(p.region ? [{ k: t.region, v: p.region }] : []),
    ...(p.approved ? [{ k: t.approved, v: p.approved }] : []),
    ...(p.period ? [{ k: t.period, v: p.period }] : []),
    { k: t.eligibleCost, v: p.eligibleCost },
    { k: t.euSupport, v: p.euSupport },
  ];
  return (
    <dl className={`border-t text-sm ${dark ? "border-ivory/15" : "border-charcoal/15"}`}>
      {rows.map((r) => (
        <div
          key={r.k}
          className={`grid grid-cols-[10rem_1fr] gap-4 border-b py-3 ${dark ? "border-ivory/15" : "border-charcoal/15"}`}
        >
          <dt className={dark ? "text-ivory/55" : "text-stone"}>{r.k}</dt>
          <dd>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function SheetLink({ p, label, locale }: { p: FundedProject; label: string; locale: Locale }) {
  return (
    <a
      href={p.pdf}
      target="_blank"
      rel="noopener noreferrer"
      hrefLang="pt"
      className="mt-6 inline-flex items-center gap-2 text-[0.72rem] tracking-[0.14em] uppercase underline-offset-4 hover:underline"
    >
      <FileText className="size-4" aria-hidden strokeWidth={1.5} />
      {label}
      <span className="sr-only">{locale === "pt" ? "(abre num novo separador)" : "(opens in a new tab)"}</span>
    </a>
  );
}

export default async function InnovationPage({ params }: PageProps<"/[locale]/innovation">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.innovation;
  const [smart, ...others] = fundedProjects;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      {/* Smart Stones */}
      <section
        className="on-dark relative isolate overflow-hidden bg-ink py-20 text-ivory md:py-32"
        aria-labelledby="smart-title"
      >
        <div aria-hidden className="absolute inset-0 -z-10 opacity-20 mix-blend-luminosity">
          <div data-parallax="8" className="absolute inset-x-0 -inset-y-[10%]">
            <Image src="/images/materials/moleanos-azul-closeup.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
        <div className="shell grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow text-bronze-light">COMPETE 2030 · FEDER</p>
            <WordReveal id="smart-title" className="mt-6 font-serif text-display">
              {t.smartTitle}
            </WordReveal>
            <p data-reveal className="mt-4 font-serif text-2xl text-ivory/80 italic md:text-3xl">
              {t.smartSubtitle}
            </p>
            <p data-reveal className="mt-10 max-w-lg text-lg leading-relaxed text-ivory/80">
              {tr(smart.objective, locale)}
            </p>
            <div data-reveal className="mt-12 max-w-lg">
              <ProjectFacts p={smart} t={t} dark />
              <SheetLink p={smart} label={t.readSheet} locale={locale} />
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8 md:pt-10">
            <h3 className="eyebrow text-ivory/55">{t.objectives}</h3>
            <ol className="mt-4 border-t border-ivory/15">
              {tr(smart.summary, locale).map((line, i) => (
                <li key={line} data-reveal className="flex gap-6 border-b border-ivory/15 py-7">
                  <span className="font-serif text-4xl leading-none text-bronze-light">{i + 1}</span>
                  <p className="text-lg leading-snug text-ivory/85">{line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Sustainability statement */}
      <section className="shell py-20 md:py-32" aria-labelledby="sust-title">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="sust-title" className="font-serif text-headline md:col-span-5">
            {t.sustainabilityTitle}
          </h2>
          <div className="md:col-span-6 md:col-start-7">
            <p data-reveal className="text-lg leading-relaxed text-graphite">
              {t.sustainabilityText}
            </p>
            <ValidationTag className="mt-6">{dict.common.requiresValidation}</ValidationTag>
          </div>
        </div>
      </section>

      {/* Other projects */}
      <section className="bg-bone py-20 md:py-32" aria-labelledby="others-title">
        <div className="shell">
          <h2 id="others-title" className="font-serif text-title">
            {t.otherProjects}
          </h2>
          <div className="mt-12 grid gap-16 md:grid-cols-2">
            {others.map((p) => (
              <article key={p.code} data-reveal>
                <p className="eyebrow text-bronze">{p.programme}</p>
                <h3 className="mt-4 font-serif text-[2.2rem] leading-tight">{p.title}</h3>
                <p className="mt-4 text-stone">{tr(p.objective, locale)}</p>
                <ul className="mt-6 space-y-2 text-sm leading-relaxed">
                  {tr(p.summary, locale).map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-charcoal/40" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ProjectFacts p={p} t={t} />
                </div>
                <SheetLink p={p} label={t.readSheet} locale={locale} />
              </article>
            ))}
          </div>
          <p className="mt-12 text-xs text-stone">{dict.footer.cofunding}</p>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
