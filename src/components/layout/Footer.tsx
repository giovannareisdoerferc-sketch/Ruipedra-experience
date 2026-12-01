import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { contacts, company } from "@/content/company";
import { materials } from "@/content/materials";
import { tr } from "@/content/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = ["materials", "projects", "production", "innovation", "about", "contact"] as const;

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const featured = materials.filter((m) => m.featured).slice(0, 6);

  return (
    <footer className="on-dark relative overflow-hidden bg-charcoal text-ivory">
      <div className="shell pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-3xl leading-tight md:text-[2.4rem]">{dict.footer.tagline}</p>
            <p className="mt-6 max-w-xs text-sm text-ivory/60">{company.legalName}</p>
          </div>

          <nav aria-label={dict.footer.navTitle} className="md:col-span-2 md:col-start-6">
            <h2 className="eyebrow text-ivory/50">{dict.footer.navTitle}</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV.map((k) => (
                <li key={k}>
                  <Link href={localePath(locale, `/${k}`)} className="link-underline">
                    {dict.nav[k]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="eyebrow text-ivory/50">{dict.footer.materialsTitle}</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {featured.map((m) => (
                <li key={m.slug}>
                  <Link href={localePath(locale, `/materials/${m.slug}`)} className="link-underline">
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-ivory/50">{dict.footer.contactTitle}</h2>
            <address className="mt-5 space-y-5 text-sm not-italic">
              {contacts.sites.map((s) => (
                <div key={s.id}>
                  <p className="text-ivory/50">{tr(s.label, locale)}</p>
                  <p className="mt-1 leading-relaxed">{s.address.join(", ")}</p>
                  <p className="mt-1">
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
              <p>
                <a href={`mailto:${contacts.email}`} className="link-underline">
                  {contacts.email}
                </a>
              </p>
            </address>
            <ul className="mt-6 flex gap-5 text-sm">
              {contacts.social.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental wordmark — the "slab" that closes every page */}
        <p
          aria-hidden
          className="mt-20 font-semibold leading-[0.8] tracking-[0.06em] text-ivory/[0.07] select-none md:mt-28"
          style={{ fontSize: "clamp(3.5rem, 17.5vw, 19rem)" }}
        >
          RUIPEDRA
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-ivory/15 pt-6 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {company.shortName} · {dict.footer.rights}
          </p>
          <p>{dict.footer.cofunding}</p>
          <div className="flex items-center gap-6">
            <span className="eyebrow border border-ivory/25 px-2 py-1 text-ivory/70">{dict.common.prototypeBadge}</span>
            <LanguageSwitcher locale={locale} label={dict.common.language} />
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-xs text-ivory/45">{dict.common.prototypeNotice}</p>
      </div>
    </footer>
  );
}
