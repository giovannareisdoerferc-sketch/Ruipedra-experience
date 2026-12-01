"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Layers, X } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { enquiryStore, useEnquiry } from "@/lib/enquiry-store";

type Props = {
  locale: Locale;
  common: Dictionary["common"];
  materialNames: Record<string, string>;
  light: boolean;
};

/** Header access to the prototype enquiry list (session only). */
export function EnquiryButton({ locale, common, materialNames, light }: Props) {
  const items = useEnquiry();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="enquiry-panel"
        aria-label={`${common.enquiryList} (${items.length})`}
        className="relative inline-flex size-11 items-center justify-center"
      >
        <Layers className="size-[1.15rem]" aria-hidden strokeWidth={1.5} />
        {items.length > 0 && (
          <span
            className={[
              "absolute top-1.5 right-1 flex size-[1.05rem] items-center justify-center rounded-full font-mono text-[0.6rem]",
              light ? "bg-ivory text-charcoal" : "bg-bronze text-ivory",
            ].join(" ")}
          >
            {items.length}
          </span>
        )}
      </button>

      {open && (
        <div
          id="enquiry-panel"
          role="region"
          aria-label={common.enquiryList}
          className="absolute top-full right-0 mt-3 w-[min(22rem,calc(100vw-2rem))] border border-charcoal/10 bg-ivory p-5 text-charcoal shadow-[0_24px_60px_-20px_rgba(18,17,16,0.35)]"
        >
          <div className="flex items-center justify-between">
            <p className="eyebrow text-stone">{common.enquiryList}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={common.closeMenu}
              className="-mr-2 inline-flex size-9 items-center justify-center"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          {items.length === 0 ? (
            <p className="mt-4 text-sm text-stone">{common.enquiryEmpty}</p>
          ) : (
            <ul className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {items.map((slug) => (
                <li key={slug} className="flex items-center justify-between gap-3 py-3">
                  <Link
                    href={localePath(locale, `/materials/${slug}`)}
                    onClick={() => setOpen(false)}
                    className="font-serif text-lg leading-tight hover:text-bronze"
                  >
                    {materialNames[slug] ?? slug}
                  </Link>
                  <button
                    type="button"
                    onClick={() => enquiryStore.remove(slug)}
                    className="text-[0.7rem] tracking-[0.12em] text-stone uppercase underline-offset-4 hover:underline"
                  >
                    {common.remove}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[0.7rem] text-stone">{common.enquirySessionNote}</p>
          {items.length > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <Link
                href={localePath(locale, "/contact")}
                onClick={() => setOpen(false)}
                className="flex-1 bg-charcoal px-4 py-3 text-center text-[0.72rem] font-medium tracking-[0.14em] text-ivory uppercase hover:bg-graphite"
              >
                {common.enquiryGoToContact}
              </Link>
              <button
                type="button"
                onClick={() => enquiryStore.clear()}
                className="px-2 py-3 text-[0.72rem] tracking-[0.12em] text-stone uppercase hover:text-charcoal"
              >
                {common.enquiryClear}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
