/**
 * Shared request/response shapes of /api/agent and the local (no-server) fallback.
 * The response is NDJSON: one JSON event per line.
 */
import { getImage } from "@/lib/images";
import { getProjects } from "@/content";
import { isLocale, type Locale } from "@/i18n/config";
import type { AgentFilters } from "./filters";
import { basicReply, matchOffers, toCards, type AgentCard } from "./match";
import { guideAnswer } from "@/content/guide";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AgentRequest {
  messages: ChatMessage[];
  filters?: AgentFilters;
  lang?: Locale;
  /** What the visitor is looking at, e.g. "Oferta: TIVA Lamai (Lamai)" — set by the walking agent's mini chat. */
  page?: string;
}

export type AgentCardWithImage = Omit<AgentCard, "imageKey"> & {
  image: { src: string; blurDataURL: string };
};

export type AgentEvent =
  | { type: "match"; cards: AgentCardWithImage[]; criteria: string[]; exact: boolean; total: number }
  | { type: "delta"; text: string }
  | { type: "done"; mode: "ai" | "basic" }
  | { type: "error"; message: string };

export const MAX_MESSAGES = 10;
export const MAX_CHARS = 600;

export function sanitizeRequest(raw: unknown): AgentRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.messages)) return null;
  const messages = r.messages
    .filter(
      (m): m is ChatMessage =>
        !!m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
    )
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content)
    .slice(-MAX_MESSAGES);
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;

  const f = (r.filters ?? {}) as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e10 ? v : undefined);
  const filters: AgentFilters = {
    budgetMin: num(f.budgetMin),
    budgetMax: num(f.budgetMax),
    areas: Array.isArray(f.areas) ? f.areas.filter((a): a is string => typeof a === "string").slice(0, 10) : undefined,
    view: f.view === "sea" || f.view === "pool" ? f.view : undefined,
    bedroomsMin: num(f.bedroomsMin),
    freehold: f.freehold === true ? true : undefined,
    kind: f.kind === "villa" || f.kind === "apartment" ? f.kind : undefined,
  };
  const lang: Locale = isLocale(r.lang) ? r.lang : "pl";
  const page = typeof r.page === "string" ? r.page.replace(/[\r\n]+/g, " ").slice(0, 160).trim() || undefined : undefined;
  return { messages, filters, lang, page };
}

export function matchEvent(req: AgentRequest) {
  const lang = req.lang ?? "pl";
  const outcome = matchOffers(req.filters ?? {}, getProjects(lang), lang);
  const cards = toCards(outcome).map(({ imageKey, ...c }) => {
    const img = getImage(imageKey);
    return { ...c, image: { src: img.src, blurDataURL: img.blurDataURL } };
  });
  const event: AgentEvent = {
    type: "match",
    cards: outcome.criteria.length ? cards : [],
    criteria: outcome.criteria,
    exact: outcome.exact.length > 0,
    total: outcome.exact.length || outcome.near.length,
  };
  return { outcome, event };
}

/** Answer without a language model — used in the static preview and when no API key is set. */
export function localAnswer(req: AgentRequest): AgentEvent[] {
  const { outcome, event } = matchEvent(req);
  const last = req.messages[req.messages.length - 1].content;
  // a question about the island (Big Buddha, the airport, the weather…) is answered from the guide
  const island = guideAnswer(last, req.lang ?? "pl", req.page);
  const cards: AgentEvent = island && !outcome.criteria.length && event.type === "match" ? { ...event, cards: [] } : event;
  return [cards, { type: "delta", text: island ?? basicReply(outcome, last) }, { type: "done", mode: "basic" }];
}
