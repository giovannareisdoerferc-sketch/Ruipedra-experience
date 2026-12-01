"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { LanguageLinks } from "./LanguageSwitcher";
import { EnquiryButton } from "./EnquiryButton";
import { Wordmark } from "./Wordmark";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Dictionary["common"];
  materialNames: Record<string, string>;
};

const NAV = ["materials", "projects", "production", "innovation", "about"] as const;

/**
 * The header reads the URL (usePathname). Under Cache Components that can
 * suspend, so a pathname-less version renders as the Suspense fallback.
 */
export function Header(props: Props) {
  return (
    <Suspense fallback={<HeaderView {...props} pathname={null} />}>
      <HeaderWithPath {...props} />
    </Suspense>
  );
}

function HeaderWithPath(props: Props) {
  const pathname = usePathname();
  return <HeaderView {...props} pathname={pathname} />;
}

function HeaderView({ locale, nav, common, materialNames, pathname }: Props & { pathname: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isHome = pathname === `/${locale}`;
  const overlay = isHome && !scrolled && !open;

  // Scroll state: solid background after the hero, hide on scroll down.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setHidden(y > 320 && y > last + 2);
        if (y < last - 2) setHidden(false);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu whenever the route is hidden (Activity) or changes.
  useLayoutEffect(() => () => setOpen(false), []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, Escape to close, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && menuRef.current) {
        const els = menuRef.current.querySelectorAll<HTMLElement>("a,button");
        const a = els[0];
        const b = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          b.focus();
        } else if (!e.shiftKey && document.activeElement === b) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const isActive = (key: string) => !!pathname?.startsWith(localePath(locale, `/${key}`));

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-700 ease-[var(--ease-stone)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          open
            ? "on-dark border-b border-ivory/10 bg-charcoal text-ivory"
            : overlay
              ? "on-dark border-b border-transparent bg-transparent text-ivory"
              : "border-b border-charcoal/10 bg-ivory/90 text-charcoal backdrop-blur-md",
        ].join(" ")}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
          <Link href={localePath(locale)} className="relative z-10 shrink-0" aria-label={`RUIPEDRA — ${nav.home}`}>
            <Wordmark />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map((key) => (
                <li key={key}>
                  <Link
                    href={localePath(locale, `/${key}`)}
                    aria-current={isActive(key) ? "page" : undefined}
                    className="link-underline text-[0.8125rem] tracking-[0.02em]"
                  >
                    {nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:block">
              <LanguageLinks locale={locale} label={common.language} pathname={pathname} />
            </div>
            <EnquiryButton locale={locale} common={common} materialNames={materialNames} light={overlay || open} />
            <Link
              href={localePath(locale, "/contact")}
              className={[
                "hidden items-center gap-2 border px-4 py-2.5 text-[0.75rem] font-medium tracking-[0.12em] uppercase transition-colors duration-500 md:inline-flex",
                overlay || open
                  ? "border-ivory/50 hover:bg-ivory hover:text-charcoal"
                  : "border-charcoal bg-charcoal text-ivory hover:bg-transparent hover:text-charcoal",
              ].join(" ")}
            >
              {common.contactCta}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? common.closeMenu : common.openMenu}
              className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label={common.menu}
        hidden={!open}
        className="on-dark fixed inset-0 z-40 overflow-y-auto bg-charcoal pt-20 text-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex min-h-full flex-col pb-10">
          <ul className="mt-6 border-t border-ivory/15">
            {[...NAV, "contact" as const].map((key, i) => (
              <li key={key} className="border-b border-ivory/15">
                <Link
                  href={localePath(locale, `/${key}`)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(key) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5 font-serif text-[2.4rem] leading-none aria-[current=page]:text-bronze-light"
                >
                  <span>{nav[key]}</span>
                  <span className="eyebrow text-ivory/50">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between pt-10">
            <LanguageLinks locale={locale} label={common.language} pathname={pathname} onNavigate={() => setOpen(false)} />
            <p className="eyebrow text-ivory/50">{common.prototypeBadge}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
