import type { ProjectOverlay } from "../types";

const thbNote = "Prices in THB, as in the developer's price list.";

export const enNewB: Record<string, ProjectOverlay> = {
  "lamai-lagoon-residences": {
    tagline: "Apartments approx. 500 m from the beach, with a lagoon-style pool.",
    theme: { label: "Marine" },
    kindLabel: "Apartments",
    title: "Spacious apartments in Lamai",
    summary:
      "Apartments with 1–3 bedrooms, approx. 500 m from the beach, with a lagoon-style pool and tropical garden. Your own place on the island with resort amenities.",
    intro: [
      "Apartments with 1–3 bedrooms, approx. 500 m from the beach, with a lagoon-style pool and tropical garden — 91 units in 4 low-rise buildings.",
      "The price includes furniture and turnkey finishing. The complex has a pool, fitness and sauna, 78 parking spaces, an EV charger, access control and 24-hour security. Selected units can be bought as foreign freehold.",
    ],
    location: { label: "Lamai, Koh Samui", proximity: "Approx. 500 m to the beach (per the developer)" },
    ownershipNote:
      "Freehold. Selected units are in the foreign quota (foreign freehold); the “from” prices for 1 and 2 bedrooms refer to the Thai quota. The cheapest foreign-freehold unit: 6,632,080 THB.",
    bedroomsLabel: "1, 2 or 3 bedrooms",
    areaLabel: "67.61–157.98 m²",
    totalUnits: { label: "apartments in 4 buildings" },
    unitTypes: [
      { label: "1 bedroom", area: "67.61–96.52 m²", note: "Foreign freehold from 6,632,080 THB" },
      { label: "2 bedrooms", area: "101.76–130.11 m²" },
      { label: "3 bedrooms", area: "157.98 m²", note: "Unit B-101, pool view" },
    ],
    highlights: [
      { title: "Generous space from 1 bedroom", text: "From 67.61 m² — more room for remote work and longer stays than a typical studio." },
      { title: "Approx. 500 m to the beach", text: "According to the developer, a morning walk to the sea can be part of your daily routine." },
      { title: "Pool, fitness and sauna", text: "Relax and train on site, without maintaining your own pool and garden." },
      { title: "Foreign freehold", text: "Selected units with full ownership for foreigners, subject to the available quota." },
    ],
    keyFacts: [
      { label: "Location", value: "Lamai, approx. 500 m from the beach" },
      { label: "Layouts", value: "1, 2 or 3 bedrooms" },
      { label: "Complex", value: "91 apartments, 4 low-rise buildings" },
      { label: "Ownership", value: "Freehold" },
      { label: "Completion", value: "Planned for end of 2028" },
    ],
    features: ["Lagoon-style pool", "Fitness", "Sauna", "Tropical garden", "78 parking spaces", "EV charger", "24-hour security"],
    standard: {
      included: ["Furniture", "Turnkey finishing"],
      note: "The apartment is handed over ready to live in once the development is completed. Views in the price list: pool, garden and pool, mountains, town, garden.",
    },
    costs: [
      { label: "Maintenance", value: "60 THB/m² a month, paid a year in advance — e.g. for 72.88 m²: approx. 4,373 THB a month" },
      { label: "Sinking fund", value: "One-off 600 THB/m² — for 72.88 m²: 43,728 THB" },
      { label: "Meters", value: "10,000 THB for the water meter and 10,000 THB for the electricity meter" },
      { label: "Ownership transfer", value: "Fees paid by the buyer — amount to be confirmed" },
    ],
    payment: {
      intro: "Reservation 50,000 THB; how it is credited is set out in the contract.",
      stages: [{ label: "Within 30 days" }, { label: "First instalment" }, { label: "Second instalment" }, { label: "Third instalment" }, { label: "At ownership transfer" }],
      notes: ["Instalments of 15% + 15% + 10% spread over 9 months."],
    },
    completion: "Planned completion: end of 2028.",
    neighbourhoodTitle: "Lamai — beach and everyday convenience",
    neighbourhood: [
      { title: "A beach for walks and swimming", text: "A long bay with deeper water in the middle and a calmer feel than Chaweng." },
      { title: "Local food in the evening", text: "Lamai Night Market, Lamai Night Plaza and the Sunday Walking Street." },
      { title: "Two international schools", text: "Windfield International School and Lamai International School." },
      { title: "Beach club and lunch by the sea", text: "Beach Republic in north Lamai and Baobab on the beach; massage salons in the centre." },
      { title: "An active week", text: "Muay Thai at Punch it Gym, Punch it Performance gym, tennis and pickleball at Shi Shi Samui." },
      { title: "Short outings", text: "Hin Ta and Hin Yai rocks, Lamai Viewpoint and the small bay of Silver Beach." },
    ],
    images: [
      { alt: "Lagoon-style pool between rounded apartment buildings", caption: "Lagoon-style pool" },
      { alt: "Low-rise buildings with rounded balconies among palms", caption: "Buildings in the garden" },
      { alt: "Façade with wooden accents and loungers in greenery", caption: "Façade" },
      { alt: "Balconies above the tropical garden", caption: "Balconies and garden" },
      { alt: "Bright bedroom with a window onto greenery", caption: "Bedroom" },
      { alt: "Bathroom with a freestanding bathtub", caption: "Bathroom" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Ownership quota labels (FQ / TQ) and unit availability", "How the reservation is credited", "Ownership transfer fees"],
  },

  "lamai-tropical-villas": {
    tagline: "3-bedroom pool villas, from 8.9M THB.",
    theme: { label: "Bamboo" },
    kindLabel: "Villas",
    title: "3-bedroom villas with private pools in Lamai",
    summary: "3-bedroom, 3-bathroom villas with their own pool in a quieter part of Lamai. One variant has a sea view.",
    intro: [
      "3-bedroom, 3-bathroom villas, each with its own 3.5 × 6.4 m pool, in a quieter part of Lamai. One variant has a sea view.",
      "The 1–2 bedroom homes from the same developer offer are listed separately as TIVA Lamai. The gallery photos come from the developer’s presentation and show the 1–2 bedroom villas — we will send renderings of the 3-bedroom villas on request.",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Leasehold — the land lease is included in the prices shown. Lease term and conditions to be confirmed.",
    bedroomsLabel: "3 bedrooms",
    areaLabel: "201–215 m²",
    unitTypes: [
      { label: "3 bedrooms", bathrooms: "3 bathrooms", area: "201–215 m² incl. outdoor areas, plot 233–407 m²" },
      { label: "3 bedrooms, sea view", bathrooms: "3 bathrooms", area: "201–215 m² incl. outdoor areas", note: "Price includes a 100,000 THB discount" },
    ],
    highlights: [
      { title: "Room for a family", text: "201–215 m² including outdoor areas, 3 bedrooms and 3 bathrooms." },
      { title: "Your own pool", text: "A 3.5 × 6.4 m pool at every villa." },
      { title: "Sea-view variant", text: "One version has a sea view — 9.8M THB with a 100,000 THB discount." },
      { title: "A quieter part of Lamai", text: "Plots of 233–407 m² and 1–2 parking spaces at the house." },
    ],
    keyFacts: [
      { label: "Location", value: "Lamai, Koh Samui" },
      { label: "Layout", value: "3 bedrooms, 3 bathrooms" },
      { label: "Plot", value: "233–407 m²" },
      { label: "Ownership", value: "Leasehold, lease included" },
      { label: "Sea view", value: "One of the variants" },
    ],
    features: ["Private 3.5 × 6.4 m pool", "24-hour security and CCTV", "Digital locks and door sensors", "1–2 parking spaces at the house"],
    standard: {
      included: ["Land lease (included in the price)", "Private pool", "24-hour security and CCTV"],
      excluded: ["Utilities"],
      note: "1–2 parking spaces at the house. Furniture to be confirmed.",
    },
    costs: [
      { label: "Lease included", value: "Building 6,900,000 THB + lease 2,000,000 THB; sea-view variant — lease 3,000,000 THB." },
      { label: "Common fee", value: "To be confirmed; utilities billed separately" },
    ],
    payment: {
      intro: "Reservation according to the price sheet: 100,000 THB. A staged schedule is available — the applicable payment plan and handover date are to be confirmed.",
      notes: ["First building instalment: 15% — 1,035,000 THB."],
    },
    completion: "Handover date to be confirmed with the developer.",
    neighbourhoodTitle: "Lamai — beach and everyday convenience",
    neighbourhood: [
      { title: "A beach you can really swim at", text: "A long, curved bay with deeper water in the middle and a calmer pace than Chaweng." },
      { title: "Three markets, three evenings", text: "Lamai Night Market, Lamai Night Plaza and the market at Lotus’s Lamai." },
      { title: "Two international schools", text: "Windfield International School (British and French tracks) and Lamai International School." },
      { title: "Sights for several trips", text: "Hin Ta and Hin Yai, Lamai Viewpoint with Valentine Stone, Overlap Stone and Wat Lamai." },
      { title: "Beach clubs and spa", text: "Zephyr and Brio Beach Club; Le SPA at The Lamai Samui and ASTROCOCO." },
      { title: "Sport every day", text: "Samui Fitness Lab (CrossFit, HYROX), Punch it Performance, Punch it Gym and Wech Pinyo Muay Thai." },
    ],
    images: [
      { alt: "Thatched-roof villa with pool and outdoor dining, green hills behind", caption: "Villa with pool — rendering of the 1–2 bed type" },
      { alt: "Terrace with loungers and table, view of forested hills", caption: "Terrace — rendering of the 1–2 bed type" },
      { alt: "Living room with sofa and kitchen with bar", caption: "Living room with kitchen — rendering of the 1–2 bed type" },
      { alt: "Bedroom with rattan lamps", caption: "Bedroom — rendering of the 1–2 bed type" },
      { alt: "Bathroom with two basins and oval mirrors", caption: "Bathroom — rendering of the 1–2 bed type" },
    ],
    exchangeNote: "Prices in THB.",
    toConfirm: ["Lease term and conditions", "Payment schedule and handover date", "Exact location of the villas", "Availability of the sea-view variant", "Renderings of the 3-bedroom villas", "Common fee and furniture"],
  },

  "lamai-panorama-villas": {
    tagline: "Pool villas with a choice of garden or sea view.",
    theme: { label: "Azure" },
    kindLabel: "Villas",
    title: "Villas with private pools in Lamai",
    summary: "Tropical villas with 2 or 3 bedrooms, a spacious terrace and your own pool. Choose a view of the greenery or a panoramic sea view.",
    intro: [
      "Tropical villas with 2 or 3 bedrooms, a spacious terrace and your own pool. Choose a view of the greenery or a panoramic sea view.",
      "An en-suite for every bedroom and a separate WC. The price includes VAT, kitchen, air conditioning, basic pool filtration and the building permit; furniture is extra.",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Leasehold — a 30-year land lease, paid separately: 70,000 THB a year.",
    bedroomsLabel: "2 or 3 bedrooms",
    areaLabel: "216.1–297.2 m²",
    unitTypes: [
      { label: "2 bedrooms, garden view", bathrooms: "2 bathrooms + WC", area: "216.1 m², of which 123.8 m² interior" },
      { label: "2 bedrooms, sea view", bathrooms: "2 bathrooms + WC", area: "216.1 m², of which 123.8 m² interior" },
      { label: "3 bedrooms, garden view", bathrooms: "3 bathrooms + WC", area: "297.2 m², of which 181.25 m² interior" },
      { label: "3 bedrooms, sea view", bathrooms: "3 bathrooms + WC", area: "297.2 m², of which 181.25 m² interior" },
    ],
    highlights: [
      { title: "Four options", text: "A 2-bedroom home from 7.9M THB; an extra 1M THB buys a sea view or a third bedroom with a garden view." },
      { title: "Plenty of outdoor space", text: "The plans show 92.3 / 115.95 m² of outdoor areas — terrace, pool and a covered lounge." },
      { title: "En-suite for every bedroom", text: "Plus a separate WC — a convenient layout for family and guests." },
      { title: "Own pool and parking", text: "Pools of 23.8 / 28.9 m²; the larger house has room for two cars." },
    ],
    keyFacts: [
      { label: "Location", value: "Lamai, Koh Samui" },
      { label: "Types", value: "2 or 3 bedrooms; garden or sea view" },
      { label: "Plot", value: "Approx. 300–500 m², depending on the plot" },
      { label: "Ownership", value: "Leasehold, 30 years" },
      { label: "Pool", value: "23.8 m² / 28.9 m²" },
    ],
    features: ["Private pool", "Terrace and covered lounge", "Parking: 1 or 2 spaces", "Kitchen", "Air conditioning"],
    standard: {
      included: ["VAT", "Kitchen", "Air conditioning", "Basic pool filtration", "Building permit"],
      excluded: ["Furniture", "Land rent"],
    },
    costs: [{ label: "Land rent", value: "70,000 THB a year, paid 3 years in advance: 210,000 THB" }],
    payment: {
      intro: "Reservation 500,000 THB, credited towards the price. Instalments follow construction progress:",
      stages: [{ label: "First payment" }, { label: "Second payment" }, { label: "Third payment" }, { label: "Fourth payment" }, { label: "After handover" }],
      notes: ["For a 7.9M THB home the first 30% payment is 2,370,000 THB; after deducting the reservation, 1,870,000 THB remains."],
    },
    completion: "Payments follow construction progress; handover date to be confirmed.",
    neighbourhoodTitle: "Lamai — beach and everyday convenience",
    neighbourhood: [
      { title: "A beach you can really swim at", text: "A long, curved bay with deeper water in the middle and a calmer pace than Chaweng." },
      { title: "Three markets for the evening", text: "Lamai Night Market, Lamai Night Plaza and the market at Lotus’s Lamai." },
      { title: "Two international schools", text: "Windfield International School and Lamai International School." },
      { title: "Short trips", text: "Hin Ta and Hin Yai, Lamai Viewpoint, Overlap Stone and Wat Lamai; a separate day for Silver Beach." },
      { title: "Beach clubs and spa", text: "Zephyr and Brio Beach Club; Le SPA at The Lamai Samui and ASTROCOCO." },
    ],
    images: [
      { alt: "Infinity pool by the villa with a view of the sea and palms", caption: "Pool with sea view" },
      { alt: "White villa with pool and garden against green mountains", caption: "Villa from the garden" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Handover date", "Plot size of the chosen plot", "Availability of the sea-view options", "Price of furniture"],
  },

  "lamai-park-villas": {
    tagline: "Homes with 3–4 bedrooms. Handovers from November 2026.",
    theme: { label: "Moss" },
    kindLabel: "Villas",
    title: "Villas with private pools in Lamai",
    summary: "A small development with generous shared facilities, surrounded by tropical greenery. Homes with 3–4 bedrooms, terraces and your own pool.",
    intro: [
      "A small development with generous shared facilities, surrounded by tropical greenery, about 5 minutes from the beach. Homes with 3–4 bedrooms, terraces and your own pool.",
      "The developer's concept includes coworking, a café, a park, a playground and space for sport. The developer offers financing of up to 50% of the price for up to 5 years.",
    ],
    location: { label: "Lamai, Koh Samui", proximity: "Approx. 5 min to the beach (per the developer)" },
    ownershipNote: "Freehold or leasehold — terms depend on the buyer. Lease term and price to be confirmed for the chosen option.",
    bedroomsLabel: "3 or 4 bedrooms",
    areaLabel: "206–234 m²",
    unitTypes: [
      { label: "3 bedrooms", area: "206–220 m², plot 453–505 m²", note: "Villas C7, C8 (14.4M THB) and B6 (15.5M THB)" },
      { label: "4 bedrooms", area: "234 m², plot 420 m²", note: "Villas A13, A14, A15" },
    ],
    highlights: [
      { title: "Room for longer stays", text: "Homes of 206–234 m² with 3 or 4 bedrooms — for guests and a separate workspace." },
      { title: "Private outdoor living", text: "A 24.5 m² pool and 89–100 m² terraces — meals, loungers and life outdoors." },
      { title: "A development with facilities", text: "The developer's concept includes coworking, a café, a park, a playground and space for sport." },
      { title: "Payment spread over time", text: "25% at contract, 25% at handover and financing of up to 50% of the price for up to 5 years." },
    ],
    keyFacts: [
      { label: "Location", value: "Lamai, approx. 5 min to the beach" },
      { label: "Types", value: "3 or 4 bedrooms" },
      { label: "Plot", value: "420–505 m²" },
      { label: "Ownership", value: "Freehold or leasehold" },
      { label: "Handovers", value: "From November 2026" },
    ],
    features: ["Private 24.5 m² pool", "Terraces 89–100 m²", "Parking 25–27 m²", "Coworking and café", "Park and playground"],
    standard: {
      included: ["Private pool", "Parking"],
      note: "The renderings show the interior concept. Furniture and fit-out to be confirmed with the developer.",
    },
    costs: [
      { label: "Freehold / leasehold", value: "Purchase terms, lease term and price to be confirmed for the chosen option" },
      { label: "Fees", value: "Legal and transaction costs and maintenance fees to be confirmed" },
      { label: "Developer financing", value: "Up to 50% of the price for up to 5 years; interest, fees and security to be agreed" },
    ],
    payment: {
      stages: [{ label: "At contract signing" }, { label: "At key handover" }, { label: "Developer financing (up to 5 years)" }],
      notes: ["Example for 14,400,000 THB: 3,600,000 THB at contract and at handover each; financing of up to 7,200,000 THB."],
    },
    completion: "Handovers from November 2026; the handover of the chosen villa is set in the contract.",
    neighbourhoodTitle: "Lamai — beach and everyday convenience",
    neighbourhood: [
      { title: "A sandy bay", text: "The central part of the beach has deeper water; restaurants on the sand make a whole day by the sea easy." },
      { title: "Local food", text: "Lamai Night Market, Lamai Night Plaza and the market at Lotus’s Lamai." },
      { title: "Two international schools", text: "Windfield International School and Lamai International School." },
      { title: "Lunch on the beach", text: "Baobab by the sea and Beach Republic with its lounge area; massage salons in the centre." },
      { title: "Sport all year round", text: "Muay Thai at Punch it Gym and the air-conditioned Punch it Performance gym." },
      { title: "Short trips", text: "Hin Ta and Hin Yai, Lamai Viewpoint and the small bay of Silver Beach." },
    ],
    images: [
      { alt: "Pool in the garden with a thatched pavilion", caption: "Pool and pavilion" },
      { alt: "Two-storey villa with a stone wall, pool and pavilion", caption: "Villa with pool" },
      { alt: "Two-storey villas among tropical plants along the estate road", caption: "The development" },
      { alt: "Living room with a white sofa and windows onto the garden", caption: "Living room" },
      { alt: "Kitchen counter with a view of the pool", caption: "Kitchen with pool view" },
      { alt: "Dining room with a long table and rattan lamps", caption: "Dining room" },
      { alt: "Bedroom with a concrete wall and access to the balcony", caption: "Bedroom" },
      { alt: "Kitchen with island and stairs to the upper floor", caption: "Kitchen" },
    ],
    exchangeNote: "Prices in THB. The house area does not include all terraces and outdoor elements.",
    toConfirm: ["Ownership (freehold / leasehold) for the chosen villa, lease term and price", "Furniture and fit-out", "Legal, transaction and maintenance costs", "Financing terms"],
  },

  "lamai-family-villas": {
    tagline: "16 single-storey villas with 3 bedrooms and a pool.",
    theme: { label: "Terracotta" },
    kindLabel: "Villas",
    title: "Villa with a private pool in Lamai",
    summary: "A small development of 16 single-storey villas in tropical greenery. Three bedrooms with en-suites, an open living room with kitchen and a large terrace.",
    intro: [
      "A small development of 16 single-storey villas in tropical greenery. Three bedrooms with en-suites, an open living room with kitchen and a large terrace — for stays with family or friends.",
      "The living room with kitchen and dining is 52 m², the bedrooms 22.6, 20.3 and 14.9 m². A 32.6 m² pool, a 64.5 m² terrace, a 26 m² garage and storage; plots from approx. 420 to 674.6 m².",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Land lease (leasehold) until 2055. Exact term and conditions to be confirmed in the contract.",
    bedroomsLabel: "3 bedrooms",
    areaLabel: "267.7 m² in total",
    totalUnits: { label: "single-storey villas" },
    unitTypes: [
      {
        label: "3 bedrooms",
        bathrooms: "3 bathrooms + guest toilet",
        area: "267.7 m² incl. terrace, pool and garage",
        note: "8,862,500–10,291,250 THB depending on the plot (approx. 420–674.6 m²); layouts A and B",
      },
    ],
    highlights: [
      { title: "Privacy for a family or three couples", text: "3 bedrooms and 3 separate bathrooms; an extra guest toilet by the living area." },
      { title: "52 m² of shared living space", text: "Living room, kitchen and dining — room for family cooking and a big table." },
      { title: "32.6 m² pool, 64.5 m² terrace", text: "Breakfast outdoors, loungers and dinner by the water — without sharing with other guests." },
      { title: "Only 16 villas, all single-storey", text: "An intimate scale with everything on one level." },
    ],
    keyFacts: [
      { label: "Location", value: "Lamai, Koh Samui" },
      { label: "Layout", value: "3 bedrooms, 3 bathrooms, toilet" },
      { label: "Plot", value: "Approx. 420–674.6 m²" },
      { label: "Ownership", value: "Leasehold until 2055" },
      { label: "Construction", value: "Approx. 6–8 months" },
    ],
    features: ["Private 32.6 m² pool", "Terrace 64.5 m²", "Garage / carport 26 m²", "Storage 6 m²", "Single-storey layout"],
    standard: {
      included: ["Private pool", "Garage or carport", "Storage room"],
      note: "Furnishing and finishing standard are set out in the contract.",
    },
    costs: [
      { label: "Land rent", value: "Approx. 60,000–90,000 THB a year. No rent until November 2030, then paid 5 years in advance, rising 5% every 5 years." },
      { label: "Common fee", value: "30,000 THB a year — common areas and waste collection" },
      { label: "Utilities", value: "Billed separately" },
    ],
    payment: {
      stages: [{ label: "Reservation" }, { label: "Contract signing" }, { label: "Structure" }, { label: "Finishing" }, { label: "Handover" }],
      notes: ["For the cheapest villa (8,862,500 THB) the reservation is 886,250 THB."],
    },
    completion: "Approximately 6–8 months; timing and furnishing to be confirmed.",
    neighbourhoodTitle: "Lamai — beach, local life and active days",
    neighbourhood: [
      { title: "A beach for walkers and swimmers", text: "A long bay; the middle section has deeper water closer to shore. Conditions depend on the weather and waves." },
      { title: "Three ideas for the evening", text: "Lamai Night Market, Lamai Night Plaza and VIA Village." },
      { title: "Two international schools", text: "Windfield (British and French tracks) and Lamai International School for children aged 3–11." },
      { title: "Beach clubs and spa", text: "Brio and Zephyr Beach Club; Le SPA at The Lamai Samui." },
      { title: "Set up for living", text: "Lotus’s and Makro in Lamai, restaurants, pharmacies and everyday services." },
    ],
    images: [
      { alt: "Single-storey villa with pool and lawn in the shade of trees", caption: "Villa from the garden" },
      { alt: "Pool in front of the villa's glazed living area", caption: "Pool and terrace" },
      { alt: "Villa with a covered parking space", caption: "Driveway and garage" },
      { alt: "Living room with dining area and kitchen island", caption: "Living and dining" },
      { alt: "Bedroom with glazing onto the garden", caption: "Bedroom" },
      { alt: "Bathroom with a freestanding bathtub and two basins", caption: "Bathroom" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Exact lease term and conditions", "Construction timing", "Furnishing", "Plot availability and prices"],
  },

  "lamai-central-villas": {
    tagline: "6 pool villas, approx. 200 m from the beach. Furniture included.",
    theme: { label: "Clay" },
    kindLabel: "Villas",
    title: "Villas with private pools in central Lamai",
    summary:
      "A small development of 6 two-bedroom villas, approx. 200 m from the beach. Tropical interiors, a private pool and full furnishing — a holiday home or a home to rent out.",
    intro: [
      "A small development of 6 two-bedroom villas, approx. 200 m from the beach in central Lamai. Tropical interiors, a private pool and full furnishing.",
      "Restaurants and shops within a minute, the night market in 3 minutes, the beach in 5 minutes on foot. Handed over turnkey, with an outdoor shower by the pool.",
    ],
    location: { label: "Central Lamai, Koh Samui", proximity: "Approx. 200 m from the beach (per the developer)" },
    ownershipNote: "Leasehold — a 30-year land lease. Land rent paid separately: 6,900–8,700 THB a month.",
    bedroomsLabel: "2 bedrooms",
    areaLabel: "70–73 m² interior",
    totalUnits: { label: "villas in the development" },
    unitTypes: [
      { label: "2 bedrooms, villas 2, 4, 6", area: "70–73 m² interior, terrace 14–20 m², plot 162–197 m²" },
      { label: "2 bedrooms, villas 1, 3, 5", area: "71 m² interior, terrace 20 m², plot 189–204 m²" },
    ],
    highlights: [
      { title: "Approx. 200 m to the beach", text: "Morning coffee by the sea and a walk on the sand without arranging transport." },
      { title: "Only 6 homes", text: "A small development, and every villa has its own pool." },
      { title: "Furniture included", text: "A turnkey home — fewer purchases and tasks before your first stay." },
      { title: "Central Lamai on foot", text: "Restaurants and shops within a minute, night market in 3 minutes, beach in 5 minutes." },
    ],
    keyFacts: [
      { label: "Location", value: "Central Lamai, approx. 200 m from the beach" },
      { label: "Layout", value: "2 bedrooms" },
      { label: "Plot", value: "162–204 m²" },
      { label: "Ownership", value: "Leasehold, 30 years" },
      { label: "Construction", value: "7 months from start" },
    ],
    features: ["Private pool", "Outdoor shower", "Terrace 14–20 m²", "Furniture included", "Turnkey finishing"],
    standard: {
      included: ["Furniture", "Turnkey finishing", "Private pool", "Outdoor shower"],
      excluded: ["Land rent"],
    },
    costs: [{ label: "Annual land rent", value: "82,800–104,400 THB depending on the villa. Schedule and any increases to be confirmed." }],
    payment: {
      stages: [
        { label: "Reservation" },
        { label: "Registration and start of construction" },
        { label: "Foundations" },
        { label: "Ceiling slab and roof" },
        { label: "Interior finishing" },
        { label: "Key handover" },
      ],
      notes: ["For the cheapest villa the reservation is 720,000 THB."],
    },
    completion: "7 months from the start of construction.",
    neighbourhoodTitle: "Lamai — beach and everyday convenience",
    neighbourhood: [
      { title: "A beach for walks and swimming", text: "A long bay with deeper water in the middle and a calmer pace than Chaweng." },
      { title: "Evening street food", text: "Lamai Night Market, Lamai Night Plaza and the market at Lotus’s Lamai." },
      { title: "Two international schools", text: "Windfield International School and Lamai International School." },
      { title: "Relaxation and activity", text: "Beach clubs and seafront restaurants such as Baobab; Muay Thai at Punch it Gym." },
      { title: "Short trips", text: "Hin Ta and Hin Yai, Lamai Viewpoint and the small bay of Silver Beach." },
    ],
    images: [
      { alt: "Villa with thatched roof, arched windows and a pool on the terrace", caption: "Villa with pool" },
      { alt: "Lane between villas with terraces and bamboo fences", caption: "Lane in the development" },
      { alt: "Oval pool on a wooden deck by the villa", caption: "Pool on the deck" },
      { alt: "Living room with kitchen under a bamboo ceiling", caption: "Living room with kitchen" },
      { alt: "Living room with a curved sofa and arched doors", caption: "Living room" },
      { alt: "Bedroom with arched niches and a backlit bed", caption: "Bedroom" },
      { alt: "Bathroom with a wooden basin and arched window", caption: "Bathroom" },
      { alt: "The development at dusk with a lit lane", caption: "The development in the evening" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Construction start date", "Land rent payment schedule and any increases", "Villa availability"],
  },
  "tiva-lamai": {
    "tagline": "21 villas with pools, 1 or 2 bedrooms. From 3.69M THB.",
    "theme": {
      "label": "Dawn"
    },
    "kindLabel": "Villas",
    "title": "Villas with private pools 250 m from Lamai Beach",
    "summary": "A small development of 21 villas with private pools, about 250 m from Lamai Beach. Layouts with 1 or 2 bedrooms and 50–80 m² terraces.",
    "intro": [
      "TIVA is a small development of 21 villas with private pools on a 4,800 m² plot, about 250 m from Lamai Beach. The night market, Wat Lamai temple and the Lotus’s supermarket are all within walking distance.",
      "The name means the time of light — from sunrise to sunset. The homes open up to sun, breeze and greenery, and the interiors combine wood, natural materials and warm earth tones.",
      "The development has 19 Mira villas with one bedroom and 2 Aura villas with two. Each has a private pool, a large terrace joined to the living room and an en-suite bedroom overlooking the pool."
    ],
    "location": {
      "label": "Lamai, Koh Samui",
      "proximity": "Approx. 250 m to Lamai Beach (per the developer)"
    },
    "ownershipNote": "Leasehold — the land lease is included in the prices shown. Lease term and conditions to be confirmed.",
    "bedroomsLabel": "1 or 2 bedrooms",
    "areaLabel": "100–160 m² (interiors 38.5–67.6 m²)",
    "totalUnits": {
      "label": "21 villas in the development"
    },
    "unitTypes": [
      {
        "label": "Mira — 1 bedroom",
        "bathrooms": "1 bathroom",
        "area": "100 m²: bedroom 12.5 m², living room with kitchen 18 m², terrace 50 m², pool 11.5 m²; plot 150–200 m²",
        "note": "With furniture package: 4,290,000 THB"
      },
      {
        "label": "Aura — 2 bedrooms",
        "bathrooms": "2 bathrooms",
        "area": "160 m²: bedrooms 14 and 12.6 m², living room with kitchen 25 m², terrace 80 m², pool 12.4 m²; plot 270–292 m²",
        "note": "With furniture package: 6,290,000 THB"
      }
    ],
    "highlights": [
      {
        "title": "250 m to the beach",
        "text": "Lamai Beach approx. 250 m, night market approx. 300 m, Wat Lamai approx. 400 m and Lotus’s approx. 450 m — all on foot."
      },
      {
        "title": "A small home with a big outdoors",
        "text": "Of the Mira villa’s 100 m², 61.5 m² is terrace and pool — the living room opens straight onto the water."
      },
      {
        "title": "Bedrooms facing the pool",
        "text": "Every bedroom has its own bathroom and a window onto the private pool."
      },
      {
        "title": "A secure development",
        "text": "Guards and CCTV around the clock, secure parking, digital door locks and magnetic sensors."
      }
    ],
    "keyFacts": [
      {
        "label": "Location",
        "value": "Lamai, approx. 250 m to the beach"
      },
      {
        "label": "Development",
        "value": "21 villas on a 4,800 m² plot"
      },
      {
        "label": "Layouts",
        "value": "1 bedroom (Mira) or 2 bedrooms (Aura)"
      },
      {
        "label": "Villa plot",
        "value": "150–292 m²"
      },
      {
        "label": "Ownership",
        "value": "Leasehold, lease included"
      }
    ],
    "features": [
      "Private pool 11.5–12.4 m²",
      "Terrace 50–80 m²",
      "En-suite bedrooms overlooking the pool",
      "24-hour guards and CCTV",
      "24-hour secure parking",
      "Digital lock and magnetic sensors"
    ],
    "standard": {
      "included": [
        "Land lease (included in the price)",
        "Private pool",
        "Digital door lock",
        "Magnetic sensors"
      ],
      "excluded": [
        "Furniture package (prices with furniture shown separately)",
        "Utilities"
      ],
      "note": "Shared parking, guarded around the clock. The renderings show the interior concept; the furniture package scope is to be confirmed."
    },
    "costs": [
      {
        "label": "Lease included",
        "value": "Mira 1,500,000 THB, Aura 2,000,000 THB — included in the prices shown"
      },
      {
        "label": "Common fee",
        "value": "2,500 THB a month; utilities billed separately"
      },
      {
        "label": "Fees",
        "value": "Legal and transaction costs to be confirmed"
      }
    ],
    "payment": {
      "intro": "Reservation according to the price sheet: 100,000 THB. A staged schedule is available — the applicable payment plan is to be confirmed.",
      "notes": [
        "First building instalment for the Mira villa: 15% — 328,500 THB."
      ]
    },
    "completion": "Construction and handover dates to be confirmed with the developer.",
    "neighbourhoodTitle": "Lamai — everything within walking distance",
    "neighbourhood": [
      {
        "title": "Beach, market and shopping",
        "text": "Lamai Beach approx. 250 m, Lamai Night Market approx. 300 m and the Lotus’s Lamai supermarket approx. 450 m."
      },
      {
        "title": "Wat Lamai temple",
        "text": "The temple and its cultural hall are approx. 400 m from the development."
      },
      {
        "title": "Restaurants and cafés",
        "text": "Thai and international food, including Cocoon Viewpoint Restaurant, The Dining Room, Sabiang Lay, Whale Cafe and The Islander Grill."
      },
      {
        "title": "Beach clubs",
        "text": "The Red Elephant, Dune Beach Club Samui and Teddy Weed Beach."
      },
      {
        "title": "International schools",
        "text": "Windfield International School and Lamai International School."
      },
      {
        "title": "Hospitals",
        "text": "Bangkok Hospital Samui, Bandon International Hospital, Thai International Hospital and Samui International Hospital."
      }
    ],
    "images": [
      {
        "alt": "Villa with a thatched roof, pool and terrace dining area against green hills",
        "caption": "Villa with pool"
      },
      {
        "alt": "Mira villa with a glazed living room, terrace and loungers",
        "caption": "Mira villa — 1 bedroom"
      },
      {
        "alt": "Aura villa with a pool behind a wooden fence",
        "caption": "Aura villa — 2 bedrooms"
      },
      {
        "alt": "Thatched villas among green hills, aerial view",
        "caption": "The development from above"
      },
      {
        "alt": "Villa roofs and private pools up close",
        "caption": "Villas and pools"
      },
      {
        "alt": "Family at the table on the terrace, with a grill and pool",
        "caption": "Terrace with dining area"
      },
      {
        "alt": "Covered terrace with loungers, a table and a ceiling fan",
        "caption": "Covered terrace"
      },
      {
        "alt": "Pool by the terrace with a view of the hills",
        "caption": "Pool"
      },
      {
        "alt": "Living room with kitchen, a light sofa and a window onto greenery",
        "caption": "Living room with kitchen"
      },
      {
        "alt": "Dining area by the living room with rattan lamps",
        "caption": "Dining area"
      },
      {
        "alt": "Bedroom with rattan lamps and wooden accents",
        "caption": "Bedroom"
      },
      {
        "alt": "Bathroom with two basins and a rain shower",
        "caption": "Bathroom"
      },
      {
        "alt": "Mira floor plan: en-suite bedroom, living room with kitchen, terrace and pool",
        "caption": "Mira floor plan"
      },
      {
        "alt": "Aura floor plan: two en-suite bedrooms, living room with kitchen, terrace and pool",
        "caption": "Aura floor plan"
      }
    ],
    "exchangeNote": "Prices in THB. Base prices without the furniture package. The villa area given by the developer includes the terrace and pool.",
    "toConfirm": [
      "Availability of the Mira and Aura villas",
      "Lease term and conditions",
      "Construction and handover dates",
      "Payment schedule",
      "Scope of the furniture package",
      "Legal and transaction costs"
    ]
  },
  "siam-harmony-residence": {
    "tagline": "Pool villas, 2 or 3 bedrooms. From 5.8M THB.",
    "theme": {
      "label": "Teak"
    },
    "kindLabel": "Villas",
    "title": "Villas with private pools on Lamai’s green hillside",
    "summary": "A development of 30 single-storey villas with private pools in a quiet, green part of Lamai. 2 or 3 bedrooms, each with its own bathroom.",
    "intro": [
      "Siam Harmony is a development of 30 villas in a quiet, green part of Lamai, on the hillside towards the mountains. The beach and Lamai centre are about 8 minutes’ drive away, the main road about 4 minutes.",
      "Every villa has a private 7 × 3 m pool, a 30 m² terrace and its own garden. The living room with an open, fully equipped kitchen opens through large sliding doors straight onto the terrace. The bedrooms have air conditioning and their own bathrooms.",
      "Phase 3 is on sale. The developer’s concept also includes a shared pool with a pool house, a club house with a restaurant, a pétanque court and a playground."
    ],
    "location": {
      "label": "Lamai, Koh Samui",
      "proximity": "Approx. 8 min drive to Lamai Beach (per the developer)"
    },
    "ownershipNote": "Leasehold — land lease until 2057, no company needed. How the lease and the building are registered is to be confirmed.",
    "bedroomsLabel": "2 or 3 bedrooms",
    "areaLabel": "81–104 m² interiors, plot 266–304 m²",
    "totalUnits": {
      "label": "30 villas in the development"
    },
    "unitTypes": [
      {
        "label": "2 bedrooms",
        "bathrooms": "2 bathrooms",
        "area": "81 m² interiors, terrace 30 m², pool 21 m², garden 112 m²; plot 266 m²",
        "note": "Two 23 m² bedrooms with bathrooms, living room with kitchen 35 m²"
      },
      {
        "label": "3 bedrooms",
        "bathrooms": "3 bathrooms",
        "area": "104 m² interiors, terrace 30 m², pool 21 m², garden 123 m²; plot 304 m²",
        "note": "Three 22 m² bedrooms with bathrooms"
      }
    ],
    "highlights": [
      {
        "title": "Pool and garden at every villa",
        "text": "A private 7 × 3 m pool, a 30 m² terrace and a landscaped 112–123 m² garden."
      },
      {
        "title": "Every bedroom with a bathroom",
        "text": "2 or 3 bedrooms of 22–23 m², all air-conditioned with their own bathroom."
      },
      {
        "title": "Quiet, yet close to the centre",
        "text": "Green hillside surroundings; Lamai Beach and centre approx. 8 min, Lotus’s approx. 7 min by car."
      },
      {
        "title": "Equipped kitchen included",
        "text": "Open living room with a kitchen and appliances included in the villa price."
      }
    ],
    "keyFacts": [
      {
        "label": "Location",
        "value": "Lamai, mountain side"
      },
      {
        "label": "Development",
        "value": "30 villas, phase 3 on sale"
      },
      {
        "label": "Layouts",
        "value": "2 or 3 bedrooms"
      },
      {
        "label": "Plot",
        "value": "266–304 m²"
      },
      {
        "label": "Ownership",
        "value": "Leasehold until 2057"
      }
    ],
    "features": [
      "Private 7 × 3 m pool",
      "Terrace 30 m²",
      "Garden 112–123 m²",
      "Bedrooms with bathrooms and A/C",
      "Equipped kitchen with appliances",
      "Shared pool and playground"
    ],
    "standard": {
      "included": [
        "Villa and land plot",
        "Fully equipped kitchen with appliances",
        "Terrace",
        "Private pool",
        "Landscaped garden"
      ],
      "excluded": [
        "Furniture and decoration package: 300,000 THB (2 bed) / 350,000 THB (3 bed)"
      ],
      "note": "The renderings show the furniture package. We will send the materials and finishes specification on request."
    },
    "costs": [
      {
        "label": "Annual fee",
        "value": "50,000 THB per the brochure (common gardens, street lighting, garbage collection, pool house and playground access); indexed to inflation. The developer’s description gives 55,000 / 62,000 THB — to be confirmed"
      },
      {
        "label": "Lease registration",
        "value": "1.1% of the price, paid by the buyer per the brochure"
      },
      {
        "label": "House registration",
        "value": "Split 50/50 with the seller; amount to be confirmed"
      }
    ],
    "payment": {
      "intro": "Payments in stages according to construction progress; full amount before key handover. Amounts for phase-3 prices will be confirmed at reservation.",
      "stages": [
        {
          "label": "Reservation"
        },
        {
          "label": "Start of construction"
        },
        {
          "label": "Foundation completion"
        },
        {
          "label": "Roof structure completion"
        },
        {
          "label": "Interior finishing"
        },
        {
          "label": "Key handover"
        }
      ]
    },
    "completion": "Construction and handover dates for phase 3 to be confirmed with the developer.",
    "neighbourhoodTitle": "Lamai — green hillside, close to the centre",
    "neighbourhood": [
      {
        "title": "Lamai Beach and centre",
        "text": "Approx. 8 min by car; night market approx. 10 min."
      },
      {
        "title": "Shopping",
        "text": "Lotus’s approx. 7 min and Makro approx. 9 min by car."
      },
      {
        "title": "International school",
        "text": "Windfield International School approx. 6 min by car."
      },
      {
        "title": "Hospital",
        "text": "Bangkok Hospital Samui approx. 20 min by car."
      },
      {
        "title": "Chaweng",
        "text": "The island’s busiest area approx. 25 min by car."
      },
      {
        "title": "Airport",
        "text": "Samui Airport approx. 30 min by car."
      }
    ],
    "images": [
      {
        "alt": "Terrace with rattan furniture by the pool, garden with bamboo and a stone wall with a waterfall behind",
        "caption": "Terrace with pool"
      },
      {
        "alt": "Single-storey villa in the evening, with loungers and a lit pool in front of glazed bedrooms",
        "caption": "Villa in the evening"
      },
      {
        "alt": "Villa at dusk with pool, loungers and a covered seating area",
        "caption": "Pool and terrace at dusk"
      },
      {
        "alt": "Living room with a corner sofa, dining table and open kitchen",
        "caption": "Living room with kitchen"
      },
      {
        "alt": "Living room in the evening with a view through sliding doors to the pool",
        "caption": "Living room in the evening"
      },
      {
        "alt": "Bedroom with an open wardrobe, desk and access to the terrace",
        "caption": "Bedroom with wardrobe"
      },
      {
        "alt": "Bright bedroom with a wooden bed and a window onto the garden",
        "caption": "Bedroom"
      },
      {
        "alt": "Shared pool with loungers and the covered club house restaurant",
        "caption": "Shared pool and club house"
      }
    ],
    "exchangeNote": "Phase-3 prices per the developer, in THB. The April 2026 brochure gives other amounts — we will confirm the current price list before reservation.",
    "toConfirm": [
      "Current phase-3 price list and available villas",
      "How the lease is registered (to the buyer or a sub-lease) and building ownership",
      "Lease extension options after 2057",
      "Amount and scope of the annual fee",
      "Construction and handover dates, protection of payments",
      "Which shared facilities already operate",
      "Short-term rental licence"
    ]
  },
};
