import type { ImageKey } from "@/content/images.generated";

/** Amount as stated in the brochure. The site shows the second currency converted from THB at the current rate (src/content/rates.generated.ts). */
export interface Money {
  thb: number;
  /** Approximate PLN value printed in the source PDF — kept for reference, not shown on the site. */
  pln?: number;
}

export type Ownership = "freehold" | "leasehold";
/** Price key: a form of ownership, or "price" when the brochure gives one price without tying it to a form. */
export type PriceKey = Ownership | "price";
export type PropertyKind = "apartment" | "villa";
/** Area name, e.g. "Lamai". Free text so new locations can be added without code changes. */
export type AreaName = string;
/** Island or region, e.g. "Koh Samui", "Koh Phangan", "Phuket". */
export type IslandName = string;

export interface ProjectImage {
  key: ImageKey;
  alt: string;
  /** Short caption shown in the gallery / lightbox. */
  caption: string;
}

export interface UnitType {
  id: string;
  label: string;
  /** 0 = studio */
  bedrooms: number;
  bathrooms?: string;
  /** Human-readable area exactly as in the source, e.g. "28,11–35,21 m²". */
  area: string;
  areaMin?: number;
  areaMax?: number;
  /** Total number of units of this type in the development, if stated. */
  count?: number;
  /** View of this variant, when the brochure prices variants by view. */
  view?: UnitView;
  /** Short extra line on the card, e.g. "zależnie od działki". */
  note?: string;
  prices: Partial<Record<PriceKey, Money & { from: boolean }>>;
}

export type UnitView = "sea" | "garden" | "pool" | "lake" | "none";

/** Single unit from a price list (currently only Bangrak Beach Apartments publishes one). */
export interface Unit {
  code: string;
  floor: number;
  layout: "Studio" | "1 sypialnia" | "2 sypialnie";
  bedrooms: number;
  area: number;
  view: UnitView;
  leasehold: Money;
  freehold: Money;
}

export interface PaymentStage {
  label: string;
  percent: number;
  leasehold?: Money;
  freehold?: Money;
}

export interface TextItem {
  title: string;
  text: string;
}

export interface KeyFact {
  label: string;
  value: string;
}

/** Colour world of a project — used for tiles, hero and accents. */
export interface ProjectTheme {
  /** Light background tint */
  bg: string;
  /** Deep colour for text and buttons on the tint */
  deep: string;
  /** Mid accent */
  accent: string;
  /** Name of the colour, shown next to the swatch */
  label: string;
}

export interface Project {
  slug: string;
  /** Developer's project number from the brochure. Internal reference only — never shown on the site. */
  ref: string;
  /** Listing name (our naming — the brochures only use numbers). */
  name: string;
  /** One-word label for tight spots (mobile switcher). */
  shortName: string;
  /** One short line under the name. */
  tagline: string;
  theme: ProjectTheme;
  kind: PropertyKind;
  kindLabel: string;
  /** Headline used on the project page. */
  title: string;
  /** One-sentence summary for cards and meta descriptions. */
  summary: string;
  intro: string[];
  location: {
    area: AreaName;
    island: IslandName;
    label: string;
    /** Query used for the map embed. Shows the area, not an exact plot. */
    mapQuery: string;
    /** Link printed in the PDF, if any. */
    mapUrl?: string;
    mapPrecision: "area" | "project";
    proximity?: string;
  };
  ownership: Ownership[];
  ownershipNote: string;
  /** Private pool with every home (used by the agent's "pool" filter). */
  privatePool: boolean;
  /** Views available in the development, when the brochure lists them without a per-unit price list. */
  views?: UnitView[];
  bedroomsLabel: string;
  areaLabel: string;
  /** Lowest price across all variants, used for sorting and "od" labels. Absent when the brochure gives no price ("price on request"). */
  priceFrom?: Money & { ownership: PriceKey };
  unitTypes: UnitType[];
  units?: Unit[];
  /** Number of units in the development, if stated. */
  totalUnits?: { value: number; label: string };
  highlights: TextItem[];
  keyFacts: KeyFact[];
  features: string[];
  /** What is included / excluded in the price — only as stated in the source. */
  standard: { included: string[]; excluded?: string[]; note?: string };
  costs: KeyFact[];
  payment: {
    intro?: string;
    stages: PaymentStage[];
    notes?: string[];
  };
  completion: string;
  neighbourhoodTitle: string;
  neighbourhood: TextItem[];
  images: ProjectImage[];
  heroImage: ImageKey;
  cardImage: ImageKey;
  priceDate?: string;
  exchangeNote: string;
  disclaimer: string;
  /** "gallery": the brochure's floor plans are shown in the gallery (keys with "/plan-"). */
  floorPlans: "on-request" | "gallery";
  /** Items the brochure explicitly leaves open, or that need checking. Shown to buyers as "do potwierdzenia". */
  toConfirm: string[];
}
