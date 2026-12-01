import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { fundedProjects } from "@/content/company";
import { tr } from "@/content/types";
import { WordReveal } from "@/components/motion/WordReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** 06 — Innovation & sustainability: Smart Stones (verified project sheet). */
export function InnovationPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.innovation;
  const smart = fundedProjects[0];

  return (
    <section
      aria-labelledby="innovation-title"
      className="on-dark relative isolate overflow-hidden bg-ink py-24 text-ivory md:py-40"
    >
      {/* Texture field: the stone itself, barely there */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.16] mix-blend-luminosity">
        <div data-parallax="10" className="absolute inset-x-0 -inset-y-[12%]">
          <Image src="/images/materials/atlantico-cinza-closeup.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </div>

      <div className="shell grid gap-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-bronze-light">
            <span>{t.index}</span>
            <span aria-hidden className="h-px w-8 bg-current opacity-60" />
            <span>{t.eyebrow}</span>
          </p>
          <WordReveal id="innovation-title" className="mt-6 font-serif text-display">
            {t.title}
          </WordReveal>
          <p data-reveal className="mt-4 font-serif text-2xl text-ivory/80 italic md:text-3xl">
            {t.subtitle}
          </p>
          <p data-reveal className="mt-10 max-w-lg leading-relaxed text-ivory/70">
            {t.lead}
          </p>
          <dl data-reveal className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-ivory/15 pt-6">
            <div>
              <dt className="eyebrow text-ivory/55">{t.euSupport}</dt>
              <dd className="mt-2 font-serif text-3xl">{smart.euSupport}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ivory/55">{t.eligibleCost}</dt>
              <dd className="mt-2 font-serif text-3xl">{smart.eligibleCost}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[0.7rem] text-ivory/45">
            {dict.common.source}: {smart.code}
          </p>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-24">
          <ol className="border-t border-ivory/15">
            {tr(smart.summary, locale).map((line, i) => (
              <li key={line} data-reveal className="flex gap-6 border-b border-ivory/15 py-7">
                <span className="eyebrow pt-1 text-bronze-light">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-lg leading-snug text-ivory/85">{line}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-10">
            <ButtonLink href={localePath(locale, "/innovation")} variant="outline-light">
              {t.cta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
