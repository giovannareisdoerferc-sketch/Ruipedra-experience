import Image from "next/image";
import { sectionMedia } from "@/content/media";
import { WordReveal } from "@/components/motion/WordReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * 07 — Closing statement. The image dissolves into charcoal so the
 * footer reads as a continuation of the same slab.
 */
export function FinalCta({
  title,
  text,
  cta,
  href,
  imageAlt,
}: {
  title: string;
  text: string;
  cta: string;
  href: string;
  imageAlt: string;
}) {
  return (
    <section aria-labelledby="final-title" className="on-dark relative isolate overflow-hidden bg-charcoal text-ivory">
      <div className="absolute inset-0 -z-10">
        <div data-parallax="8" className="absolute inset-x-0 -inset-y-[10%]">
          <Image
            src={sectionMedia.architecture}
            alt={imageAlt}
            fill
            sizes="100vw"
            className="object-cover [filter:saturate(0.5)_brightness(0.55)]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,28,26,0.35)_0%,rgba(29,28,26,0.55)_55%,#1d1c1a_100%)]" />
      </div>
      <div className="shell flex min-h-[90svh] flex-col justify-end pt-40 pb-20 md:pb-28">
        <WordReveal id="final-title" className="max-w-[14ch] font-serif text-display">
          {title}
        </WordReveal>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-reveal className="max-w-md text-lg text-ivory/80 md:text-xl">
            {text}
          </p>
          <div data-reveal>
            <ButtonLink href={href} variant="light">
              {cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
