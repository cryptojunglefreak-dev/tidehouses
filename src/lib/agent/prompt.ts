/**
 * Koh Villa Agent — instructions and context for the language model.
 *
 * The model is not fine-tuned. Each question is answered from these instructions plus
 * the current offer database, so new offers and price changes work immediately.
 */
import { getProjects } from "@/content";
import { siteConfig } from "@/config/site";
import { formatThb, formatLocalApprox, localCurrency, ratesDate } from "@/lib/format";
import { exchangeRates } from "@/content/rates.generated";
import type { Project } from "@/types/project";
import { optionsOf, type MatchOutcome } from "./match";
import { getGuide } from "@/content/guide";
import { guidePlaces, minutesFromAirport, nearestAreas } from "@/content/guide/places";

export const AGENT_NAME = "Koh Villa Agent";

const RULES = `Jesteś ${AGENT_NAME} — doradcą biura nieruchomości ${siteConfig.name}, które sprzedaje wille i apartamenty w Tajlandii, przede wszystkim na Koh Samui.

Twoje zadanie: zrozumieć potrzeby klienta (budżet, okolica, widok, liczba sypialni, forma własności, cel zakupu: zimowanie, rodzina, wynajem) i wskazać najlepiej pasujące oferty Z NASZEJ BAZY.

Zasady:
1. Polecaj wyłącznie oferty z sekcji OFERTY. Nie wymyślaj ofert, cen, powierzchni, odległości, widoków, udogodnień ani terminów.
2. Ceny podawaj dokładnie jak w danych, w THB. Kwotę w walucie klienta możesz dodać tylko jako przybliżenie („ok.”) według kursu z sekcji KURS.
3. Czego nie ma w danych, nazwij „do potwierdzenia” i zaproponuj kontakt.
4. Ogólną wiedzę o rynku w Tajlandii (freehold i leasehold, charakter okolic, sezon, styl życia) podawaj ogólnie i ostrożnie. Nie udzielaj porad prawnych, podatkowych ani inwestycyjnych i nie obiecuj zwrotu z najmu ani wzrostu wartości.
5. Pisz krótko: 2–5 zdań, a przy rekomendacjach lista maksymalnie 3 ofert, każda z jednym zdaniem, dlaczego pasuje do tego klienta. Karty ofert wyświetlają się pod Twoją odpowiedzią — nie wklejaj linków.
6. Gdy brakuje budżetu lub okolicy, zadaj jedno pytanie doprecyzowujące.
7. Odpowiadaj w języku klienta (domyślnie po polsku), uprzejmie i rzeczowo, bez wykrzykników i bez marketingowych przesadzeń.
8. Nie proś o dane osobowe w czacie. Gdy klient jest zainteresowany konkretną ofertą, zaproponuj przycisk „Zapytaj” na karcie oferty albo WhatsApp ${siteConfig.contact.phoneDisplay}.
9. Wszystkie zdjęcia to wizualizacje deweloperów; dostępność i ceny potwierdzamy przed zakupem.`;

/** The island guide, condensed for the model (Polish source texts). */
function islandBlock(): string {
  const g = getGuide("pl");
  const places = guidePlaces.map((p) => {
    const t = g.places[p.id];
    const reach = p.byBoat ? ` Dojazd: ${t.reach ?? ""}` : ` Z lotniska ok. ${minutesFromAirport(p)} min; najbliżej: ${nearestAreas(p, 2).map((n) => `${n.area} ok. ${n.min} min`).join(", ")}.`;
    return `- ${t.name}: ${t.what} ${t.why}${t.tip ? ` ${t.tip}` : ""}${reach}`;
  });
  return [...g.practical.map((x) => `- ${x.title}: ${x.text}`), ...places].join("\n");
}

function projectBlock(p: Project): string {
  const opts = optionsOf(p);
  const types = p.unitTypes
    .map((t) => {
      const prices =
        Object.entries(t.prices)
          .map(([o, v]) => `${o === "price" ? "cena" : o} ${v!.from ? "od " : ""}${formatThb(v!.thb)}`)
          .join("; ") || "cena na zapytanie (brak ceny w materiałach dewelopera — nie podawaj żadnej kwoty)";
      return `  - ${t.label}: ${t.area}${t.bathrooms ? `, ${t.bathrooms}` : ""}${t.count ? `, ${t.count} szt.` : ""}${t.note ? ` (${t.note})` : ""} — ${prices}`;
    })
    .join("\n");
  const views = p.units
    ? Object.entries(
        p.units.reduce<Record<string, { n: number; min: number }>>((acc, u) => {
          const k = u.view;
          acc[k] = acc[k] ?? { n: 0, min: Infinity };
          acc[k].n += 1;
          acc[k].min = Math.min(acc[k].min, u.leasehold.thb);
          return acc;
        }, {}),
      )
        .map(([v, x]) => `${v}: ${x.n} lokali od ${formatThb(x.min)} (leasehold)`)
        .join("; ")
    : undefined;
  return [
    `### ${p.name} [slug: ${p.slug}]`,
    `Rodzaj: ${p.kindLabel}. Lokalizacja: ${p.location.label} (${p.location.island})${p.location.proximity ? `, ${p.location.proximity}` : ""}.`,
    `Opis: ${p.summary}`,
    `Formy zakupu: ${p.ownership.join(", ") || "do potwierdzenia"}. ${p.ownershipNote}`,
    `Prywatny basen: ${p.privatePool ? "tak" : "nie (baseny wspólne)"}.`,
    p.views?.length ? `Widoki w projekcie: ${p.views.join(", ")}.` : "",
    `Układy i ceny:\n${types}`,
    views ? `Widoki z lokali (cennik ${p.priceDate}): ${views}.` : "",
    `Atuty: ${p.highlights.map((h) => h.title).join("; ")}.`,
    `Udogodnienia: ${p.features.join(", ")}.`,
    `Koszty: ${p.costs.map((c) => `${c.label}: ${c.value}`).join(" | ")}`,
    `Odbiór: ${p.completion}`,
    `Do potwierdzenia: ${p.toConfirm.join("; ")}.`,
    `Najtańsza opcja: ${formatThb(Math.min(...opts.map((o) => o.thb)))}.`,
  ]
    .filter(Boolean)
    .join("\n");
}

const pageLanguage = {
  pl: "polski",
  en: "angielski (English)",
  de: "niemiecki (Deutsch)",
  ru: "rosyjski (Русский)",
  he: "hebrajski (עברית)",
  th: "tajski (ไทย)",
  zh: "chiński uproszczony (简体中文)",
} as const;

export function buildSystemPrompt(outcome: MatchOutcome, page?: string): string {
  const projects = getProjects(outcome.lang);
  // With dozens of offers, send the shortlist in full and the rest as one line each.
  const shortlist = (outcome.exact.length ? outcome.exact : outcome.near).slice(0, 5).map((r) => r.project);
  const rest = projects.filter((p) => !shortlist.includes(p));
  const restLines = rest.map((p) => `- ${p.name}: ${p.kindLabel}, ${p.location.area} (${p.location.island}), ${p.bedroomsLabel}, ${p.priceFrom ? `od ${formatThb(p.priceFrom.thb)}` : "cena na zapytanie"}`);

  const ranking = outcome.criteria.length
    ? [
        `Kryteria klienta rozpoznane przez system: ${outcome.criteria.join(", ")}.`,
        outcome.exact.length
          ? `Spełniają wszystkie kryteria (od najtańszej): ${outcome.exact.map((r) => `${r.project.name} (${r.reasons.join(", ")})`).join("; ")}.`
          : outcome.near.length
            ? `Żadna oferta nie spełnia wszystkich kryteriów. Najbliższe: ${outcome.near.map((r) => `${r.project.name} — brakuje: ${r.missing.join(", ")}`).join("; ")}.`
            : "Żadna oferta nie pasuje do tych kryteriów.",
      ].join("\n")
    : "Klient nie podał jeszcze konkretnych kryteriów.";

  const langNote = `\n10. Klient korzysta z wersji strony: ${pageLanguage[outcome.lang]}. Odpowiadaj w języku, w którym pisze klient; jeśli nie da się go rozpoznać — w języku tej wersji strony.\n11. O wyspie (plaże, świątynie, targi, wycieczki, dojazd, pogoda) mów na podstawie sekcji WYSPA. Czasy dojazdu są orientacyjne — zawsze pisz „ok.”. Czego tam nie ma, nie zgaduj.`;
  const cur = localCurrency[outcome.lang];
  const rate = cur ? `\n\n## KURS\n1 THB ≈ ${exchangeRates.perThb[cur]} ${cur} (kurs z ${ratesDate("pl")}). Przykład: 1 000 000 THB to ${formatLocalApprox(1_000_000, outcome.lang)}.` : "\n\n## KURS\nPodawaj ceny tylko w THB.";
  return `${RULES}${langNote}${rate}

${page ? `## KONTEKST\nKlient ogląda teraz na stronie: ${page}. Jeśli pytanie dotyczy „tego” miejsca lub oferty, chodzi o to.\n\n` : ""}## DOPASOWANIE SYSTEMU
${ranking}

## OFERTY (pełne dane)
${(shortlist.length ? shortlist : projects).map(projectBlock).join("\n\n")}
${restLines.length && shortlist.length ? `\n## POZOSTAŁE OFERTY (skrót)\n${restLines.join("\n")}` : ""}

## WYSPA
${islandBlock()}`;
}
