"use client";

import { Check, Plus } from "lucide-react";
import { enquiryStore, useEnquiry } from "@/lib/enquiry-store";

/** Adds/removes a material from the session-only enquiry list. */
export function SaveToEnquiry({
  slug,
  label,
  savedLabel,
  note,
  dark = false,
}: {
  slug: string;
  label: string;
  savedLabel: string;
  note: string;
  dark?: boolean;
}) {
  const items = useEnquiry();
  const saved = items.includes(slug);
  return (
    <div>
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => enquiryStore.toggle(slug)}
        className={[
          "inline-flex min-h-12 items-center gap-3 border px-6 text-[0.75rem] font-medium tracking-[0.16em] uppercase transition-colors duration-500",
          dark
            ? saved
              ? "border-ivory bg-ivory text-charcoal"
              : "border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal"
            : saved
              ? "border-charcoal bg-charcoal text-ivory"
              : "border-charcoal/60 text-charcoal hover:bg-charcoal hover:text-ivory",
        ].join(" ")}
      >
        {saved ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
        {saved ? savedLabel : label}
      </button>
      <p className={`mt-2 text-[0.7rem] ${dark ? "text-ivory/50" : "text-stone"}`} aria-live="polite">
        {note}
      </p>
    </div>
  );
}
