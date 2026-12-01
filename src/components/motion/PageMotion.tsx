"use client";

import { useRef } from "react";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Page-level motion controller — render it as the LAST child of a page.
 * Animates declarative hooks rendered by server components:
 *   [data-words]        heading split into [data-word] masks
 *   [data-reveal]       fade + rise
 *   [data-reveal-image] clip-path unveil
 *   [data-parallax]     scrubbed vertical drift (value = strength in %)
 * All tweens are created inside a gsap.context (useGSAP) and reverted on
 * unmount — and when Next hides the route with <Activity>.
 */
export function PageMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      // Scope = the page container this marker is rendered in. Because the
      // marker is the page's last child, its effect runs only after the whole
      // page boundary has hydrated (PPR streams pages in their own boundary).
      const root = ref.current?.parentElement;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION.ok, () => {
        root.querySelectorAll<HTMLElement>("[data-words]").forEach((group) => {
          const words = group.querySelectorAll("[data-word]");
          gsap.fromTo(
            words,
            { yPercent: 110, y: 0 },
            {
              yPercent: 0,
              y: 0,
              duration: 1.15,
              ease: "expo.out",
              stagger: 0.055,
              scrollTrigger: { trigger: group, start: "top 90%", once: true },
            },
          );
        });

        ScrollTrigger.batch(root.querySelectorAll<HTMLElement>("[data-reveal]"), {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { autoAlpha: 0, y: 28 },
              { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.08, overwrite: true },
            ),
        });

        root.querySelectorAll<HTMLElement>("[data-reveal-image]").forEach((el) => {
          const img = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          tl.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" },
          );
          if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
        });

        // Frames that open from an inset to full bleed as they cross the viewport.
        root.querySelectorAll<HTMLElement>("[data-expand]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(9% 12% 9% 12%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 90%", end: "center 55%", scrub: 0.6 },
            },
          );
        });

        root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax || 8);
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });

      // Layout can shift once web fonts are applied.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { scope: ref },
  );

  return <span ref={ref} hidden />;
}
