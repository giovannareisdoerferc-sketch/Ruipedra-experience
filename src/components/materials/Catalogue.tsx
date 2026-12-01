"use client";

import { useMemo, useRef, useState, useId } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { MaterialCard, type MaterialCardData } from "./MaterialCard";

export type CatalogueItem = MaterialCardData & {
  name: string;
  quarry: string;
  featured: boolean;
  facets: {
    category: string[];
    quarry: string[];
    colour: string[];
    grain: string[];
    finish: string[];
    application: string[];
  };
  searchText: string;
};

type FacetKey = keyof CatalogueItem["facets"];

export type CatalogueLabels = {
  searchLabel: string;
  searchPlaceholder: string;
  filters: string;
  showFilters: string;
  hideFilters: string;
  clearFilters: string;
  sortLabel: string;
  sortFeatured: string;
  sortAZ: string;
  sortZA: string;
  sortQuarry: string;
  results: string;
  result: string;
  noResults: string;
  noImage: string;
  filterUnavailable: string;
  facetTitles: Record<FacetKey, string>;
  /** option value -> display label, per facet */
  optionLabels: Record<FacetKey, Record<string, string>>;
};

type Sort = "featured" | "az" | "za" | "quarry";

const FACETS: FacetKey[] = ["category", "quarry", "colour", "grain", "finish", "application"];

/**
 * Client-side material discovery: search, facet filters, sort.
 * A facet with no data across the catalogue is rendered disabled
 * (e.g. finishes, until the company validates them) and activates
 * automatically once the data model is populated.
 */
export function Catalogue({ items, labels }: { items: CatalogueItem[]; labels: CatalogueLabels }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Record<FacetKey, string[]>>({
    category: [],
    quarry: [],
    colour: [],
    grain: [],
    finish: [],
    application: [],
  });
  const [sort, setSort] = useState<Sort>("featured");
  const [panelOpen, setPanelOpen] = useState(false);
  const grid = useRef<HTMLUListElement>(null);
  const uid = useId();

  /** All options per facet with total counts, in label order. */
  const options = useMemo(() => {
    const out = {} as Record<FacetKey, { value: string; label: string }[]>;
    for (const f of FACETS) {
      const values = new Set(items.flatMap((i) => i.facets[f]));
      const known = Object.keys(labels.optionLabels[f]);
      const ordered = [...known.filter((k) => values.has(k)), ...[...values].filter((v) => !known.includes(v))];
      out[f] = ordered.map((v) => ({ value: v, label: labels.optionLabels[f][v] ?? v }));
    }
    return out;
  }, [items, labels.optionLabels]);

  const matches = (item: CatalogueItem, skip?: FacetKey) => {
    const q = query.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    if (q && !item.searchText.includes(q)) return false;
    return FACETS.every(
      (f) => f === skip || selected[f].length === 0 || selected[f].some((v) => item.facets[f].includes(v)),
    );
  };

  const results = useMemo(() => {
    const filtered = items.filter((i) => matches(i));
    const byName = (a: CatalogueItem, b: CatalogueItem) => a.name.localeCompare(b.name, "pt");
    return [...filtered].sort((a, b) => {
      if (sort === "az") return byName(a, b);
      if (sort === "za") return byName(b, a);
      if (sort === "quarry") return a.quarry.localeCompare(b.quarry, "pt") || byName(a, b);
      return Number(b.featured) - Number(a.featured) || Number(!!b.image) - Number(!!a.image);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, query, selected, sort]);

  const activeCount = FACETS.reduce((n, f) => n + selected[f].length, 0) + (query ? 1 : 0);

  const toggle = (f: FacetKey, v: string) =>
    setSelected((s) => ({ ...s, [f]: s[f].includes(v) ? s[f].filter((x) => x !== v) : [...s[f], v] }));

  const clear = () => {
    setQuery("");
    setSelected({ category: [], quarry: [], colour: [], grain: [], finish: [], application: [] });
  };

  // Soft re-entry of the result grid whenever the result set changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        gsap.fromTo(
          "li",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.04, ease: "power3.out", overwrite: true },
        );
      });
      return () => mm.revert();
    },
    { scope: grid, dependencies: [results.map((r) => r.slug).join("|")], revertOnUpdate: true },
  );

  const countLabel = results.length === 1 ? labels.result : labels.results.replace("{n}", String(results.length));

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-y border-charcoal/15 py-4 sm:flex-row sm:items-center lg:col-span-12">
        <label htmlFor={`${uid}-q`} className="sr-only">
          {labels.searchLabel}
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-stone" aria-hidden />
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="h-12 w-full bg-transparent pl-7 text-base outline-none placeholder:text-stone/80 focus-visible:outline-none"
            autoComplete="off"
          />
        </div>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <button
            type="button"
            onClick={() => setPanelOpen((o) => !o)}
            aria-expanded={panelOpen}
            aria-controls={`${uid}-filters`}
            className="inline-flex h-11 items-center gap-2 border border-charcoal/25 px-4 text-[0.72rem] tracking-[0.14em] uppercase lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            {panelOpen ? labels.hideFilters : labels.showFilters}
            {activeCount > 0 && <span className="font-mono">({activeCount})</span>}
          </button>
          <label className="flex items-center gap-3 text-[0.72rem] tracking-[0.14em] uppercase">
            <span className="text-stone">{labels.sortLabel}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 cursor-pointer border border-charcoal/25 bg-transparent px-3 text-[0.8rem] tracking-normal normal-case"
            >
              <option value="featured">{labels.sortFeatured}</option>
              <option value="az">{labels.sortAZ}</option>
              <option value="za">{labels.sortZA}</option>
              <option value="quarry">{labels.sortQuarry}</option>
            </select>
          </label>
        </div>
      </div>

      {/* Filters */}
      <aside
        id={`${uid}-filters`}
        aria-label={labels.filters}
        className={`${panelOpen ? "block" : "hidden"} lg:col-span-3 lg:block`}
      >
        <div className="space-y-9 lg:sticky lg:top-28">
          {FACETS.map((f) => {
            const opts = options[f];
            const disabled = opts.length === 0;
            return (
              <fieldset key={f} disabled={disabled} className="group/fs">
                <legend className="eyebrow mb-4 text-stone">{labels.facetTitles[f]}</legend>
                {disabled ? (
                  <p className="validate-tag">{labels.filterUnavailable}</p>
                ) : (
                  <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                    {opts.map((o) => {
                      const checked = selected[f].includes(o.value);
                      const count = items.filter((i) => matches(i, f) && i.facets[f].includes(o.value)).length;
                      const id = `${uid}-${f}-${o.value}`;
                      return (
                        <li key={o.value}>
                          <input
                            id={id}
                            type="checkbox"
                            className="peer sr-only"
                            checked={checked}
                            onChange={() => toggle(f, o.value)}
                          />
                          <label
                            htmlFor={id}
                            className="flex min-h-10 cursor-pointer items-center justify-between gap-4 border border-charcoal/15 px-3 text-sm transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze hover:border-charcoal/50 lg:border-0 lg:border-b lg:border-charcoal/10 lg:px-0 lg:peer-checked:bg-transparent lg:peer-checked:text-charcoal"
                          >
                            <span className="flex items-center gap-3">
                              <span
                                aria-hidden
                                className={`hidden size-3 border border-charcoal/40 lg:inline-block ${checked ? "bg-charcoal" : ""}`}
                              />
                              {o.label}
                            </span>
                            <span className="font-mono text-xs opacity-60">{count}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </fieldset>
            );
          })}
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-2 text-[0.72rem] tracking-[0.14em] uppercase underline-offset-4 hover:underline"
            >
              <X className="size-3.5" aria-hidden />
              {labels.clearFilters}
            </button>
          )}
        </div>
      </aside>

      {/* Results */}
      <div className="lg:col-span-9">
        <p className="eyebrow mb-8 text-stone" role="status" aria-live="polite">
          {countLabel}
        </p>
        {results.length === 0 ? (
          <div className="border border-dashed border-charcoal/25 p-10 text-center">
            <p className="font-serif text-2xl">{labels.noResults}</p>
            <button
              type="button"
              onClick={clear}
              className="mt-6 text-[0.72rem] tracking-[0.14em] uppercase underline underline-offset-4"
            >
              {labels.clearFilters}
            </button>
          </div>
        ) : (
          <ul ref={grid} className="grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((item, i) => (
              <li key={item.slug}>
                <MaterialCard
                  data={item}
                  aspect="aspect-[4/5]"
                  noImageLabel={labels.noImage}
                  reveal={false}
                  headingLevel="h2"
                  priority={i < 3}
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
