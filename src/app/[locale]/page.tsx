import { PageMotion } from "@/components/motion/PageMotion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { sectionMedia } from "@/content/media";
import { Hero } from "@/components/home/Hero";
import { Origin } from "@/components/home/Origin";
import { Collection } from "@/components/home/Collection";
import { Journey } from "@/components/home/Journey";
import { Industrial } from "@/components/home/Industrial";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { InnovationPreview } from "@/components/home/InnovationPreview";
import { FinalCta } from "@/components/home/FinalCta";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: { absolute: dict.meta.homeTitle },
    description: dict.meta.homeDescription,
    alternates: alternates(locale),
    openGraph: { title: dict.meta.homeTitle, description: dict.meta.homeDescription, url: `/${locale}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const h = dict.home;
  const isPt = locale === "pt";

  const journeyStages = [
    {
      ...h.journey.stages[0],
      image: sectionMedia.facility,
      alt: h.origin.imageAlt,
      caption: dict.common.imageCompany,
    },
    {
      ...h.journey.stages[1],
      image: "/images/materials/moca-creme-grao-grosso-closeup.webp",
      alt: isPt ? "Textura de calcário Moca Creme em grande plano" : "Close-up of Moca Creme limestone texture",
      caption: isPt ? "Textura · Moca Creme" : "Texture · Moca Creme",
    },
    {
      ...h.journey.stages[2],
      image: sectionMedia.workedSurface,
      alt: isPt ? "Parede em pedra com superfície trabalhada" : "Stone wall with a worked surface",
      caption: dict.common.imageCompany,
    },
    {
      ...h.journey.stages[3],
      image: sectionMedia.architecture,
      alt: isPt
        ? "Moradia contemporânea com piscina e pavimentos em pedra clara"
        : "Contemporary residence with pool and light stone paving",
      caption: dict.common.imageCompany,
    },
  ];

  return (
    <>
      <Hero
        eyebrow={h.hero.eyebrow}
        subtitle={h.hero.subtitle}
        primary={{ label: h.hero.primaryCta, href: localePath(locale, "/materials") }}
        secondary={{ label: h.hero.secondaryCta, href: localePath(locale, "/about") }}
        caption={h.hero.caption}
        scrollLabel={dict.common.scroll}
        imageAlt={
          isPt
            ? "Fachada curva revestida a calcário claro, vista de baixo contra o céu"
            : "Curved façade clad in light limestone, seen from below against the sky"
        }
      />
      <Origin t={h.origin} common={dict.common} />
      <Collection locale={locale} dict={dict} />
      <Journey
        index={h.journey.index}
        eyebrow={h.journey.eyebrow}
        title={h.journey.title}
        note={h.journey.note}
        stages={journeyStages}
      />
      <Industrial locale={locale} dict={dict} />
      <ProjectsPreview locale={locale} dict={dict} />
      <InnovationPreview locale={locale} dict={dict} />
      <FinalCta
        title={h.final.title}
        text={h.final.text}
        cta={h.final.cta}
        href={localePath(locale, "/contact")}
        imageAlt=""
      />
      <PageMotion />
    </>
  );
}
