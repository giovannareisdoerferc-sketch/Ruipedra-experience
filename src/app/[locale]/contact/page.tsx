import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternates } from "@/lib/site";
import { contacts } from "@/content/company";
import { materials } from "@/content/materials";
import { tr } from "@/content/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PageMotion } from "@/components/motion/PageMotion";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = (await getDictionary(locale)).contact;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(locale, "/contact"),
    openGraph: { title: t.metaTitle, description: t.metaDescription, url: `/${locale}/contact` },
  };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.contact;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <section className="shell grid gap-16 pb-28 md:grid-cols-12 md:pb-40">
        <div className="md:col-span-7">
          <EnquiryForm
            t={t.form}
            locale={locale}
            materials={materials.map((m) => ({ slug: m.slug, name: m.name }))}
          />
        </div>

        <aside className="md:col-span-4 md:col-start-9" aria-labelledby="direct-title">
          <div className="md:sticky md:top-28">
            <h2 id="direct-title" className="eyebrow text-bronze">
              {t.directTitle}
            </h2>
            <address className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15 not-italic">
              {contacts.sites.map((s) => (
                <div key={s.id} className="py-6">
                  <p className="font-serif text-2xl">{tr(s.label, locale)}</p>
                  <p className="mt-3 text-sm leading-relaxed">
                    {s.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </p>
                  <p className="mt-3 text-sm">
                    <span className="text-stone">{t.phone}: </span>
                    {s.phones.map((p, i) => (
                      <span key={p}>
                        {i > 0 && " · "}
                        <a href={`tel:${p.replace(/\s/g, "")}`} className="link-underline">
                          {p}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              ))}
              <div className="py-6 text-sm">
                <span className="text-stone">{t.email}: </span>
                <a href={`mailto:${contacts.email}`} className="link-underline">
                  {contacts.email}
                </a>
              </div>
              <div className="py-6 text-sm">
                <p className="text-stone">{t.social}</p>
                <ul className="mt-2 flex gap-5">
                  {contacts.social.map((s) => (
                    <li key={s.id}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </address>
            <p className="mt-4 text-[0.7rem] text-stone">
              {dict.common.source}: {dict.common.sourceSite}
            </p>
          </div>
        </aside>
      </section>
      <PageMotion />
    </>
  );
}
