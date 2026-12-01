"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { localeLabels, locales, type Locale } from "@/i18n/config";

type Props = { locale: Locale; label: string; onNavigate?: () => void };

/** Locale links that keep the current page; falls back to locale roots while the URL is unknown. */
export function LanguageSwitcher(props: Props) {
  return (
    <Suspense fallback={<LanguageLinks {...props} pathname={null} />}>
      <WithPath {...props} />
    </Suspense>
  );
}

function WithPath(props: Props) {
  return <LanguageLinks {...props} pathname={usePathname()} />;
}

export function LanguageLinks({ locale, label, onNavigate, pathname }: Props & { pathname: string | null }) {
  const rest = pathname ? pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "") : "";

  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1 font-mono text-[0.6875rem] tracking-[0.14em]">
        {locales.map((l, i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden className="opacity-30">
                /
              </span>
            )}
            <Link
              href={`/${l}${rest}`}
              hrefLang={localeLabels[l].htmlLang}
              lang={localeLabels[l].htmlLang}
              aria-current={l === locale ? "true" : undefined}
              aria-label={localeLabels[l].long}
              onClick={onNavigate}
              className="inline-flex min-h-8 min-w-8 items-center justify-center opacity-55 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:underline aria-[current=true]:underline-offset-4"
            >
              {localeLabels[l].short}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
