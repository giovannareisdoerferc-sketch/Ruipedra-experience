"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  application: string;
  orientation: "landscape" | "portrait";
};

type Labels = {
  all: string;
  applications: Record<string, string>;
  observed: string;
  projectTitle: string;
  location: string;
  material: string;
  validation: string;
  filterLabel: string;
};

/** Editorial portfolio grid with application filter. Captions stay unverified. */
export function ProjectsGallery({ items, labels }: { items: GalleryItem[]; labels: Labels }) {
  const [filter, setFilter] = useState<string>("all");
  const list = useRef<HTMLUListElement>(null);
  const apps = useMemo(() => [...new Set(items.map((i) => i.application))], [items]);
  const shown = filter === "all" ? items : items.filter((i) => i.application === filter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        gsap.fromTo("li", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, ease: "power3.out" });
      });
      return () => mm.revert();
    },
    { scope: list, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <div>
      <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2 border-y border-charcoal/15 py-4">
        {["all", ...apps].map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={filter === a}
            onClick={() => setFilter(a)}
            className="min-h-10 border border-charcoal/20 px-4 text-[0.72rem] tracking-[0.14em] uppercase transition-colors hover:border-charcoal aria-pressed:border-charcoal aria-pressed:bg-charcoal aria-pressed:text-ivory"
          >
            {a === "all" ? labels.all : labels.applications[a]}
          </button>
        ))}
      </div>

      <ul ref={list} className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-12">
        {shown.map((item) => (
          <li key={item.id} className="break-inside-avoid">
            <figure className="group">
              <div
                className={`zoom-frame relative bg-sand ${item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 bg-ivory/90 px-2 py-1 font-mono text-[0.6rem] tracking-[0.14em] text-charcoal">
                  {item.id}
                </span>
              </div>
              <figcaption className="mt-4">
                <p className="eyebrow text-stone">
                  {labels.applications[item.application]} · {labels.observed}
                </p>
                <dl className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10 text-sm">
                  {[labels.projectTitle, labels.location, labels.material].map((k) => (
                    <div key={k} className="flex items-center justify-between gap-3 py-2">
                      <dt className="text-stone">{k}</dt>
                      <dd className="validate-tag">{labels.validation}</dd>
                    </div>
                  ))}
                </dl>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
