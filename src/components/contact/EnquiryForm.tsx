"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/pt";
import { enquiryStore } from "@/lib/enquiry-store";
import {
  activeSubmitter,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryPayload,
  type EnquiryType,
} from "@/lib/enquiry/submit";

type Props = {
  t: Dictionary["contact"]["form"];
  locale: string;
  materials: { slug: string; name: string }[];
};

const EMPTY = (locale: string): EnquiryPayload => ({
  name: "",
  company: "",
  email: "",
  country: "",
  enquiryType: "",
  materials: [],
  description: "",
  quantity: "",
  consent: false,
  locale,
});

export function EnquiryForm({ t, locale, materials }: Props) {
  const uid = useId();
  const [data, setData] = useState<EnquiryPayload>(() => EMPTY(locale));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [state, setState] = useState<"idle" | "submitting" | "demo">("idle");
  const [prefilled, setPrefilled] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Prefill from the session enquiry list and from ?material=<slug>.
  useEffect(() => {
    const fromList = enquiryStore.getSnapshot();
    const param = new URLSearchParams(window.location.search).get("material");
    const valid = new Set(materials.map((m) => m.slug));
    const pre = [...new Set([...fromList, ...(param ? [param] : [])])].filter((s) => valid.has(s));
    if (pre.length) {
      setData((d) => ({ ...d, materials: pre, enquiryType: d.enquiryType || "quotation" }));
      setPrefilled(true);
    }
  }, [materials]);

  const set = <K extends keyof EnquiryPayload>(k: K, v: EnquiryPayload[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(data);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      summaryRef.current?.focus();
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setState("submitting");
    const res = await activeSubmitter.submit(data);
    if (res.status === "demo") {
      setState("demo");
      requestAnimationFrame(() => successRef.current?.focus());
    }
  };

  const errorText = (k: keyof EnquiryPayload) => {
    const code = errors[k];
    return code ? t.errors[code] : null;
  };

  const field = (k: keyof EnquiryPayload) => ({
    id: `${uid}-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const inputCls =
    "mt-2 block h-12 w-full border-0 border-b border-charcoal/30 bg-transparent px-0 text-base transition-colors focus:border-charcoal focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-red-700";

  const label = (k: keyof EnquiryPayload, children: string, optional = false) => (
    <label htmlFor={`${uid}-${k}`} className="text-[0.72rem] tracking-[0.12em] text-stone uppercase">
      {children}
      {!optional && (
        <span aria-hidden className="text-bronze">
          {" "}
          *
        </span>
      )}
      {!optional && <span className="sr-only"> ({t.required})</span>}
    </label>
  );

  const err = (k: keyof EnquiryPayload) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 text-sm text-red-800">
        {errorText(k)}
      </p>
    ) : null;

  if (state === "demo") {
    return (
      <div ref={successRef} tabIndex={-1} className="border border-charcoal/20 p-8 outline-none md:p-12" role="status">
        <CheckCircle2 className="size-8 text-bronze" aria-hidden strokeWidth={1.25} />
        <h2 className="mt-6 font-serif text-title">{t.successTitle}</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-stone">{t.successText}</p>
        <button
          type="button"
          onClick={() => {
            setData(EMPTY(locale));
            setState("idle");
          }}
          className="mt-8 inline-flex min-h-12 items-center border border-charcoal px-6 text-[0.75rem] tracking-[0.16em] uppercase hover:bg-charcoal hover:text-ivory"
        >
          {t.successReset}
        </button>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="font-serif text-title">
        {t.title}
      </h2>
      <p className="mt-5 flex gap-3 border border-dashed border-bronze/50 bg-bone p-4 text-sm leading-relaxed text-graphite">
        <Info className="mt-0.5 size-4 shrink-0 text-bronze" aria-hidden />
        {t.demoNotice}
      </p>
      {prefilled && <p className="mt-3 text-sm text-stone">{t.fromEnquiry}</p>}

      <div ref={summaryRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {hasErrors && <p className="mt-6 text-sm font-medium text-red-800">{t.errors.summary}</p>}
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <div>
          {label("name", t.name)}
          <input {...field("name")} autoComplete="name" className={inputCls} value={data.name} onChange={(e) => set("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          {label("company", t.company)}
          <input
            {...field("company")}
            autoComplete="organization"
            className={inputCls}
            value={data.company}
            onChange={(e) => set("company", e.target.value)}
          />
          {err("company")}
        </div>
        <div>
          {label("email", t.email)}
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            className={inputCls}
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
          />
          {err("email")}
        </div>
        <div>
          {label("country", t.country)}
          <input
            {...field("country")}
            autoComplete="country-name"
            className={inputCls}
            value={data.country}
            onChange={(e) => set("country", e.target.value)}
          />
          {err("country")}
        </div>
        <div className="sm:col-span-2">
          {label("enquiryType", t.enquiryType)}
          <select
            {...field("enquiryType")}
            className={`${inputCls} cursor-pointer`}
            value={data.enquiryType}
            onChange={(e) => set("enquiryType", e.target.value as EnquiryType)}
          >
            <option value="">{t.selectPlaceholder}</option>
            {(Object.keys(t.enquiryTypes) as EnquiryType[]).map((k) => (
              <option key={k} value={k}>
                {t.enquiryTypes[k]}
              </option>
            ))}
          </select>
          {err("enquiryType")}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-[0.72rem] tracking-[0.12em] text-stone uppercase">{t.materials}</legend>
          <p className="mt-1 text-xs text-stone">{t.materialsHint}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {materials.map((m) => {
              const id = `${uid}-mat-${m.slug}`;
              const checked = data.materials.includes(m.slug);
              return (
                <li key={m.slug}>
                  <input
                    id={id}
                    type="checkbox"
                    className="peer sr-only"
                    checked={checked}
                    onChange={() =>
                      set(
                        "materials",
                        checked ? data.materials.filter((s) => s !== m.slug) : [...data.materials, m.slug],
                      )
                    }
                  />
                  <label
                    htmlFor={id}
                    className="inline-flex min-h-10 cursor-pointer items-center border border-charcoal/20 px-3 text-sm transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze hover:border-charcoal"
                  >
                    {m.name}
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className="sm:col-span-2">
          {label("description", t.description)}
          <textarea
            {...field("description")}
            rows={5}
            placeholder={t.descriptionPlaceholder}
            className="mt-2 block w-full resize-y border border-charcoal/30 bg-transparent p-3 text-base placeholder:text-stone/70 focus:border-charcoal focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-red-700"
            value={data.description}
            onChange={(e) => set("description", e.target.value)}
          />
          {err("description")}
        </div>
        <div className="sm:col-span-2">
          {label("quantity", t.quantity, true)}
          <input
            {...field("quantity")}
            placeholder={t.quantityPlaceholder}
            className={`${inputCls} placeholder:text-stone/70`}
            value={data.quantity}
            onChange={(e) => set("quantity", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              {...field("consent")}
              type="checkbox"
              checked={data.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-1 size-5 shrink-0 cursor-pointer accent-charcoal"
            />
            <label htmlFor={`${uid}-consent`} className="text-sm leading-relaxed text-graphite">
              {t.consent}
            </label>
          </div>
          {err("consent")}
          <p className="mt-3 text-xs text-stone">{t.privacyNote}</p>
        </div>
      </div>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="mt-10 inline-flex min-h-12 items-center bg-charcoal px-8 text-[0.75rem] font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-graphite disabled:opacity-60"
      >
        {state === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}
