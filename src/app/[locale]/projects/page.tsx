import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { portfolio } from "@/content/projects";
import { tr } from "@/content/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";
import { PageMotion } from "@/components/motion/PageMotion";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).projects;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/projects"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/projects` },
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.projects;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="shell pb-28 md:pb-40" aria-label={t.eyebrow}>
        <ProjectsGallery
          items={portfolio.map((p) => ({
            id: p.id,
            src: p.image.src,
            alt: tr(p.image.alt, locale),
            application: p.application,
            orientation: p.orientation,
          }))}
          labels={{
            all: t.filterAll,
            applications: t.applications,
            observed: t.observed,
            projectTitle: t.projectTitle,
            location: t.location,
            material: t.material,
            validation: dict.common.requiresValidation,
            filterLabel: dict.materials.filterApplication,
          }}
        />
        <p className="mt-6 text-xs text-stone">{dict.common.imageCompany}</p>
      </section>
      <PageMotion />
    </>
  );
}
