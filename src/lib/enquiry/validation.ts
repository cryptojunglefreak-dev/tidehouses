/**
 * Enquiry form validation — shared by the browser (instant feedback) and the API route (source of truth).
 * Plain TypeScript keeps the client bundle small.
 */
import { getDictionary, isLocale, type Locale } from "@/i18n";

export type EnquiryLang = Locale;

export const enquiryIntents = {
  info: "Prośba o informacje",
  viewing: "Umówienie prezentacji",
  plans: "Rzuty i cennik",
} as const;
export type EnquiryIntent = keyof typeof enquiryIntents;

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  project: string;
  unit?: string;
  intent: EnquiryIntent;
  preferredDate?: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website?: string;
  /** ms timestamp when the form was rendered; very fast submits are treated as bots. */
  startedAt?: number;
  /** Page the form was sent from. */
  page?: string;
  /** Language of the site version the visitor used. */
  lang: EnquiryLang;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export function normalizeEnquiry(raw: Record<string, unknown>): EnquiryInput {
  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const intent = str(raw.intent) as EnquiryIntent;
  return {
    name: str(raw.name, 120),
    email: str(raw.email, 160).toLowerCase(),
    phone: str(raw.phone, 30),
    project: str(raw.project, 80),
    unit: str(raw.unit, 20) || undefined,
    intent: intent in enquiryIntents ? intent : "info",
    preferredDate: str(raw.preferredDate, 40) || undefined,
    message: str(raw.message, 3000),
    consent: raw.consent === true || raw.consent === "on" || raw.consent === "true",
    website: str(raw.website, 200) || undefined,
    startedAt: typeof raw.startedAt === "number" ? raw.startedAt : Number(raw.startedAt) || undefined,
    page: str(raw.page, 200) || undefined,
    lang: isLocale(raw.lang) ? raw.lang : "pl",
  };
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const m = getDictionary(input.lang).form.errors;
  if (input.name.length < 2) errors.name = m.name;
  if (!EMAIL.test(input.email)) errors.email = m.email;
  if (input.phone && !PHONE.test(input.phone)) errors.phone = m.phone;
  if (input.intent === "viewing" && !input.phone) errors.phone = m.phoneViewing;
  if (input.message.length > 0 && input.message.length < 5) errors.message = m.message;
  if (!input.consent) errors.consent = m.consent;
  return errors;
}
