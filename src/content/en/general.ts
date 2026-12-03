import type { FaqItem } from "../pl/faq";
import type { AreaOverlay } from "../types";

export const enDisclaimer =
  "This presentation is for information only and is not a binding offer or a guarantee of availability, price or returns. Prices, availability, furnishing, fees and timing must be confirmed with the developer; the signed contract is binding. Renderings are for illustration and may differ from the finished property.";

export const enAreas: Record<string, AreaOverlay> = {
  Lamai: {
    coast: "East coast",
    lead: "A long bay with deeper water in its central part, two international schools and everything you need for a longer stay.",
    points: [
      "Lamai International School and Windfield International School",
      "Lamai Night Market, Night Plaza and the Sunday Walking Street",
      "Lotus’s and Makro for everyday shopping",
      "Hin Ta and Hin Yai rocks, Wat Lamai, viewpoints",
    ],
  },
  Maenam: {
    coast: "North coast",
    lead: "A long beach looking out to Koh Phangan and lower-key development than Chaweng. A good place for a slower pace of life.",
    points: [
      "Morning market and the Chao Eng Sae Chinese temple",
      "18-hole Santiburi Samui Country Club",
      "Santiburi Spa and beachfront restaurants",
      "Wat Na Phra Lan temple",
    ],
  },
  Bophut: {
    coast: "North coast",
    lead: "Green hills between Bophut and Maenam. Close to Fisherman’s Village, Maenam beach and the airport.",
    points: [
      "Fisherman’s Village with its promenade and restaurants",
      "W Beach Club and Chi Beach Club",
      "International School of Samui, Big C, Wattanapat Hospital",
      "Maenam beach approx. 7 min, airport approx. 18 min",
    ],
  },
  "Plai Laem": {
    coast: "North-east cape",
    lead: "Quiet beaches for sunsets, the sheltered bay of Choeng Mon and the airport just minutes away.",
    points: [
      "Wat Plai Laem with its Guanyin statue, and the Big Buddha",
      "Choeng Mon bay for swimming",
      "Fisherman’s Village for evening walks",
      "Airport approx. 10 minutes by car",
    ],
  },
  Chaweng: {
    coast: "East coast",
    lead: "The island's best-known beach: white sand, a long bay and a shopping centre a few minutes away.",
    points: ["Chaweng beach with fine white sand", "Central Samui — shops, restaurants, cafés", "CLUB SEEN beach club", "Chaweng Lake"],
  },
  "Thong Krut": {
    coast: "South coast",
    lead: "The quiet fishing-village south of the island: boats to nearby islets, a golden pagoda and sea views.",
    points: ["Boat trips to Koh Tan, Koh Madsum and Pig Island", "Laem Sor golden pagoda", "Greenacre International School", "Lipa Noi beach and Na Muang waterfalls"],
  },
  Bangrak: {
    coast: "North coast",
    lead: "A beach and beach clubs on the island's north coast. From the Bangrak piers you can head over to Koh Phangan.",
    points: ["Chi Samui and The Deck beach clubs", "Fisherman’s Village in Bophut with its evening market", "Big Buddha and Wat Plai Laem", "Piers with boats to Koh Phangan"],
  },
};

export const enFaq = (freeholdNames: string): FaqItem[] => [
  {
    question: "What is the difference between freehold and leasehold here?",
    answer: [
      "Freehold is full ownership with no time limit. Leasehold is a lease — usually for 30 years; it is cheaper to buy, but villas usually add an annual land rent.",
      `Freehold is available at: ${freeholdNames}. Ownership, lease length and land rent are listed on each project page.`,
    ],
  },
  {
    question: "Is furniture included?",
    answer: [
      "It depends on the project. Furniture is included at, among others, Maenam Pool Villas, Lamai Lagoon Residences and Lamai Central Villas. Elsewhere furniture is an optional package — for example at Lamai Rooftop Villa, Thong Krut Bay Villas and Plai Laem Pool Villas.",
      "Each project's “Specification” section describes what is included, and it is always confirmed in the contract.",
    ],
  },
  {
    question: "What are the costs after purchase?",
    answer: [
      "For apartments: a maintenance fee for the common areas (e.g. 80 THB/m² a month at Bangrak Beach Apartments, 60 THB/m² at Lamai Lagoon Residences) and a one-off sinking fund.",
      "For leasehold villas: an annual land rent — from approx. 19,000 to approx. 105,000 THB depending on the project and plot — and often an estate fee. Exact amounts are in the “Costs” section of each project page.",
    ],
  },
  {
    question: "How do payments work?",
    answer: [
      "Almost all developments are under construction or about to start, so payments are staged: a reservation (from 50,000 THB up to 10% of the price), then instalments as construction progresses. At Lamai Park Villas the developer offers financing of up to 50% of the price for up to 5 years.",
      "Detailed schedules are on each project page.",
    ],
  },
  {
    question: "When can I move in?",
    answer: [
      "Every project has its own timeline: from builds of approx. 6–8 months (Lamai Family Villas) or 7 months (Lamai Central Villas), to approx. 18 months (Thong Krut Bay Villas), up to the end of 2028 (Lamai Lagoon Residences). Handovers at Lamai Park Villas start in November 2026.",
      "Where the developer hasn't given a date, we say so: to be confirmed.",
    ],
  },
  {
    question: "Which currency are the prices in?",
    answer: [
      "Prices are in Thai baht (THB), as in the developers' price lists. The US dollar amounts next to them are approximate, converted at the current exchange rate (the date is shown on each project page). The contract with the developer is binding.",
    ],
  },
  {
    question: "Do the photos show finished homes?",
    answer: ["No — they are developer renderings, for illustration only, and may differ from the finished property. Every image on the site is marked as such."],
  },
  {
    question: "Can I get floor plans?",
    answer: [
      "Floor plans are not part of the developers' presentations. Ask for them using the form on the project page — we'll tell you what documentation is available for that layout.",
    ],
  },
];

export const enProcess = [
  {
    title: "Choice and checks",
    text: "You choose a project and layout. Before you buy, we confirm availability, furnishing, registration fees and taxes, and the transfer terms with the developer.",
  },
  {
    title: "Reservation",
    text: "The reservation ranges from 50,000 THB to 10% of the price, depending on the project. The contract with the developer follows.",
  },
  {
    title: "Contract and staged payments",
    text: "You pay the next instalments as construction progresses: foundations, structure, roof, finishing. Each project's schedule is on its page.",
  },
  {
    title: "Completion and handover",
    text: "The last instalment — usually 3% to 10% of the price — is due at handover. For leasehold, the lease is registered at the land office.",
  },
];

export const enComparison: Record<string, { pool: string; furniture: string; handover: string; size: string }> = {
  "bangrak-beach-apartments": { pool: "Shared pools", furniture: "As agreed with the developer", handover: "2026 or 2027", size: "53 units in the price list of 15.09.2026" },
  "lamai-rooftop-villa": { pool: "Private, saltwater system", furniture: "No — 1.2M THB package", handover: "To be confirmed", size: "To be confirmed" },
  "maenam-pool-villas": { pool: "Private, every villa", furniture: "Yes, with a fitted kitchen", handover: "To be confirmed", size: "12 villas" },
  "lamai-bali-villas": { pool: "Private, every villa", furniture: "Fitted kitchen; rest to be confirmed", handover: "Approx. 12 months' build", size: "5 villas" },
  "maenam-trio-villas": { pool: "Private, 6 × 3 m", furniture: "Option: +500,000 THB (no appliances)", handover: "To be confirmed", size: "3 villas" },
  "lamai-garden-villas": { pool: "Private, 28.86–32.76 m²", furniture: "To be set in the contract", handover: "Approx. 8 months after permit", size: "8 villas (6 sold per site plan)" },
  "chaweng-lake-villas": { pool: "Private, approx. 23–24 m², saltwater", furniture: "Separate package; kitchen and A/C included", handover: "To be confirmed", size: "To be confirmed" },
  "bophut-hills-villas": { pool: "Private, every home", furniture: "To be confirmed", handover: "To be confirmed", size: "10 villas and 8 lofts" },
  "thong-krut-bay-villas": { pool: "Private, from 3 × 6 to 4 × 9 m", furniture: "Option: 550–750k THB package", handover: "Approx. 18 months' build", size: "24 villas" },
  "plai-laem-pool-villas": { pool: "Private, 5.8 × 2.4 or 8.7 × 3 m", furniture: "Option: package from 990,000 THB", handover: "To be confirmed", size: "14 villas" },
  "lamai-lagoon-residences": { pool: "Shared, lagoon-style", furniture: "Yes, turnkey", handover: "End of 2028", size: "91 apartments" },
  "lamai-tropical-villas": { pool: "Private, 3.5 × 6.4 m", furniture: "To be confirmed", handover: "To be confirmed", size: "To be confirmed" },
  "lamai-panorama-villas": { pool: "Private, 23.8 / 28.9 m²", furniture: "No; kitchen and A/C included", handover: "To be confirmed", size: "To be confirmed" },
  "tiva-lamai": { pool: "Private, 11.5–12.4 m²", furniture: "Option: furniture package", handover: "To be confirmed", size: "21 villas" },
  "siam-harmony-residence": { pool: "Private, 7 × 3 m", furniture: "No — package 300,000 / 350,000 THB", handover: "To be confirmed", size: "30 villas" },
  "lamai-park-villas": { pool: "Private, 24.5 m²", furniture: "To be confirmed", handover: "From November 2026", size: "To be confirmed" },
  "lamai-family-villas": { pool: "Private, 32.6 m²", furniture: "To be confirmed", handover: "Approx. 6–8 months", size: "16 villas" },
  "lamai-central-villas": { pool: "Private", furniture: "Yes, turnkey", handover: "7 months from start of build", size: "6 villas" },
};

export const enOwnership: Record<string, { freehold: string; leasehold: string; landRent: string }> = {
  "bangrak-beach-apartments": { freehold: "Yes — full ownership with no time limit", leasehold: "30-year lease, slightly lower price", landRent: "Not applicable (condo); maintenance 80 THB/m² a month" },
  "lamai-rooftop-villa": { freehold: "Yes — 11,500,000 THB", leasehold: "7,500,000 THB; lease length to be confirmed", landRent: "90,000 THB a year, paid every 3 years (270,000 THB)" },
  "maenam-pool-villas": { freehold: "No", leasehold: "Lease length and terms to be confirmed", landRent: "50,000–60,000 THB a year; first 2 years free" },
  "lamai-bali-villas": { freehold: "No", leasehold: "30 years, lease registered to the buyer", landRent: "60,000 THB a year, paid every 5 years; +5% every 5 years" },
  "maenam-trio-villas": { freehold: "No", leasehold: "30 years", landRent: "72,000 THB a year (6,000 THB a month)" },
  "lamai-garden-villas": { freehold: "No", leasehold: "30 years", landRent: "Not stated — to be confirmed" },
  "chaweng-lake-villas": { freehold: "No", leasehold: "30 years", landRent: "70,000–99,000 THB a year, fixed for 30 years" },
  "bophut-hills-villas": { freehold: "No", leasehold: "30 years", landRent: "Lofts from 19,442 THB, villas from 81,345 THB a year; changes in later periods" },
  "thong-krut-bay-villas": { freehold: "No", leasehold: "30 years; building in the buyer's name", landRent: "60,000–84,000 THB a year; +5% every 5 years" },
  "plai-laem-pool-villas": { freehold: "No", leasehold: "30 years", landRent: "61,000–86,000 THB a year, no increases" },
  "lamai-lagoon-residences": { freehold: "Yes — selected units in the foreign quota", leasehold: "No", landRent: "Not applicable (condo); maintenance 60 THB/m² a month" },
  "lamai-tropical-villas": { freehold: "No", leasehold: "Lease included in the price; term to be confirmed", landRent: "Included (2,000,000 THB; sea view 3,000,000 THB)" },
  "lamai-panorama-villas": { freehold: "No", leasehold: "30 years", landRent: "70,000 THB a year, paid every 3 years (210,000 THB)" },
  "tiva-lamai": { freehold: "No", leasehold: "Lease included in the price; term to be confirmed", landRent: "Included; common fee 2,500 THB a month" },
  "siam-harmony-residence": { freehold: "No", leasehold: "Until 2057; registration to be confirmed", landRent: "Annual fee 50,000 THB per the brochure (to be confirmed)" },
  "lamai-park-villas": { freehold: "Yes — terms depend on the buyer", leasehold: "Yes — term and price to be confirmed", landRent: "To be confirmed" },
  "lamai-family-villas": { freehold: "No", leasehold: "Until 2055", landRent: "Approx. 60,000–90,000 THB a year; free until 11/2030, +5% every 5 years" },
  "lamai-central-villas": { freehold: "No", leasehold: "30 years", landRent: "82,800–104,400 THB a year" },
};
