"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Box } from "lucide-react";

export type ShowcaseTexture = { slug: string; name: string; src: string };

type Labels = {
  load: string;
  loading: string;
  unavailable: string;
  hint: string;
  switchLabel: string;
  reset: string;
  prototype: string;
};

// Three.js / R3F are only downloaded when the viewer is actually needed.
const StoneViewer = dynamic(() => import("./StoneViewer"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * 3D material demonstrator with progressive enhancement:
 *  - no WebGL → static texture close-up (catalogue never depends on WebGL)
 *  - small / touch screens → static image + explicit "View in 3D" button
 *  - desktop → loads automatically when scrolled near
 */
export function StoneShowcase({
  textures,
  initial,
  fallback,
  fallbackAlt,
  labels,
}: {
  textures: ShowcaseTexture[];
  initial: string;
  fallback: string;
  fallbackAlt: string;
  labels: Labels;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [support, setSupport] = useState<"unknown" | "yes" | "no">("unknown");
  const [active, setActive] = useState(false);
  const [current, setCurrent] = useState(initial);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const ok = hasWebGL();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- feature detection runs client-side only
    setSupport(ok ? "yes" : "no");
    if (!ok) return;
    const auto = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    if (!auto || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="relative aspect-[4/5] overflow-hidden bg-ink sm:aspect-[16/10] lg:aspect-[16/9]">
        {active ? (
          <StoneViewer key={resetKey} textureUrl={textures.find((t) => t.slug === current)?.src ?? textures[0].src} loadingLabel={labels.loading} />
        ) : (
          <>
            <Image src={fallback} alt={fallbackAlt} fill sizes="100vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/35 p-6 text-center">
              {support === "no" ? (
                <p className="max-w-xs text-sm text-ivory/80">{labels.unavailable}</p>
              ) : (
                <button
                  type="button"
                  onClick={() => setActive(true)}
                  disabled={support === "unknown"}
                  className="inline-flex min-h-12 items-center gap-3 bg-ivory px-6 text-[0.75rem] font-medium tracking-[0.16em] text-charcoal uppercase transition-colors hover:bg-limestone disabled:opacity-60"
                >
                  <Box className="size-4" aria-hidden strokeWidth={1.5} />
                  {labels.load}
                </button>
              )}
            </div>
          </>
        )}
        <p className="pointer-events-none absolute top-4 left-4 validate-tag !border-ivory/40 bg-ink/50 !text-ivory/85 backdrop-blur-sm">
          {labels.prototype}
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="eyebrow mb-3 w-full text-ivory/55 md:mb-0 md:mr-4 md:w-auto md:float-left">
            {labels.switchLabel}
          </legend>
          {textures.map((t) => (
            <label key={t.slug} className="cursor-pointer" title={t.name}>
              <input
                type="radio"
                name="stone-texture"
                value={t.slug}
                checked={current === t.slug}
                onChange={() => {
                  setCurrent(t.slug);
                  if (support === "yes") setActive(true);
                }}
                className="peer sr-only"
              />
              <span className="relative block size-10 overflow-hidden border border-ivory/20 transition peer-checked:border-ivory peer-checked:ring-1 peer-checked:ring-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze-light">
                <Image src={t.src} alt="" fill sizes="40px" className="object-cover" />
              </span>
              <span className="sr-only">{t.name}</span>
            </label>
          ))}
        </fieldset>
        <div className="flex items-center gap-6">
          <p className="text-xs text-ivory/55">{labels.hint}</p>
          {active && (
            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              className="text-[0.72rem] tracking-[0.14em] text-ivory uppercase underline-offset-4 hover:underline"
            >
              {labels.reset}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
