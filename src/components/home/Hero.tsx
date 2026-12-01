"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { heroMedia } from "@/content/media";

type Props = {
  eyebrow: string;
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  caption: string;
  scrollLabel: string;
  imageAlt: string;
};

/**
 * Cinematic hero. Uses a local video when `heroMedia.video` is set
 * (public/videos/), otherwise a graded still with a slow push-in.
 */
export function Hero({ eyebrow, subtitle, primary, secondary, caption, scrollLabel, imageAlt }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-hero-media]", { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: "power2.out" }, 0)
          .fromTo("[data-hero-veil]", { opacity: 1 }, { opacity: 0, duration: 1.6, ease: "power2.inOut" }, 0)
          .fromTo("[data-hero-word]", { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.5, stagger: 0.09 }, 0.35)
          .fromTo(
            "[data-hero-fade]",
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "power3.out" },
            0.9,
          )
          .fromTo("[data-hero-line]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 0.7);

        // Leaving the hero: the image drifts and the title lifts — scrubbed, no pinning.
        gsap.to("[data-hero-media-wrap]", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-title]", {
          yPercent: -18,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[640px] h-[100svh] flex-col overflow-hidden bg-ink text-ivory"
    >
      {/* Media */}
      <div data-hero-media-wrap className="absolute inset-0 -z-10">
        <div data-hero-media className="absolute inset-0">
          {heroMedia.video ? (
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroMedia.poster}
              aria-hidden
            >
              <source src={heroMedia.video} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={heroMedia.poster}
              alt={imageAlt}
              fill
              priority
              quality={80}
              sizes="100vw"
              className="object-cover object-[50%_30%] [filter:saturate(0.55)_brightness(0.72)_contrast(1.05)]"
            />
          )}
        </div>
        {/* Contrast only where text sits */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,17,16,0.55)_0%,rgba(18,17,16,0)_22%,rgba(18,17,16,0)_45%,rgba(18,17,16,0.82)_100%)]" />
        <div data-hero-veil className="absolute inset-0 bg-ink opacity-0" />
      </div>

      <div className="shell flex flex-1 flex-col pt-28 pb-8 md:pt-32 md:pb-10">
        <p data-hero-fade className="eyebrow text-ivory/80">
          {eyebrow}
        </p>

        <div className="mt-auto">
          <h1
            id="hero-title"
            data-hero-title
            className="font-serif text-display text-ivory mix-blend-screen"
            aria-label="The Nature of Stone."
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-word className="inline-block">
                The Nature
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pl-[12vw] md:pl-[22vw]">
              <span data-hero-word className="inline-block italic">
                of Stone.
              </span>
            </span>
          </h1>

          <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
            <p data-hero-fade className="max-w-md text-lg leading-snug text-ivory/85 md:col-span-5 md:text-xl">
              {subtitle}
            </p>
            <div data-hero-fade className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
              <ButtonLink href={primary.href} variant="light">
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="outline-light">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>

          <div className="mt-10 flex items-end justify-between gap-6 md:mt-14">
            <div className="flex items-center gap-4">
              <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-ivory/25">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_var(--ease-stone)_infinite] bg-ivory" />
              </span>
              <span data-hero-fade className="eyebrow text-ivory/70">
                {scrollLabel}
              </span>
            </div>
            <p data-hero-fade className="max-w-[18rem] text-right text-[0.7rem] leading-snug text-ivory/55">
              {caption}
            </p>
          </div>
          <div data-hero-line aria-hidden className="mt-5 h-px origin-left bg-ivory/25" />
        </div>
      </div>
    </section>
  );
}
