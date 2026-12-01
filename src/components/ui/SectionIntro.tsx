import { WordReveal } from "@/components/motion/WordReveal";

/** Numbered editorial section opener: index · eyebrow, serif headline, lead. */
export function SectionIntro({
  index,
  eyebrow,
  title,
  lead,
  dark = false,
  as: Tag = "h2",
  className = "",
  id,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <div className={className}>
      <p className={`eyebrow flex items-center gap-3 ${dark ? "text-bronze-light" : "text-bronze"}`}>
        {index && <span>{index}</span>}
        {index && <span aria-hidden className="h-px w-8 bg-current opacity-60" />}
        <span>{eyebrow}</span>
      </p>
      <WordReveal as={Tag} id={id} className="mt-6 font-serif text-headline text-balance">
        {title}
      </WordReveal>
      {lead && (
        <p
          data-reveal
          className={`mt-7 max-w-xl text-base leading-relaxed md:text-lg ${dark ? "text-ivory/70" : "text-stone"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
