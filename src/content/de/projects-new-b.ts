import type { ProjectOverlay } from "../types";

const thbNote = "Preise in THB laut Preisliste des Bauträgers.";

export const deNewB: Record<string, ProjectOverlay> = {
  "lamai-lagoon-residences": {
    tagline: "Apartments ca. 500 m vom Strand, mit Pool im Lagunenstil.",
    theme: { label: "Marine" },
    kindLabel: "Apartments",
    title: "Großzügige Apartments in Lamai",
    summary:
      "Apartments mit 1–3 Schlafzimmern, ca. 500 m vom Strand, mit Pool im Lagunenstil und tropischem Garten. Ein eigenes Zuhause auf der Insel mit Resort-Annehmlichkeiten.",
    intro: [
      "Apartments mit 1–3 Schlafzimmern, ca. 500 m vom Strand, mit Pool im Lagunenstil und tropischem Garten — 91 Einheiten in 4 niedrigen Gebäuden.",
      "Der Preis umfasst Möbel und schlüsselfertigen Ausbau. In der Anlage: Pool, Fitness und Sauna, 78 Parkplätze, E-Ladestation, Zugangskontrolle und 24-Stunden-Sicherheit. Ausgewählte Einheiten sind als Foreign Freehold erhältlich.",
    ],
    location: { label: "Lamai, Koh Samui", proximity: "Ca. 500 m zum Strand (laut Bauträger)" },
    ownershipNote:
      "Freehold. Ausgewählte Einheiten in der Ausländerquote (Foreign Freehold); die „ab“-Preise für 1 und 2 Schlafzimmer beziehen sich auf die thailändische Quote. Günstigste Einheit mit Foreign Freehold: 6.632.080 THB.",
    bedroomsLabel: "1, 2 oder 3 Schlafzimmer",
    areaLabel: "67,61–157,98 m²",
    totalUnits: { label: "Apartments in 4 Gebäuden" },
    unitTypes: [
      { label: "1 Schlafzimmer", area: "67,61–96,52 m²", note: "Foreign Freehold ab 6.632.080 THB" },
      { label: "2 Schlafzimmer", area: "101,76–130,11 m²" },
      { label: "3 Schlafzimmer", area: "157,98 m²", note: "Einheit B-101, Poolblick" },
    ],
    highlights: [
      { title: "Viel Fläche schon mit 1 Schlafzimmer", text: "Ab 67,61 m² — mehr Platz für Homeoffice und längere Aufenthalte als ein typisches Studio." },
      { title: "Ca. 500 m zum Strand", text: "Laut Bauträger lässt sich der Morgenspaziergang ans Meer in den Alltag einbauen." },
      { title: "Pool, Fitness und Sauna", text: "Erholung und Training vor Ort, ohne eigenen Pool und Garten zu pflegen." },
      { title: "Foreign Freehold", text: "Ausgewählte Einheiten mit Volleigentum für Ausländer, je nach verfügbarer Quote." },
    ],
    keyFacts: [
      { label: "Lage", value: "Lamai, ca. 500 m vom Strand" },
      { label: "Grundrisse", value: "1, 2 oder 3 Schlafzimmer" },
      { label: "Anlage", value: "91 Apartments, 4 niedrige Gebäude" },
      { label: "Eigentumsform", value: "Freehold" },
      { label: "Fertigstellung", value: "Geplant Ende 2028" },
    ],
    features: ["Pool im Lagunenstil", "Fitness", "Sauna", "Tropischer Garten", "78 Parkplätze", "E-Ladestation", "24-Stunden-Sicherheit"],
    standard: {
      included: ["Möbel", "Schlüsselfertiger Ausbau"],
      note: "Das Apartment wird nach Fertigstellung bezugsfertig übergeben. Ausblicke laut Preisliste: Pool, Garten und Pool, Berge, Stadt, Garten.",
    },
    costs: [
      { label: "Unterhalt", value: "60 THB/m² im Monat, ein Jahr im Voraus zahlbar — z. B. für 72,88 m²: ca. 4.373 THB im Monat" },
      { label: "Rücklagefonds", value: "Einmalig 600 THB/m² — für 72,88 m²: 43.728 THB" },
      { label: "Zähler", value: "10.000 THB für den Wasserzähler und 10.000 THB für den Stromzähler" },
      { label: "Eigentumsübertragung", value: "Gebühren trägt der Käufer — Höhe noch zu bestätigen" },
    ],
    payment: {
      intro: "Reservierung 50.000 THB; die Anrechnung regelt der Vertrag.",
      stages: [{ label: "Innerhalb von 30 Tagen" }, { label: "Erste Rate" }, { label: "Zweite Rate" }, { label: "Dritte Rate" }, { label: "Bei Eigentumsübertragung" }],
      notes: ["Raten von 15 % + 15 % + 10 % über 9 Monate verteilt."],
    },
    completion: "Geplante Fertigstellung: Ende 2028.",
    neighbourhoodTitle: "Lamai — Strand und Alltag",
    neighbourhood: [
      { title: "Ein Strand zum Spazieren und Schwimmen", text: "Eine lange Bucht mit tieferem Wasser in der Mitte und ruhigerer Atmosphäre als Chaweng." },
      { title: "Lokales Essen am Abend", text: "Lamai Night Market, Lamai Night Plaza und die Sonntags-Walking-Street." },
      { title: "Zwei internationale Schulen", text: "Windfield International School und Lamai International School." },
      { title: "Beach Club und Mittagessen am Meer", text: "Beach Republic im Norden von Lamai und Baobab am Strand; Massagesalons im Zentrum." },
      { title: "Eine aktive Woche", text: "Muay Thai im Punch it Gym, Fitness bei Punch it Performance, Tennis und Pickleball bei Shi Shi Samui." },
      { title: "Kurze Ausflüge", text: "Die Felsen Hin Ta und Hin Yai, Lamai Viewpoint und die kleine Bucht Silver Beach." },
    ],
    images: [
      { alt: "Pool im Lagunenstil zwischen abgerundeten Apartmentgebäuden", caption: "Pool im Lagunenstil" },
      { alt: "Niedrige Gebäude mit runden Balkonen zwischen Palmen", caption: "Gebäude im Garten" },
      { alt: "Fassade mit Holzakzenten und Liegen im Grün", caption: "Fassade" },
      { alt: "Balkone über dem tropischen Garten", caption: "Balkone und Garten" },
      { alt: "Helles Schlafzimmer mit Fenster zum Grün", caption: "Schlafzimmer" },
      { alt: "Bad mit freistehender Badewanne", caption: "Bad" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Quotenkennzeichnung (FQ / TQ) und Verfügbarkeit der Einheiten", "Anrechnung der Reservierung", "Gebühren der Eigentumsübertragung"],
  },

  "lamai-tropical-villas": {
    tagline: "Villen mit 3 Schlafzimmern und Pool, ab 8,9 Mio. THB.",
    theme: { label: "Bambus" },
    kindLabel: "Villen",
    title: "Villen mit 3 Schlafzimmern und privatem Pool in Lamai",
    summary: "Villen mit 3 Schlafzimmern, 3 Bädern und eigenem Pool in einem ruhigeren Teil von Lamai. Eine Variante hat Meerblick.",
    intro: [
      "Villen mit 3 Schlafzimmern und 3 Bädern, jede mit eigenem Pool von 3,5 × 6,4 m, in einem ruhigeren Teil von Lamai. Eine Variante hat Meerblick.",
      "Die Häuser mit 1–2 Schlafzimmern aus demselben Angebot des Bauträgers stellen wir separat als TIVA Lamai vor. Die Galeriebilder stammen aus der Präsentation des Bauträgers und zeigen die Villen mit 1–2 Schlafzimmern — Visualisierungen der Villen mit 3 Schlafzimmern senden wir auf Anfrage.",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Leasehold — die Grundstückspacht ist in den angegebenen Preisen enthalten. Pachtdauer und Bedingungen noch zu bestätigen.",
    bedroomsLabel: "3 Schlafzimmer",
    areaLabel: "201–215 m²",
    unitTypes: [
      { label: "3 Schlafzimmer", bathrooms: "3 Bäder", area: "201–215 m² inkl. Außenbereiche, Grundstück 233–407 m²" },
      { label: "3 Schlafzimmer, Meerblick", bathrooms: "3 Bäder", area: "201–215 m² inkl. Außenbereiche", note: "Preis inkl. 100.000 THB Rabatt" },
    ],
    highlights: [
      { title: "Viel Platz für die Familie", text: "201–215 m² inklusive Außenbereiche, 3 Schlafzimmer und 3 Bäder." },
      { title: "Eigener Pool", text: "Ein Pool von 3,5 × 6,4 m an jeder Villa." },
      { title: "Variante mit Meerblick", text: "Eine Version hat Meerblick — 9,8 Mio. THB inkl. 100.000 THB Rabatt." },
      { title: "Ruhigerer Teil von Lamai", text: "Grundstücke von 233–407 m² und 1–2 Stellplätze am Haus." },
    ],
    keyFacts: [
      { label: "Lage", value: "Lamai, Koh Samui" },
      { label: "Grundriss", value: "3 Schlafzimmer, 3 Bäder" },
      { label: "Grundstück", value: "233–407 m²" },
      { label: "Eigentumsform", value: "Leasehold, Pacht inklusive" },
      { label: "Meerblick", value: "Eine der Varianten" },
    ],
    features: ["Privater Pool 3,5 × 6,4 m", "Wachdienst und Videoüberwachung 24 h", "Digitale Schlösser und Türsensoren", "1–2 Stellplätze am Haus"],
    standard: {
      included: ["Grundstückspacht (im Preis enthalten)", "Privater Pool", "Wachdienst und Videoüberwachung 24 h"],
      excluded: ["Nebenkosten"],
      note: "1–2 Stellplätze am Haus. Möblierung noch zu bestätigen.",
    },
    costs: [
      { label: "Pacht inklusive", value: "Gebäude 6.900.000 THB + Pacht 2.000.000 THB; Variante mit Meerblick — Pacht 3.000.000 THB." },
      { label: "Gemeinschaftsgebühr", value: "Noch zu bestätigen; Nebenkosten werden separat abgerechnet" },
    ],
    payment: {
      intro: "Reservierung laut Preisblatt: 100.000 THB. Ein Ratenplan ist verfügbar — gültiger Zahlungsplan und Übergabetermin noch zu bestätigen.",
      notes: ["Erste Rate für das Gebäude: 15 % — 1.035.000 THB."],
    },
    completion: "Übergabetermin noch mit dem Bauträger zu bestätigen.",
    neighbourhoodTitle: "Lamai — Strand und Alltag",
    neighbourhood: [
      { title: "Ein Strand zum Schwimmen", text: "Eine lange, geschwungene Bucht mit tieferem Wasser in der Mitte und ruhigerem Rhythmus als Chaweng." },
      { title: "Drei Märkte, drei Abende", text: "Lamai Night Market, Lamai Night Plaza und der Markt bei Lotus’s Lamai." },
      { title: "Zwei internationale Schulen", text: "Windfield International School (britischer und französischer Zweig) und Lamai International School." },
      { title: "Ausflugsziele", text: "Hin Ta und Hin Yai, Lamai Viewpoint mit Valentine Stone, Overlap Stone und Wat Lamai." },
      { title: "Beach Clubs und Spa", text: "Zephyr und Brio Beach Club; Le SPA im The Lamai Samui und ASTROCOCO." },
      { title: "Sport jeden Tag", text: "Samui Fitness Lab (CrossFit, HYROX), Punch it Performance, Punch it Gym und Wech Pinyo Muay Thai." },
    ],
    images: [
      { alt: "Villa mit Strohdach, Pool und Essplatz im Freien, grüne Hügel im Hintergrund", caption: "Villa mit Pool — Visualisierung des Typs mit 1–2 Schlafzimmern" },
      { alt: "Terrasse mit Liegen und Tisch, Blick auf bewaldete Hügel", caption: "Terrasse — Visualisierung des Typs mit 1–2 Schlafzimmern" },
      { alt: "Wohnzimmer mit Sofa und Küche mit Theke", caption: "Wohnraum mit Küche — Visualisierung des Typs mit 1–2 Schlafzimmern" },
      { alt: "Schlafzimmer mit Rattanleuchten", caption: "Schlafzimmer — Visualisierung des Typs mit 1–2 Schlafzimmern" },
      { alt: "Bad mit zwei Waschbecken und ovalen Spiegeln", caption: "Bad — Visualisierung des Typs mit 1–2 Schlafzimmern" },
    ],
    exchangeNote: "Preise in THB.",
    toConfirm: ["Pachtdauer und -bedingungen", "Zahlungsplan und Übergabetermin", "Genaue Lage der Villen", "Verfügbarkeit der Variante mit Meerblick", "Visualisierungen der Villen mit 3 Schlafzimmern", "Gemeinschaftsgebühr und Möblierung"],
  },

  "lamai-panorama-villas": {
    tagline: "Poolvillen mit Blick ins Grüne oder aufs Meer.",
    theme: { label: "Azur" },
    kindLabel: "Villen",
    title: "Villen mit Privatpool in Lamai",
    summary: "Tropische Villen mit 2 oder 3 Schlafzimmern, großer Terrasse und eigenem Pool. Wahlweise mit Blick ins Grüne oder Meerpanorama.",
    intro: [
      "Tropische Villen mit 2 oder 3 Schlafzimmern, großer Terrasse und eigenem Pool. Wahlweise mit Blick ins Grüne oder Meerpanorama.",
      "Eigenes Bad für jedes Schlafzimmer und separates WC. Im Preis enthalten: MwSt., Küche, Klimaanlage, einfache Poolfilterung und Baugenehmigung; Möbel gegen Aufpreis.",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Leasehold — 30 Jahre Grundstückspacht, separat zu zahlen: 70.000 THB im Jahr.",
    bedroomsLabel: "2 oder 3 Schlafzimmer",
    areaLabel: "216,1–297,2 m²",
    unitTypes: [
      { label: "2 Schlafzimmer, Gartenblick", bathrooms: "2 Bäder + WC", area: "216,1 m², davon 123,8 m² innen" },
      { label: "2 Schlafzimmer, Meerblick", bathrooms: "2 Bäder + WC", area: "216,1 m², davon 123,8 m² innen" },
      { label: "3 Schlafzimmer, Gartenblick", bathrooms: "3 Bäder + WC", area: "297,2 m², davon 181,25 m² innen" },
      { label: "3 Schlafzimmer, Meerblick", bathrooms: "3 Bäder + WC", area: "297,2 m², davon 181,25 m² innen" },
    ],
    highlights: [
      { title: "Vier Varianten", text: "Ein Haus mit 2 Schlafzimmern ab 7,9 Mio. THB; 1 Mio. THB mehr bringt Meerblick oder ein drittes Schlafzimmer mit Gartenblick." },
      { title: "Viel Raum im Freien", text: "Die Pläne zeigen 92,3 / 115,95 m² Außenfläche — Terrasse, Pool und überdachte Lounge." },
      { title: "Eigenes Bad je Schlafzimmer", text: "Dazu ein separates WC — praktisch für Familie und Gäste." },
      { title: "Eigener Pool und Parkplatz", text: "Pools mit 23,8 / 28,9 m²; das größere Haus hat Platz für zwei Autos." },
    ],
    keyFacts: [
      { label: "Lage", value: "Lamai, Koh Samui" },
      { label: "Typen", value: "2 oder 3 Schlafzimmer; Garten- oder Meerblick" },
      { label: "Grundstück", value: "Ca. 300–500 m², je nach Parzelle" },
      { label: "Eigentumsform", value: "Leasehold, 30 Jahre" },
      { label: "Pool", value: "23,8 m² / 28,9 m²" },
    ],
    features: ["Privatpool", "Terrasse und überdachte Lounge", "Parkplatz: 1 oder 2 Stellplätze", "Küche", "Klimaanlage"],
    standard: {
      included: ["MwSt.", "Küche", "Klimaanlage", "Einfache Poolfilterung", "Baugenehmigung"],
      excluded: ["Möbel", "Grundstückspacht"],
    },
    costs: [{ label: "Grundstückspacht", value: "70.000 THB im Jahr, alle 3 Jahre im Voraus zahlbar: 210.000 THB" }],
    payment: {
      intro: "Reservierung 500.000 THB, wird auf den Preis angerechnet. Raten nach Baufortschritt:",
      stages: [{ label: "Erste Zahlung" }, { label: "Zweite Zahlung" }, { label: "Dritte Zahlung" }, { label: "Vierte Zahlung" }, { label: "Nach der Übergabe" }],
      notes: ["Für ein Haus zu 7,9 Mio. THB beträgt die erste Zahlung von 30 % 2.370.000 THB; abzüglich der Reservierung bleiben 1.870.000 THB."],
    },
    completion: "Zahlungen nach Baufortschritt; Übergabetermin noch zu bestätigen.",
    neighbourhoodTitle: "Lamai — Strand und Alltag",
    neighbourhood: [
      { title: "Ein Strand zum Schwimmen", text: "Eine lange, geschwungene Bucht mit tieferem Wasser in der Mitte und ruhigerem Rhythmus als Chaweng." },
      { title: "Drei Märkte für den Abend", text: "Lamai Night Market, Lamai Night Plaza und der Markt bei Lotus’s Lamai." },
      { title: "Zwei internationale Schulen", text: "Windfield International School und Lamai International School." },
      { title: "Kurze Ausflüge", text: "Hin Ta und Hin Yai, Lamai Viewpoint, Overlap Stone und Wat Lamai; ein eigener Tag für Silver Beach." },
      { title: "Beach Clubs und Spa", text: "Zephyr und Brio Beach Club; Le SPA im The Lamai Samui und ASTROCOCO." },
    ],
    images: [
      { alt: "Infinity-Pool an der Villa mit Blick aufs Meer und Palmen", caption: "Pool mit Meerblick" },
      { alt: "Weiße Villa mit Pool und Garten vor grünen Bergen", caption: "Villa vom Garten" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Übergabetermin", "Grundstücksgröße der gewählten Parzelle", "Verfügbarkeit der Varianten mit Meerblick", "Preis der Möbel"],
  },

  "lamai-park-villas": {
    tagline: "Häuser mit 3–4 Schlafzimmern. Übergaben ab November 2026.",
    theme: { label: "Moos" },
    kindLabel: "Villen",
    title: "Villen mit Privatpool in Lamai",
    summary: "Eine kleine Anlage mit großzügigen Gemeinschaftsflächen im tropischen Grün. Häuser mit 3–4 Schlafzimmern, Terrassen und eigenem Pool.",
    intro: [
      "Eine kleine Anlage mit großzügigen Gemeinschaftsflächen im tropischen Grün, etwa 5 Minuten vom Strand. Häuser mit 3–4 Schlafzimmern, Terrassen und eigenem Pool.",
      "Zum Konzept des Bauträgers gehören Coworking, Café, Park, Spielplatz und Flächen für Sport. Der Bauträger bietet eine Finanzierung von bis zu 50 % des Preises für bis zu 5 Jahre.",
    ],
    location: { label: "Lamai, Koh Samui", proximity: "Ca. 5 Min. zum Strand (laut Bauträger)" },
    ownershipNote: "Freehold oder Leasehold — Bedingungen je nach Käufer. Pachtdauer und Preis für die gewählte Variante noch zu bestätigen.",
    bedroomsLabel: "3 oder 4 Schlafzimmer",
    areaLabel: "206–234 m²",
    unitTypes: [
      { label: "3 Schlafzimmer", area: "206–220 m², Grundstück 453–505 m²", note: "Villen C7, C8 (14,4 Mio. THB) und B6 (15,5 Mio. THB)" },
      { label: "4 Schlafzimmer", area: "234 m², Grundstück 420 m²", note: "Villen A13, A14, A15" },
    ],
    highlights: [
      { title: "Platz für längere Aufenthalte", text: "Häuser mit 206–234 m² und 3 oder 4 Schlafzimmern — für Gäste und ein eigenes Arbeitszimmer." },
      { title: "Privater Außenbereich", text: "Pool mit 24,5 m² und Terrassen mit 89–100 m² — Mahlzeiten, Liegen und Leben im Freien." },
      { title: "Anlage mit Infrastruktur", text: "Laut Konzept des Bauträgers Coworking, Café, Park, Spielplatz und Flächen für Sport." },
      { title: "Zahlung über die Zeit verteilt", text: "25 % bei Vertrag, 25 % bei Übergabe und Finanzierung von bis zu 50 % für bis zu 5 Jahre." },
    ],
    keyFacts: [
      { label: "Lage", value: "Lamai, ca. 5 Min. zum Strand" },
      { label: "Typen", value: "3 oder 4 Schlafzimmer" },
      { label: "Grundstück", value: "420–505 m²" },
      { label: "Eigentumsform", value: "Freehold oder Leasehold" },
      { label: "Übergaben", value: "Ab November 2026" },
    ],
    features: ["Privatpool 24,5 m²", "Terrassen 89–100 m²", "Parkplatz 25–27 m²", "Coworking und Café", "Park und Spielplatz"],
    standard: {
      included: ["Privatpool", "Parkplatz"],
      note: "Die Visualisierungen zeigen das Einrichtungskonzept. Möbel und Ausstattung beim Bauträger zu bestätigen.",
    },
    costs: [
      { label: "Freehold / Leasehold", value: "Kaufbedingungen, Pachtdauer und Preis für die gewählte Variante noch zu bestätigen" },
      { label: "Gebühren", value: "Rechts- und Transaktionskosten sowie Unterhaltsgebühren noch zu bestätigen" },
      { label: "Finanzierung des Bauträgers", value: "Bis zu 50 % des Preises für bis zu 5 Jahre; Zinsen, Gebühren und Sicherheiten nach Vereinbarung" },
    ],
    payment: {
      stages: [{ label: "Bei Vertragsunterzeichnung" }, { label: "Bei Schlüsselübergabe" }, { label: "Finanzierung des Bauträgers (bis 5 Jahre)" }],
      notes: ["Beispiel für 14.400.000 THB: je 3.600.000 THB bei Vertrag und bei Übergabe; Finanzierung bis 7.200.000 THB."],
    },
    completion: "Übergaben ab November 2026; die Übergabe der gewählten Villa regelt der Vertrag.",
    neighbourhoodTitle: "Lamai — Strand und Alltag",
    neighbourhood: [
      { title: "Eine Sandbucht", text: "Der mittlere Strandabschnitt hat tieferes Wasser; Restaurants am Sand machen einen ganzen Tag am Meer leicht." },
      { title: "Lokales Essen", text: "Lamai Night Market, Lamai Night Plaza und der Markt bei Lotus’s Lamai." },
      { title: "Zwei internationale Schulen", text: "Windfield International School und Lamai International School." },
      { title: "Mittagessen am Strand", text: "Baobab am Meer und Beach Republic mit Loungebereich; im Zentrum Massagesalons." },
      { title: "Sport das ganze Jahr", text: "Muay Thai im Punch it Gym und das klimatisierte Punch it Performance." },
      { title: "Kurze Ausflüge", text: "Hin Ta und Hin Yai, Lamai Viewpoint und die kleine Bucht Silver Beach." },
    ],
    images: [
      { alt: "Pool im Garten mit strohgedecktem Pavillon", caption: "Pool und Pavillon" },
      { alt: "Zweigeschossige Villa mit Steinwand, Pool und Pavillon", caption: "Villa mit Pool" },
      { alt: "Zweigeschossige Villen zwischen tropischen Pflanzen an der Anliegerstraße", caption: "Die Anlage" },
      { alt: "Wohnzimmer mit weißem Sofa und Fenstern zum Garten", caption: "Wohnzimmer" },
      { alt: "Küchenarbeitsplatte mit Blick auf den Pool", caption: "Küche mit Poolblick" },
      { alt: "Esszimmer mit langem Tisch und Rattanleuchten", caption: "Esszimmer" },
      { alt: "Schlafzimmer mit Betonwand und Zugang zum Balkon", caption: "Schlafzimmer" },
      { alt: "Küche mit Insel und Treppe ins Obergeschoss", caption: "Küche" },
    ],
    exchangeNote: "Preise in THB. Die Hausfläche umfasst nicht alle Terrassen und Außenelemente.",
    toConfirm: ["Eigentumsform (Freehold / Leasehold) der gewählten Villa, Pachtdauer und Preis", "Möbel und Ausstattung", "Rechts-, Transaktions- und Unterhaltskosten", "Finanzierungsbedingungen"],
  },

  "lamai-family-villas": {
    tagline: "16 eingeschossige Villen mit 3 Schlafzimmern und Pool.",
    theme: { label: "Terrakotta" },
    kindLabel: "Villen",
    title: "Villa mit Privatpool in Lamai",
    summary: "Eine kleine Anlage mit 16 eingeschossigen Villen im tropischen Grün. Drei Schlafzimmer mit eigenen Bädern, offenes Wohnzimmer mit Küche und große Terrasse.",
    intro: [
      "Eine kleine Anlage mit 16 eingeschossigen Villen im tropischen Grün. Drei Schlafzimmer mit eigenen Bädern, offenes Wohnzimmer mit Küche und große Terrasse — für Aufenthalte mit Familie oder Freunden.",
      "Wohnzimmer mit Küche und Essbereich: 52 m², Schlafzimmer 22,6, 20,3 und 14,9 m². Pool 32,6 m², Terrasse 64,5 m², Garage 26 m² und Abstellraum; Grundstücke von ca. 420 bis 674,6 m².",
    ],
    location: { label: "Lamai, Koh Samui" },
    ownershipNote: "Grundstückspacht (Leasehold) bis 2055. Genaue Dauer und Bedingungen im Vertrag zu bestätigen.",
    bedroomsLabel: "3 Schlafzimmer",
    areaLabel: "267,7 m² gesamt",
    totalUnits: { label: "eingeschossige Villen" },
    unitTypes: [
      {
        label: "3 Schlafzimmer",
        bathrooms: "3 Bäder + Gäste-WC",
        area: "267,7 m² inkl. Terrasse, Pool und Garage",
        note: "8.862.500–10.291.250 THB je nach Grundstück (ca. 420–674,6 m²); Grundrisse A und B",
      },
    ],
    highlights: [
      { title: "Privatsphäre für eine Familie oder drei Paare", text: "3 Schlafzimmer und 3 eigene Bäder; ein zusätzliches Gäste-WC am Wohnbereich." },
      { title: "52 m² gemeinsamer Wohnbereich", text: "Wohnzimmer, Küche und Essbereich — Platz zum gemeinsamen Kochen und für einen großen Tisch." },
      { title: "Pool 32,6 m², Terrasse 64,5 m²", text: "Frühstück im Freien, Liegen und Abendessen am Wasser — ohne die Fläche mit anderen zu teilen." },
      { title: "Nur 16 Villen, alle eingeschossig", text: "Intimer Maßstab, alles auf einer Ebene." },
    ],
    keyFacts: [
      { label: "Lage", value: "Lamai, Koh Samui" },
      { label: "Grundriss", value: "3 Schlafzimmer, 3 Bäder, WC" },
      { label: "Grundstück", value: "Ca. 420–674,6 m²" },
      { label: "Eigentumsform", value: "Leasehold bis 2055" },
      { label: "Bauzeit", value: "Ca. 6–8 Monate" },
    ],
    features: ["Privatpool 32,6 m²", "Terrasse 64,5 m²", "Garage / Carport 26 m²", "Abstellraum 6 m²", "Eingeschossig"],
    standard: {
      included: ["Privatpool", "Garage oder Carport", "Abstellraum"],
      note: "Ausstattung und Ausbaustandard regelt der Vertrag.",
    },
    costs: [
      { label: "Grundstückspacht", value: "Ca. 60.000–90.000 THB im Jahr. Bis November 2030 pachtfrei, danach 5 Jahre im Voraus, Erhöhung um 5 % alle 5 Jahre." },
      { label: "Gemeinschaftsgebühr", value: "30.000 THB im Jahr — Gemeinschaftsflächen und Müllabfuhr" },
      { label: "Nebenkosten", value: "Separat abgerechnet" },
    ],
    payment: {
      stages: [{ label: "Reservierung" }, { label: "Vertragsunterzeichnung" }, { label: "Rohbau" }, { label: "Ausbau" }, { label: "Übergabe" }],
      notes: ["Für die günstigste Villa (8.862.500 THB) beträgt die Reservierung 886.250 THB."],
    },
    completion: "Ca. 6–8 Monate; Termin und Ausstattung noch zu bestätigen.",
    neighbourhoodTitle: "Lamai — Strand, lokales Leben und aktive Tage",
    neighbourhood: [
      { title: "Ein Strand für Spaziergänger und Schwimmer", text: "Eine lange Bucht; der mittlere Abschnitt hat tieferes Wasser näher am Ufer. Die Bedingungen hängen von Wetter und Wellen ab." },
      { title: "Drei Ideen für den Abend", text: "Lamai Night Market, Lamai Night Plaza und VIA Village." },
      { title: "Zwei internationale Schulen", text: "Windfield (britischer und französischer Zweig) und Lamai International School für Kinder von 3–11 Jahren." },
      { title: "Beach Clubs und Spa", text: "Brio und Zephyr Beach Club; Le SPA im The Lamai Samui." },
      { title: "Alles für den Alltag", text: "Lotus’s und Makro in Lamai, Restaurants, Apotheken und Dienstleistungen." },
    ],
    images: [
      { alt: "Eingeschossige Villa mit Pool und Rasen im Schatten von Bäumen", caption: "Villa vom Garten" },
      { alt: "Pool vor dem verglasten Wohnbereich der Villa", caption: "Pool und Terrasse" },
      { alt: "Villa mit überdachtem Stellplatz", caption: "Einfahrt und Garage" },
      { alt: "Wohnzimmer mit Essbereich und Kücheninsel", caption: "Wohn- und Essbereich" },
      { alt: "Schlafzimmer mit Glasfront zum Garten", caption: "Schlafzimmer" },
      { alt: "Bad mit freistehender Wanne und zwei Waschbecken", caption: "Bad" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Genaue Pachtdauer und Bedingungen", "Bauzeit", "Ausstattung", "Verfügbarkeit der Grundstücke und Preise"],
  },

  "lamai-central-villas": {
    tagline: "6 Poolvillen, ca. 200 m vom Strand. Möbel inklusive.",
    theme: { label: "Ton" },
    kindLabel: "Villen",
    title: "Villen mit Privatpool im Zentrum von Lamai",
    summary:
      "Eine kleine Anlage mit 6 Villen mit 2 Schlafzimmern, ca. 200 m vom Strand. Tropische Innenräume, Privatpool und volle Möblierung — als Ferienhaus oder zur Vermietung.",
    intro: [
      "Eine kleine Anlage mit 6 Villen mit 2 Schlafzimmern, ca. 200 m vom Strand im Zentrum von Lamai. Tropische Innenräume, Privatpool und volle Möblierung.",
      "Restaurants und Läden in einer Minute, der Nachtmarkt in 3 Minuten, der Strand in 5 Gehminuten. Schlüsselfertige Übergabe, mit Außendusche am Pool.",
    ],
    location: { label: "Zentrum von Lamai, Koh Samui", proximity: "Ca. 200 m vom Strand (laut Bauträger)" },
    ownershipNote: "Leasehold — 30 Jahre Grundstückspacht. Pacht separat: 6.900–8.700 THB im Monat.",
    bedroomsLabel: "2 Schlafzimmer",
    areaLabel: "70–73 m² innen",
    totalUnits: { label: "Villen in der Anlage" },
    unitTypes: [
      { label: "2 Schlafzimmer, Villen 2, 4, 6", area: "70–73 m² innen, Terrasse 14–20 m², Grundstück 162–197 m²" },
      { label: "2 Schlafzimmer, Villen 1, 3, 5", area: "71 m² innen, Terrasse 20 m², Grundstück 189–204 m²" },
    ],
    highlights: [
      { title: "Ca. 200 m zum Strand", text: "Morgenkaffee am Meer und ein Spaziergang im Sand, ganz ohne Transport." },
      { title: "Nur 6 Häuser", text: "Eine kleine Anlage, jede Villa mit eigenem Pool." },
      { title: "Möbel inklusive", text: "Schlüsselfertig — weniger Einkäufe und Arbeit vor dem ersten Aufenthalt." },
      { title: "Zentrum von Lamai zu Fuß", text: "Restaurants und Läden in einer Minute, Nachtmarkt in 3 Minuten, Strand in 5 Minuten." },
    ],
    keyFacts: [
      { label: "Lage", value: "Zentrum von Lamai, ca. 200 m vom Strand" },
      { label: "Grundriss", value: "2 Schlafzimmer" },
      { label: "Grundstück", value: "162–204 m²" },
      { label: "Eigentumsform", value: "Leasehold, 30 Jahre" },
      { label: "Bauzeit", value: "7 Monate ab Baubeginn" },
    ],
    features: ["Privatpool", "Außendusche", "Terrasse 14–20 m²", "Möbel inklusive", "Schlüsselfertig"],
    standard: {
      included: ["Möbel", "Schlüsselfertiger Ausbau", "Privatpool", "Außendusche"],
      excluded: ["Grundstückspacht"],
    },
    costs: [{ label: "Grundstückspacht im Jahr", value: "82.800–104.400 THB je nach Villa. Zahlungsplan und eventuelle Erhöhungen noch zu bestätigen." }],
    payment: {
      stages: [
        { label: "Reservierung" },
        { label: "Registrierung und Baubeginn" },
        { label: "Fundament" },
        { label: "Decke und Dach" },
        { label: "Innenausbau" },
        { label: "Schlüsselübergabe" },
      ],
      notes: ["Für die günstigste Villa beträgt die Reservierung 720.000 THB."],
    },
    completion: "7 Monate ab Baubeginn.",
    neighbourhoodTitle: "Lamai — Strand und Alltag",
    neighbourhood: [
      { title: "Ein Strand zum Spazieren und Schwimmen", text: "Eine lange Bucht mit tieferem Wasser in der Mitte und ruhigerem Rhythmus als Chaweng." },
      { title: "Streetfood am Abend", text: "Lamai Night Market, Lamai Night Plaza und der Markt bei Lotus’s Lamai." },
      { title: "Zwei internationale Schulen", text: "Windfield International School und Lamai International School." },
      { title: "Entspannung und Aktivität", text: "Beach Clubs und Restaurants am Meer, etwa Baobab; Muay Thai im Punch it Gym." },
      { title: "Kurze Ausflüge", text: "Hin Ta und Hin Yai, Lamai Viewpoint und die kleine Bucht Silver Beach." },
    ],
    images: [
      { alt: "Villa mit Strohdach, Bogenfenstern und Pool auf der Terrasse", caption: "Villa mit Pool" },
      { alt: "Weg zwischen Villen mit Terrassen und Bambuszäunen", caption: "Weg in der Anlage" },
      { alt: "Ovaler Pool auf einem Holzdeck an der Villa", caption: "Pool auf dem Deck" },
      { alt: "Wohnzimmer mit Küche unter einer Bambusdecke", caption: "Wohnzimmer mit Küche" },
      { alt: "Wohnzimmer mit rundem Sofa und Bogentüren", caption: "Wohnzimmer" },
      { alt: "Schlafzimmer mit Bogennischen und hinterleuchtetem Bett", caption: "Schlafzimmer" },
      { alt: "Bad mit Holzwaschbecken und Bogenfenster", caption: "Bad" },
      { alt: "Die Anlage in der Dämmerung mit beleuchtetem Weg", caption: "Die Anlage am Abend" },
    ],
    exchangeNote: thbNote,
    toConfirm: ["Baubeginn", "Zahlungsplan der Pacht und eventuelle Erhöhungen", "Verfügbarkeit der Villen"],
  },
  "tiva-lamai": {
    "tagline": "21 Villen mit Pool, 1 oder 2 Schlafzimmer. Ab 3,69 Mio. THB.",
    "theme": {
      "label": "Morgenlicht"
    },
    "kindLabel": "Villen",
    "title": "Villen mit privatem Pool, 250 m vom Lamai Beach",
    "summary": "Eine kleine Anlage mit 21 Villen mit privatem Pool, rund 250 m vom Lamai Beach. Grundrisse mit 1 oder 2 Schlafzimmern und Terrassen von 50–80 m².",
    "intro": [
      "TIVA ist eine kleine Anlage mit 21 Villen mit privatem Pool auf einem 4.800 m² großen Grundstück, rund 250 m vom Lamai Beach. Nachtmarkt, Tempel Wat Lamai und der Supermarkt Lotus’s sind zu Fuß erreichbar.",
      "Der Name steht für die Zeit des Lichts — vom Sonnenaufgang bis zum Sonnenuntergang. Die Häuser öffnen sich zu Sonne, Wind und Grün, die Innenräume verbinden Holz, natürliche Materialien und warme Erdtöne.",
      "Die Anlage umfasst 19 Villen Mira mit einem Schlafzimmer und 2 Villen Aura mit zwei. Jede hat einen privaten Pool, eine große Terrasse direkt am Wohnraum und ein Schlafzimmer mit eigenem Bad und Blick auf den Pool."
    ],
    "location": {
      "label": "Lamai, Koh Samui",
      "proximity": "Ca. 250 m zum Lamai Beach (laut Bauträger)"
    },
    "ownershipNote": "Leasehold — die Grundstückspacht ist in den angegebenen Preisen enthalten. Pachtdauer und -bedingungen noch zu bestätigen.",
    "bedroomsLabel": "1 oder 2 Schlafzimmer",
    "areaLabel": "100–160 m² (Innenräume 38,5–67,6 m²)",
    "totalUnits": {
      "label": "21 Villen in der Anlage"
    },
    "unitTypes": [
      {
        "label": "Mira — 1 Schlafzimmer",
        "bathrooms": "1 Bad",
        "area": "100 m²: Schlafzimmer 12,5 m², Wohnraum mit Küche 18 m², Terrasse 50 m², Pool 11,5 m²; Grundstück 150–200 m²",
        "note": "Mit Möbelpaket: 4.290.000 THB"
      },
      {
        "label": "Aura — 2 Schlafzimmer",
        "bathrooms": "2 Bäder",
        "area": "160 m²: Schlafzimmer 14 und 12,6 m², Wohnraum mit Küche 25 m², Terrasse 80 m², Pool 12,4 m²; Grundstück 270–292 m²",
        "note": "Mit Möbelpaket: 6.290.000 THB"
      }
    ],
    "highlights": [
      {
        "title": "250 m zum Strand",
        "text": "Lamai Beach ca. 250 m, Nachtmarkt ca. 300 m, Wat Lamai ca. 400 m und Lotus’s ca. 450 m — alles zu Fuß."
      },
      {
        "title": "Kleines Haus, viel Leben draußen",
        "text": "Von den 100 m² der Villa Mira entfallen 61,5 m² auf Terrasse und Pool — der Wohnraum öffnet sich direkt zum Wasser."
      },
      {
        "title": "Schlafzimmer mit Poolblick",
        "text": "Jedes Schlafzimmer hat ein eigenes Bad und ein Fenster zum privaten Pool."
      },
      {
        "title": "Sichere Anlage",
        "text": "Wachdienst und Videoüberwachung rund um die Uhr, bewachter Parkplatz, digitale Türschlösser und Magnetsensoren."
      }
    ],
    "keyFacts": [
      {
        "label": "Lage",
        "value": "Lamai, ca. 250 m zum Strand"
      },
      {
        "label": "Anlage",
        "value": "21 Villen auf 4.800 m²"
      },
      {
        "label": "Grundrisse",
        "value": "1 Schlafzimmer (Mira) oder 2 Schlafzimmer (Aura)"
      },
      {
        "label": "Grundstück je Villa",
        "value": "150–292 m²"
      },
      {
        "label": "Eigentumsform",
        "value": "Leasehold, Pacht inklusive"
      }
    ],
    "features": [
      "Privater Pool 11,5–12,4 m²",
      "Terrasse 50–80 m²",
      "Schlafzimmer mit Bad und Poolblick",
      "Wachdienst und Videoüberwachung 24 h",
      "Bewachter Parkplatz 24 h",
      "Digitales Schloss und Magnetsensoren"
    ],
    "standard": {
      "included": [
        "Grundstückspacht (im Preis enthalten)",
        "Privater Pool",
        "Digitales Türschloss",
        "Magnetsensoren"
      ],
      "excluded": [
        "Möbelpaket (Preise mit Möbeln separat angegeben)",
        "Nebenkosten"
      ],
      "note": "Gemeinsamer, rund um die Uhr bewachter Parkplatz. Die Visualisierungen zeigen das Einrichtungskonzept; Umfang des Möbelpakets noch zu bestätigen."
    },
    "costs": [
      {
        "label": "Pacht inklusive",
        "value": "Mira 1.500.000 THB, Aura 2.000.000 THB — in den angegebenen Preisen enthalten"
      },
      {
        "label": "Gemeinschaftsgebühr",
        "value": "2.500 THB pro Monat; Nebenkosten werden separat abgerechnet"
      },
      {
        "label": "Gebühren",
        "value": "Rechts- und Transaktionskosten noch zu bestätigen"
      }
    ],
    "payment": {
      "intro": "Reservierung laut Preisblatt: 100.000 THB. Ein gestaffelter Zahlungsplan ist möglich — der konkrete Plan ist noch zu bestätigen.",
      "notes": [
        "Erste Rate für das Gebäude der Villa Mira: 15 % — 328.500 THB."
      ]
    },
    "completion": "Bau- und Übergabetermin noch mit dem Bauträger zu bestätigen.",
    "neighbourhoodTitle": "Lamai — alles zu Fuß erreichbar",
    "neighbourhood": [
      {
        "title": "Strand, Markt und Einkaufen",
        "text": "Lamai Beach ca. 250 m, Lamai Night Market ca. 300 m und der Supermarkt Lotus’s Lamai ca. 450 m."
      },
      {
        "title": "Tempel Wat Lamai",
        "text": "Der Tempel mit Kulturhalle liegt ca. 400 m von der Anlage entfernt."
      },
      {
        "title": "Restaurants und Cafés",
        "text": "Thailändische und internationale Küche, u. a. Cocoon Viewpoint Restaurant, The Dining Room, Sabiang Lay, Whale Cafe und The Islander Grill."
      },
      {
        "title": "Beach Clubs",
        "text": "The Red Elephant, Dune Beach Club Samui und Teddy Weed Beach."
      },
      {
        "title": "Internationale Schulen",
        "text": "Windfield International School und Lamai International School."
      },
      {
        "title": "Krankenhäuser",
        "text": "Bangkok Hospital Samui, Bandon International Hospital, Thai International Hospital und Samui International Hospital."
      }
    ],
    "images": [
      {
        "alt": "Villa mit Reetdach, Pool und Essplatz auf der Terrasse vor grünen Hügeln",
        "caption": "Villa mit Pool"
      },
      {
        "alt": "Villa Mira mit verglastem Wohnraum, Terrasse und Liegen",
        "caption": "Villa Mira — 1 Schlafzimmer"
      },
      {
        "alt": "Villa Aura mit Pool hinter einem Holzzaun",
        "caption": "Villa Aura — 2 Schlafzimmer"
      },
      {
        "alt": "Villen mit Reetdächern zwischen grünen Hügeln, Luftaufnahme",
        "caption": "Die Anlage von oben"
      },
      {
        "alt": "Dächer der Villen und private Pools aus der Nähe",
        "caption": "Villen und Pools"
      },
      {
        "alt": "Familie am Tisch auf der Terrasse, daneben Grill und Pool",
        "caption": "Terrasse mit Essplatz"
      },
      {
        "alt": "Überdachte Terrasse mit Liegen, Tisch und Deckenventilator",
        "caption": "Überdachte Terrasse"
      },
      {
        "alt": "Pool an der Terrasse mit Blick auf die Hügel",
        "caption": "Pool"
      },
      {
        "alt": "Wohnraum mit Küche, heller Couch und Fenster ins Grüne",
        "caption": "Wohnraum mit Küche"
      },
      {
        "alt": "Essbereich am Wohnraum mit Rattanleuchten",
        "caption": "Essbereich"
      },
      {
        "alt": "Schlafzimmer mit Rattanleuchten und Holzakzenten",
        "caption": "Schlafzimmer"
      },
      {
        "alt": "Bad mit zwei Waschbecken und Regendusche",
        "caption": "Bad"
      },
      {
        "alt": "Grundriss Mira: Schlafzimmer mit Bad, Wohnraum mit Küche, Terrasse und Pool",
        "caption": "Grundriss Mira"
      },
      {
        "alt": "Grundriss Aura: zwei Schlafzimmer mit Bad, Wohnraum mit Küche, Terrasse und Pool",
        "caption": "Grundriss Aura"
      }
    ],
    "exchangeNote": "Preise in THB. Basispreise ohne Möbelpaket. Die Villenfläche laut Bauträger schließt Terrasse und Pool ein.",
    "toConfirm": [
      "Verfügbarkeit der Villen Mira und Aura",
      "Pachtdauer und -bedingungen",
      "Bau- und Übergabetermin",
      "Zahlungsplan",
      "Umfang des Möbelpakets",
      "Rechts- und Transaktionskosten"
    ]
  },
  "siam-harmony-residence": {
    "tagline": "Villen mit Pool, 2 oder 3 Schlafzimmer. Ab 5,8 Mio. THB.",
    "theme": {
      "label": "Teak"
    },
    "kindLabel": "Villen",
    "title": "Villen mit privatem Pool am grünen Hang von Lamai",
    "summary": "Eine Anlage mit 30 eingeschossigen Villen mit privatem Pool in einem ruhigen, grünen Teil von Lamai. 2 oder 3 Schlafzimmer, jedes mit eigenem Bad.",
    "intro": [
      "Siam Harmony ist eine Anlage mit 30 Villen in einem ruhigen, grünen Teil von Lamai, am Hang Richtung Berge. Zum Strand und ins Zentrum von Lamai fährt man ca. 8 Minuten, zur Hauptstraße ca. 4 Minuten.",
      "Jede Villa hat einen privaten Pool von 7 × 3 m, eine 30 m² große Terrasse und einen eigenen Garten. Der Wohnraum mit offener, voll ausgestatteter Küche öffnet sich über große Schiebetüren direkt zur Terrasse. Die Schlafzimmer haben Klimaanlage und eigene Bäder.",
      "Im Verkauf ist Phase 3. Laut Konzept des Bauträgers gibt es außerdem einen Gemeinschaftspool mit Pool House, ein Club House mit Restaurant, eine Pétanque-Bahn und einen Spielplatz."
    ],
    "location": {
      "label": "Lamai, Koh Samui",
      "proximity": "Ca. 8 Min. mit dem Auto zum Lamai Beach (laut Bauträger)"
    },
    "ownershipNote": "Leasehold — Grundstückspacht bis 2057, ohne Firmengründung. Registrierung der Pacht und Eigentum am Gebäude noch zu bestätigen.",
    "bedroomsLabel": "2 oder 3 Schlafzimmer",
    "areaLabel": "81–104 m² Innenfläche, Grundstück 266–304 m²",
    "totalUnits": {
      "label": "30 Villen in der Anlage"
    },
    "unitTypes": [
      {
        "label": "2 Schlafzimmer",
        "bathrooms": "2 Bäder",
        "area": "81 m² innen, Terrasse 30 m², Pool 21 m², Garten 112 m²; Grundstück 266 m²",
        "note": "Zwei Schlafzimmer à 23 m² mit Bad, Wohnraum mit Küche 35 m²"
      },
      {
        "label": "3 Schlafzimmer",
        "bathrooms": "3 Bäder",
        "area": "104 m² innen, Terrasse 30 m², Pool 21 m², Garten 123 m²; Grundstück 304 m²",
        "note": "Drei Schlafzimmer à 22 m² mit Bad"
      }
    ],
    "highlights": [
      {
        "title": "Pool und Garten an jeder Villa",
        "text": "Privater Pool 7 × 3 m, Terrasse 30 m² und angelegter Garten von 112–123 m²."
      },
      {
        "title": "Jedes Schlafzimmer mit Bad",
        "text": "2 oder 3 Schlafzimmer à 22–23 m², alle klimatisiert und mit eigenem Bad."
      },
      {
        "title": "Ruhig und doch nah am Zentrum",
        "text": "Grüne Hanglage; Lamai Beach und Zentrum ca. 8 Min., Lotus’s ca. 7 Min. mit dem Auto."
      },
      {
        "title": "Ausgestattete Küche inklusive",
        "text": "Offener Wohnraum mit Küche und Elektrogeräten im Villenpreis enthalten."
      }
    ],
    "keyFacts": [
      {
        "label": "Lage",
        "value": "Lamai, Bergseite"
      },
      {
        "label": "Anlage",
        "value": "30 Villen, Verkauf Phase 3"
      },
      {
        "label": "Grundrisse",
        "value": "2 oder 3 Schlafzimmer"
      },
      {
        "label": "Grundstück",
        "value": "266–304 m²"
      },
      {
        "label": "Eigentumsform",
        "value": "Leasehold bis 2057"
      }
    ],
    "features": [
      "Privater Pool 7 × 3 m",
      "Terrasse 30 m²",
      "Garten 112–123 m²",
      "Schlafzimmer mit Bad und Klimaanlage",
      "Ausgestattete Küche mit Geräten",
      "Gemeinschaftspool und Spielplatz"
    ],
    "standard": {
      "included": [
        "Villa und Grundstück",
        "Voll ausgestattete Küche mit Geräten",
        "Terrasse",
        "Privater Pool",
        "Angelegter Garten"
      ],
      "excluded": [
        "Möbel- und Dekopaket: 300.000 THB (2 SZ) / 350.000 THB (3 SZ)"
      ],
      "note": "Die Visualisierungen zeigen das Möbelpaket. Die Material- und Ausstattungsspezifikation senden wir auf Anfrage."
    },
    "costs": [
      {
        "label": "Jahresgebühr",
        "value": "50.000 THB laut Broschüre (Gemeinschaftsgärten, Straßenbeleuchtung, Müllabfuhr, Zugang zu Pool House und Spielplatz); inflationsindexiert. Die Beschreibung des Bauträgers nennt 55.000 / 62.000 THB — noch zu bestätigen"
      },
      {
        "label": "Registrierung der Pacht",
        "value": "1,1 % des Preises, laut Broschüre zahlt der Käufer"
      },
      {
        "label": "Registrierung des Hauses",
        "value": "50/50 mit dem Verkäufer; Betrag noch zu bestätigen"
      }
    ],
    "payment": {
      "intro": "Zahlung in Raten nach Baufortschritt; voller Betrag vor der Schlüsselübergabe. Die Beträge für die Preise der Phase 3 bestätigen wir bei der Reservierung.",
      "stages": [
        {
          "label": "Reservierung"
        },
        {
          "label": "Baubeginn"
        },
        {
          "label": "Fertigstellung Fundament"
        },
        {
          "label": "Fertigstellung Dachkonstruktion"
        },
        {
          "label": "Innenausbau"
        },
        {
          "label": "Schlüsselübergabe"
        }
      ]
    },
    "completion": "Bau- und Übergabetermin für Phase 3 noch mit dem Bauträger zu bestätigen.",
    "neighbourhoodTitle": "Lamai — grüner Hang, nah am Zentrum",
    "neighbourhood": [
      {
        "title": "Lamai Beach und Zentrum",
        "text": "Ca. 8 Min. mit dem Auto; Nachtmarkt ca. 10 Min."
      },
      {
        "title": "Einkaufen",
        "text": "Lotus’s ca. 7 Min. und Makro ca. 9 Min. mit dem Auto."
      },
      {
        "title": "Internationale Schule",
        "text": "Windfield International School ca. 6 Min. mit dem Auto."
      },
      {
        "title": "Krankenhaus",
        "text": "Bangkok Hospital Samui ca. 20 Min. mit dem Auto."
      },
      {
        "title": "Chaweng",
        "text": "Der belebteste Teil der Insel ca. 25 Min. mit dem Auto."
      },
      {
        "title": "Flughafen",
        "text": "Flughafen Samui ca. 30 Min. mit dem Auto."
      }
    ],
    "images": [
      {
        "alt": "Terrasse mit Rattanmöbeln am Pool, dahinter Garten mit Bambus und Steinwand mit Wasserfall",
        "caption": "Terrasse mit Pool"
      },
      {
        "alt": "Eingeschossige Villa am Abend mit Liegen und beleuchtetem Pool vor verglasten Schlafzimmern",
        "caption": "Villa am Abend"
      },
      {
        "alt": "Villa in der Dämmerung mit Pool, Liegen und überdachter Sitzecke",
        "caption": "Pool und Terrasse in der Dämmerung"
      },
      {
        "alt": "Wohnraum mit Ecksofa, Esstisch und offener Küche",
        "caption": "Wohnraum mit Küche"
      },
      {
        "alt": "Wohnraum am Abend mit Blick durch Schiebetüren auf den Pool",
        "caption": "Wohnraum am Abend"
      },
      {
        "alt": "Schlafzimmer mit offenem Kleiderschrank, Schreibtisch und Ausgang zur Terrasse",
        "caption": "Schlafzimmer mit Garderobe"
      },
      {
        "alt": "Helles Schlafzimmer mit Holzbett und Fenster zum Garten",
        "caption": "Schlafzimmer"
      },
      {
        "alt": "Gemeinschaftspool mit Liegen und überdachtem Club-House-Restaurant",
        "caption": "Gemeinschaftspool und Club House"
      }
    ],
    "exchangeNote": "Preise der Phase 3 laut Bauträger, in THB. Die Broschüre vom April 2026 nennt andere Beträge — die aktuelle Preisliste bestätigen wir vor der Reservierung.",
    "toConfirm": [
      "Aktuelle Preisliste der Phase 3 und verfügbare Villen",
      "Registrierung der Pacht (auf den Käufer oder Unterpacht) und Eigentum am Gebäude",
      "Verlängerungsoptionen nach 2057",
      "Höhe und Umfang der Jahresgebühr",
      "Bau- und Übergabetermin, Absicherung der Zahlungen",
      "Welche Gemeinschaftseinrichtungen bereits in Betrieb sind",
      "Lizenz für Kurzzeitvermietung"
    ]
  },
};
