"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

type Stage = { title: string; text: string; image: string; alt: string; caption: string };

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  note: string;
  stages: Stage[];
};

/**
 * 03 — From quarry to architecture.
 * Desktop (motion allowed): pinned horizontal sequence scrubbed by scroll —
 * native scrolling is never hijacked, the section simply translates.
 * Mobile / reduced motion: a plain vertical sequence.
 */
export function Journey({ index, eyebrow, title, note, stages }: Props) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.desktop, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
        // Images drift inside their frames as panels cross the screen.
        gsap.utils.toArray<HTMLElement>("[data-journey-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="journey-title"
      className="on-dark relative overflow-hidden bg-charcoal text-ivory hz:h-[100svh]"
    >
      <div ref={track} className="flex flex-col hz:h-full hz:w-max hz:flex-row hz:items-stretch">
        {/* Intro panel */}
        <div className="shell flex shrink-0 flex-col justify-between pt-24 pb-14 hz:w-[42vw] hz:max-w-none hz:pt-32 hz:pb-14 hz:pr-[4vw]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-bronze-light">
              <span>{index}</span>
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              <span>{eyebrow}</span>
            </p>
            <h2 id="journey-title" className="mt-6 font-serif text-headline text-balance">
              {title}
            </h2>
          </div>
          <p className="mt-10 max-w-sm text-xs leading-relaxed text-ivory/50">{note}</p>
        </div>

        {stages.map((s, i) => (
          <article
            key={s.title}
            className="shell flex shrink-0 flex-col gap-6 pb-16 hz:w-[58vw] hz:max-w-none hz:flex-row hz:items-end hz:gap-10 hz:px-[3vw] hz:pt-28 hz:pb-14"
          >
            <figure className="relative h-[52vh] min-h-[300px] overflow-hidden bg-graphite hz:h-full hz:w-[60%]">
              <div data-journey-img className="absolute inset-y-0 -inset-x-[10%]">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover [filter:saturate(0.8)]"
                />
              </div>
              <figcaption className="absolute bottom-3 left-3 bg-charcoal/70 px-2 py-1 text-[0.65rem] text-ivory/75 backdrop-blur-sm">
                {s.caption}
              </figcaption>
            </figure>
            <div className="hz:w-[40%] hz:pb-2">
              <p className="font-serif text-[5.5rem] leading-none text-bronze-light/90 hz:text-[8rem]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-serif text-title">{s.title}</h3>
              <p className="mt-4 max-w-sm leading-relaxed text-ivory/70">{s.text}</p>
            </div>
          </article>
        ))}
        <div aria-hidden className="hidden shrink-0 hz:block hz:w-[6vw]" />
      </div>

      {/* Progress */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-px bg-ivory/15 hz:block">
        <div ref={bar} className="h-full origin-left bg-bronze-light" />
      </div>
    </section>
  );
}
