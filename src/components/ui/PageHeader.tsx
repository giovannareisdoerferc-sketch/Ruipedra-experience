import { WordReveal } from "@/components/motion/WordReveal";

/** Editorial page opener for inner pages (light, below the fixed header). */
export function PageHeader({
  eyebrow,
  title,
  lead,
  aside,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="shell pt-32 pb-14 md:pt-44 md:pb-20">
      <p className="eyebrow text-bronze">{eyebrow}</p>
      <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-end">
        <WordReveal as="h1" className="font-serif text-headline text-balance md:col-span-8">
          {title}
        </WordReveal>
        {aside && <div className="md:col-span-4 md:justify-self-end">{aside}</div>}
      </div>
      {lead && (
        <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
          {lead}
        </p>
      )}
    </header>
  );
}
