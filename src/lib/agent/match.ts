/**
 * Tidehouses Agent — offer matching.
 *
 * Pure TypeScript (runs on the server and in the browser). Builds a flat list of buyable options
 * from the project database (every unit from a price list, otherwise every layout × ownership),
 * filters them by what the client asked for and ranks the projects.
 * The AI model only ever talks about what this module returns, so it cannot invent offers.
 */
import { projects } from "@/content/pl/projects";
import { viewLabels } from "@/content/pl/units-187";
import { formatThb, formatThbShort, formatLocalApprox, bedroomsLabel } from "@/lib/format";
import type { Locale } from "@/i18n/config";
import { describeFilters, type AgentFilters } from "./filters";
import { agentText } from "./text";
import type { PriceKey, Project, UnitView } from "@/types/project";

export type { AgentFilters } from "./filters";

export interface OfferOption {
  label: string;
  bedrooms: number;
  area?: string;
  view?: UnitView;
  ownership: PriceKey;
  thb: number;
  pln?: number;
  from: boolean;
  unitCode?: string;
}

export interface MatchResult {
  project: Project;
  options: OfferOption[];
  cheapest: OfferOption;
  reasons: string[];
  /** Criteria this project does not meet (only for "near" results). */
  missing: string[];
}

export interface MatchOutcome {
  exact: MatchResult[];
  near: MatchResult[];
  filters: AgentFilters;
  /** Human-readable list of the active criteria. */
  criteria: string[];
  lang: Locale;
}

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

export function optionsOf(project: Project): OfferOption[] {
  if (project.units?.length) {
    return project.units.flatMap((u) =>
      (["leasehold", "freehold"] as const).map((o) => ({
        label: `${u.layout} ${u.code}`,
        bedrooms: u.bedrooms,
        area: `${String(u.area).replace(".", ",")} m²`,
        view: u.view,
        ownership: o,
        thb: u[o].thb,
        pln: u[o].pln,
        from: false,
        unitCode: u.code,
      })),
    );
  }
  return project.unitTypes.flatMap((t) =>
    // no price in the brochure: one "price on request" option (thb = Infinity sorts last, fails any budget)
    (Object.keys(t.prices).length ? (Object.entries(t.prices) as [PriceKey, NonNullable<(typeof t.prices)[PriceKey]>][]) : ([["price", { thb: Infinity, from: false }]] as [PriceKey, NonNullable<(typeof t.prices)[PriceKey]>][])).map(([o, p]) => ({
      label: t.label,
      bedrooms: t.bedrooms,
      area: t.area,
      view: t.view,
      ownership: o,
      thb: p.thb,
      pln: p.pln,
      from: p.from,
    })),
  );
}

export function knownAreas() {
  return Array.from(new Set(projects.map((p) => p.location.area)));
}

/* ------------------------------------------------------------------ */
/* Matching                                                            */
/* ------------------------------------------------------------------ */

function hasView(p: Project, v: UnitView) {
  return Boolean(p.units?.some((u) => u.view === v) || p.unitTypes.some((t) => t.view === v) || p.views?.includes(v));
}

type Check = { key: keyof AgentFilters; label: string; project: (p: Project) => boolean; option?: (o: OfferOption, p: Project) => boolean };

function checks(f: AgentFilters, lang: Locale): Check[] {
  const t = agentText[lang];
  const c: Check[] = [];
  if (f.areas?.length) c.push({ key: "areas", label: f.areas.join(" / "), project: (p) => f.areas!.includes(p.location.area) });
  if (f.kind) c.push({ key: "kind", label: f.kind === "villa" ? t.villa : t.apartment, project: (p) => p.kind === f.kind });
  if (f.freehold) c.push({ key: "freehold", label: "freehold", project: (p) => p.ownership.includes("freehold"), option: (o, p) => o.ownership === "freehold" || (o.ownership === "price" && p.ownership.includes("freehold")) });
  if (f.view === "sea")
    c.push({ key: "view", label: t.sea, project: (p) => hasView(p, "sea"), option: (o, p) => o.view === "sea" || (!o.view && Boolean(p.views?.includes("sea"))) });
  if (f.view === "pool")
    c.push({
      key: "view",
      label: t.pool,
      project: (p) => p.privatePool || hasView(p, "pool"),
      option: (o, p) => p.privatePool || o.view === "pool" || (!o.view && Boolean(p.views?.includes("pool"))),
    });
  if (f.bedroomsMin !== undefined)
    c.push({ key: "bedroomsMin", label: f.bedroomsMin === 0 ? "studio" : bedroomsLabel(f.bedroomsMin, lang), project: () => true, option: (o) => o.bedrooms >= f.bedroomsMin! });
  if (f.budgetMax || f.budgetMin)
    c.push({
      key: "budgetMax",
      label: describeFilters({ budgetMin: f.budgetMin, budgetMax: f.budgetMax }, lang)[0] ?? t.budget,
      project: () => true,
      option: (o) => (!f.budgetMax || o.thb <= f.budgetMax) && (!f.budgetMin || o.thb >= f.budgetMin),
    });
  return c;
}

/** Ascending, safe for Infinity ("price on request"). */
const byThb = (a: number, b: number) => (a === b ? 0 : a - b);

function evaluate(p: Project, list: Check[]) {
  const failedProject = list.filter((c) => !c.project(p));
  let options = optionsOf(p);
  const optionChecks = list.filter((c) => c.option && !failedProject.includes(c));
  const failedOption: Check[] = [];
  for (const c of optionChecks) {
    const next = options.filter((o) => c.option!(o, p));
    if (next.length) options = next;
    else failedOption.push(c);
  }
  return { failed: [...failedProject, ...failedOption], options: options.sort((a, b) => byThb(a.thb, b.thb)) };
}

function reasonsFor(p: Project, options: OfferOption[], f: AgentFilters, lang: Locale): string[] {
  const t = agentText[lang];
  const r: string[] = [];
  const cheapest = options[0];
  const pln = formatLocalApprox(cheapest.thb, lang);
  r.push(Number.isFinite(cheapest.thb) ? `${t.from(formatThb(cheapest.thb, lang))}${pln ? ` (${pln})` : ""}` : t.priceOnRequest);
  if (f.view === "sea") {
    const n = new Set(options.filter((o) => o.view === "sea" && o.unitCode).map((o) => o.unitCode)).size;
    r.push(n ? t.unitsSea(n) : t.variantSea);
  }
  if (f.view === "pool") {
    if (p.privatePool) r.push(t.privatePool);
    else r.push(t.unitsPool(new Set(options.filter((o) => o.view === "pool" && o.unitCode).map((o) => o.unitCode)).size));
  }
  if (p.location.proximity) r.push(p.location.proximity);
  r.push(p.bedroomsLabel);
  if (f.freehold || p.ownership.includes("freehold")) r.push(p.ownership.includes("freehold") ? t.freeholdAvailable : "leasehold");
  return Array.from(new Set(r)).slice(0, 4);
}

export function matchOffers(filters: AgentFilters, catalog: Project[] = projects, lang: Locale = "pl"): MatchOutcome {
  const list = checks(filters, lang);
  const evaluated = catalog.map((p) => ({ p, ...evaluate(p, list) }));

  const toResult = (e: (typeof evaluated)[number]): MatchResult => ({
    project: e.p,
    options: e.options,
    cheapest: e.options[0],
    reasons: reasonsFor(e.p, e.options, filters, lang),
    missing: e.failed.map((c) => c.label),
  });

  const exact = evaluated
    .filter((e) => e.failed.length === 0)
    .sort((a, b) => byThb(a.options[0].thb, b.options[0].thb))
    .map(toResult);

  const near = exact.length
    ? []
    : evaluated
        .filter((e) => e.failed.length > 0 && e.failed.length < Math.max(2, list.length))
        .sort((a, b) => a.failed.length - b.failed.length || byThb(a.options[0].thb, b.options[0].thb))
        .slice(0, 3)
        .map(toResult);

  return { exact, near, filters, criteria: describeFilters(filters, lang), lang };
}

/* ------------------------------------------------------------------ */
/* Text without a model (fallback / preview)                           */
/* ------------------------------------------------------------------ */

export function basicReply(outcome: MatchOutcome, question: string): string {
  const { exact, near, criteria, filters, lang } = outcome;
  const t = agentText[lang];
  const asked = criteria.length ? ` (${criteria.join(", ")})` : "";
  const missingBasics = [!filters.budgetMax && !filters.budgetMin && t.missingBudget, !filters.areas?.length && t.missingArea].filter(Boolean) as string[];

  if (!criteria.length) {
    return t.ownershipQ.test(question.toLowerCase()) ? t.ownershipA : t.hello;
  }

  if (exact.length) {
    const top = exact.slice(0, 3);
    const lines = top.map((r) => `• ${r.project.name} — ${r.reasons.slice(0, 2).join(", ")}`);
    const more = exact.length > 3 ? `\n${t.more(exact.length - 3)}` : "";
    const ask = `\n${missingBasics.length ? t.askMore(missingBasics) : t.clickHint}`;
    return `${t.count(exact.length)}${asked}:\n${lines.join("\n")}${more}${ask}`;
  }

  if (near.length) {
    const lines = near.map((r) => `• ${r.project.name} — ${t.lacks}: ${r.missing.join(", ")}; ${r.reasons[0]}`);
    return `${t.none(asked)}\n${lines.join("\n")}\n${t.noneEnd}`;
  }

  return t.nothing(asked);
}

/** Short label of an option's view for cards. */
export function viewLabel(v?: UnitView) {
  return v ? viewLabels[v] : undefined;
}

/* ------------------------------------------------------------------ */
/* Cards shown in the chat                                             */
/* ------------------------------------------------------------------ */

export interface AgentCard {
  slug: string;
  name: string;
  place: string;
  imageKey: Project["cardImage"];
  priceFrom: string;
  pricePln?: string;
  reasons: string[];
  missing: string[];
  accent: string;
  bg: string;
  deep: string;
}

export function toCards(outcome: MatchOutcome, limit = 3): AgentCard[] {
  const lang = outcome.lang;
  const list = outcome.exact.length ? outcome.exact : outcome.near;
  return list.slice(0, limit).map((r) => ({
    slug: r.project.slug,
    name: r.project.name,
    place: `${r.project.location.area}, ${r.project.location.island}`,
    imageKey: r.project.cardImage,
    priceFrom: Number.isFinite(r.cheapest.thb) ? agentText[lang].from(formatThbShort(r.cheapest.thb, lang)) : agentText[lang].priceOnRequest,
    pricePln: formatLocalApprox(r.cheapest.thb, lang) || undefined,
    reasons: r.reasons.slice(1, 3),
    missing: r.missing,
    accent: r.project.theme.accent,
    bg: r.project.theme.bg,
    deep: r.project.theme.deep,
  }));
}
