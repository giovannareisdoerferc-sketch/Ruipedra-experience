import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type MaterialCardData = {
  slug: string;
  name: string;
  href: string;
  eyebrow: string;
  excerpt?: string;
  image: { src: string; alt: string } | null;
  index?: string;
};

/**
 * Material card shared by the homepage collection and the catalogue.
 * Pure presentational (usable from server and client components).
 */
export function MaterialCard({
  data,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  noImageLabel,
  reveal = true,
  headingLevel = "h3",
  priority = false,
}: {
  data: MaterialCardData;
  aspect?: string;
  sizes?: string;
  noImageLabel: string;
  reveal?: boolean;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}) {
  const H = headingLevel;
  return (
    <Link href={data.href} className="group block" data-reveal={reveal ? "" : undefined}>
      <div className={`zoom-frame relative ${aspect} bg-limestone`}>
        {data.image ? (
          <Image src={data.image.src} alt={data.image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-end bg-[repeating-linear-gradient(135deg,var(--color-bone)_0_1px,transparent_1px_14px)] p-5">
            <span className="validate-tag">{noImageLabel}</span>
          </div>
        )}
        <span className="absolute top-4 right-4 flex size-10 translate-y-2 items-center justify-center bg-ivory text-charcoal opacity-0 transition-all duration-500 ease-[var(--ease-stone)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden strokeWidth={1.5} />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-stone">{data.eyebrow}</p>
          <H className="mt-2 font-serif text-[1.85rem] leading-[1.02] transition-colors group-hover:text-bronze">
            {data.name}
          </H>
        </div>
        {data.index && <span className="eyebrow pt-0.5 text-stone">{data.index}</span>}
      </div>
      {data.excerpt && <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">{data.excerpt}</p>}
    </Link>
  );
}
