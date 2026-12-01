import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { company, quarries } from "@/content/company";
import { sectionMedia } from "@/content/media";
import { WordReveal } from "@/components/motion/WordReveal";
import { ValidationTag } from "@/components/ui/ValidationTag";

/** 01 — The origin: scale of the landscape, geological layers, scrubbed reveal. */
export function Origin({ t, common }: { t: Dictionary["home"]["origin"]; common: Dictionary["common"] }) {
  const districts = new Set(quarries.map((q) => q.district)).size;
  const layers = [
    { src: "/images/materials/moca-creme-grao-grosso-closeup.webp", speed: 14, name: "Moca Creme" },
    { src: "/images/materials/moleanos-creme-closeup.webp", speed: 6, name: "Moleanos Creme" },
    { src: "/images/materials/atlantico-azul-closeup.webp", speed: 18, name: "Atlântico Azul" },
  ];

  return (
    <section aria-labelledby="origin-title" className="relative bg-ivory pt-28 pb-24 md:pt-44 md:pb-36">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="eyebrow flex items-center gap-3 text-bronze md:col-span-3">
            <span>{t.index}</span>
            <span aria-hidden className="h-px w-8 bg-current opacity-60" />
            <span>{t.eyebrow}</span>
          </p>
          <div className="md:col-span-9">
            <WordReveal id="origin-title" className="font-serif text-headline text-balance">
              {t.title}
            </WordReveal>
            <p data-reveal className="mt-10 max-w-2xl text-xl leading-snug text-graphite md:text-2xl">
              {t.lead}
            </p>
          </div>
        </div>
      </div>

      {/* Landscape opening to full bleed */}
      <figure className="mt-16 md:mt-24">
        <div data-expand className="relative h-[62vh] min-h-[380px] overflow-hidden md:h-[86vh]">
          <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
            <Image
              src={sectionMedia.facility}
              alt={t.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-[60%_20%]"
            />
          </div>
        </div>
        <figcaption className="shell mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone">
          <span>{t.imageAlt}</span>
          <ValidationTag>{t.quarryImageNote}</ValidationTag>
        </figcaption>
      </figure>

      <div className="shell mt-24 grid gap-16 md:mt-36 md:grid-cols-12">
        <div className="md:col-span-5">
          <p data-reveal className="max-w-md font-serif text-[1.9rem] leading-[1.15] text-charcoal md:text-[2.4rem]">
            {t.body}
          </p>
          <dl className="mt-14 grid grid-cols-3 border-t border-charcoal/15">
            {[
              { k: t.quarriesLabel, v: String(company.quarriesCount) },
              { k: t.districtsLabel, v: String(districts) },
              { k: t.foundedLabel, v: String(company.founded) },
            ].map((s) => (
              <div key={s.k} data-reveal className="border-r border-charcoal/15 pt-5 pr-4 pl-4 first:pl-0 last:border-r-0">
                <dt className="eyebrow text-stone">{s.k}</dt>
                <dd className="mt-3 font-serif text-5xl leading-none md:text-6xl">{s.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.7rem] text-stone">
            {common.source}: {common.sourceSite}
          </p>
        </div>

        {/* Geological layers — macro crops of the company's stone photographs */}
        <div className="grid grid-cols-3 gap-3 md:col-span-6 md:col-start-7 md:gap-5">
          {layers.map((l, i) => (
            <figure key={l.src} className={i === 1 ? "mt-16 md:mt-28" : i === 2 ? "mt-6 md:mt-10" : ""}>
              <div className="relative aspect-[3/5] overflow-hidden bg-limestone">
                <div data-parallax={l.speed} className="absolute inset-x-0 -inset-y-[20%]">
                  <Image src={l.src} alt="" fill sizes="(min-width: 768px) 16vw, 33vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="eyebrow mt-3 text-stone">{l.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
