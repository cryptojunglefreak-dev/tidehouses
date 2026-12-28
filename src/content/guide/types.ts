import type { GuideCategory } from "./places";

export interface GuidePlaceText {
  name: string;
  /** What it is — one or two sentences for someone who has never been to the island. */
  what: string;
  /** Why people like it. */
  why: string;
  /** Good to know: hours, dress code, best time. */
  tip?: string;
  /** What the walking agent says about it (short). */
  say: string;
  /** How to get there, for places reached by boat. */
  reach?: string;
}

/**
 * Everything the island guide, the lifestyle section and the walking agent say, in one language.
 * Plain strings only (they are passed to client components); `{n}`, `{area}`, `{place}` are filled in.
 */
export interface GuideText {
  title: string;
  intro: string;
  all: string;
  categories: Record<GuideCategory, string>;
  labels: {
    what: string;
    why: string;
    tip: string;
    fromAreas: string;
    fromAirport: string;
    /** "approx. {n} min" */
    minutes: string;
    approxNote: string;
    mapLabel: string;
    offMapWest: string;
    offMapNorth: string;
    prev: string;
    next: string;
    offers: string;
    nearbyTitle: string;
    /** "Photo" — before the author's name in the credit line. */
    photo: string;
    fullGuide: string;
  };
  practicalTitle: string;
  practical: { title: string; text: string }[];
  lifestyle: {
    title: string;
    intro: string;
    weekTitle: string;
    week: { day: string; text: string; place?: string }[];
    /** Captions of the three photos, in order. */
    captions: string[];
    visual: string;
  };
  companion: {
    label: string;
    hide: string;
    /** Hint under the bubble: clicking it opens the mini chat. */
    ask: string;
    chatHello: string;
    closeChat: string;
    /** Tips per section of the home page; the agent picks one when the section is in view. */
    home: Record<"projects" | "gallery" | "areas" | "lifestyle" | "guide" | "compare" | "process" | "faq" | "contact", string[]>;
    /** Tips on an offer's page. */
    offer: Record<"overview" | "gallery" | "prices" | "costs" | "others", string[]>;
    /** "From {area} it's approx. {n} min to {place}." */
    nearby: string;
    /** "{area} → airport approx. {n} min." */
    airport: string;
    /** Locations page and other pages. */
    generic: string[];
  };
  places: Record<string, GuidePlaceText>;
}
