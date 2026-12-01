/**
 * Enquiry submission boundary.
 *
 * The prototype uses `demoSubmitter`, which sends NOTHING. To go live,
 * implement `EnquirySubmitter` against a Route Handler / Server Action that
 * forwards to email, CRM or ERP (e.g. POST /api/enquiries) and swap it in
 * `activeSubmitter`. The form component does not need to change.
 */
export type EnquiryType = "quotation" | "technical" | "samples" | "partnership" | "other";

export type EnquiryPayload = {
  name: string;
  company: string;
  email: string;
  country: string;
  enquiryType: EnquiryType | "";
  materials: string[];
  description: string;
  quantity: string;
  consent: boolean;
  locale: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryPayload, "required" | "email" | "minDescription" | "consent">>;

export type SubmitResult = { status: "demo" } | { status: "sent"; reference: string } | { status: "error"; message: string };

export interface EnquirySubmitter {
  submit(payload: EnquiryPayload): Promise<SubmitResult>;
}

export function validateEnquiry(p: EnquiryPayload): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!p.name.trim()) e.name = "required";
  if (!p.company.trim()) e.company = "required";
  if (!p.email.trim()) e.email = "required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email.trim())) e.email = "email";
  if (!p.country.trim()) e.country = "required";
  if (!p.enquiryType) e.enquiryType = "required";
  if (p.description.trim().length < 20) e.description = "minDescription";
  if (!p.consent) e.consent = "consent";
  return e;
}

/** Prototype adapter — simulates latency, never transmits data. */
export const demoSubmitter: EnquirySubmitter = {
  async submit() {
    await new Promise((r) => setTimeout(r, 700));
    return { status: "demo" };
  },
};

export const activeSubmitter: EnquirySubmitter = demoSubmitter;
