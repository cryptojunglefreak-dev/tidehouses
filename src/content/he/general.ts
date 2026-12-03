import type { FaqItem } from "../pl/faq";
import type { AreaOverlay } from "../types";

export const heDisclaimer =
  "המצגת נועדה למידע בלבד ואינה הצעה מחייבת או התחייבות לזמינות, מחיר או תשואה. יש לאשר מחירים, זמינות, ריהוט, אגרות ולוחות זמנים מול היזם; החוזה החתום הוא המחייב. ההדמיות להמחשה בלבד ועשויות להיות שונות מהנכס המוגמר.";

export const heAreas: Record<string, AreaOverlay> = {
  Lamai: {
    coast: "החוף המזרחי",
    lead: "מפרץ ארוך עם מים עמוקים יותר במרכזו, שני בתי ספר בינלאומיים וכל מה שצריך לשהייה ארוכה.",
    points: [
      "Lamai International School ו-Windfield International School",
      "שוק הלילה של למאי, Night Plaza ו-Walking Street של יום ראשון",
      "Lotus’s ו-Makro לקניות יומיומיות",
      "סלעי הין טה והין יאי, ואט למאי, נקודות תצפית",
    ],
  },
  Maenam: {
    coast: "החוף הצפוני",
    lead: "חוף ארוך מול קו פנגן ובנייה שקטה יותר מבצ'אוונג. מקום טוב לקצב חיים איטי.",
    points: ["שוק הבוקר והמקדש הסיני צ'או אנג סה", "מועדון הגולף Santiburi Samui עם 18 גומות", "Santiburi Spa ומסעדות על החוף", "המקדש ואט נה פרה לאן"],
  },
  Bophut: {
    coast: "החוף הצפוני",
    lead: "גבעות ירוקות בין בופוט למאנאם. קרוב ל-Fisherman’s Village, לחוף מאנאם ולשדה התעופה.",
    points: ["Fisherman’s Village עם הטיילת והמסעדות", "W Beach Club ו-Chi Beach Club", "International School of Samui, ‏Big C, בית החולים Wattanapat", "חוף מאנאם כ-7 דק׳, שדה התעופה כ-18 דק׳"],
  },
  "Plai Laem": {
    coast: "הכף הצפון-מזרחי",
    lead: "חופים שקטים לשקיעות, המפרץ המוגן של צ'ואנג מון ושדה התעופה במרחק דקות.",
    points: ["ואט פלאי לאם עם פסל גואניין, והבודהה הגדול", "מפרץ צ'ואנג מון לשחייה", "Fisherman’s Village לטיולי ערב", "שדה התעופה כ-10 דקות נסיעה"],
  },
  Chaweng: {
    coast: "החוף המזרחי",
    lead: "החוף המפורסם ביותר באי: חול לבן, מפרץ ארוך ומרכז קניות במרחק דקות.",
    points: ["חוף צ'אוונג עם חול לבן ודק", "Central Samui — חנויות, מסעדות, בתי קפה", "מועדון החוף CLUB SEEN", "אגם צ'אוונג"],
  },
  "Thong Krut": {
    coast: "החוף הדרומי",
    lead: "כפר הדייגים השקט בדרום האי: סירות לאיים הסמוכים, פגודה מוזהבת ונוף לים.",
    points: ["שיט לקו טאן, קו מדסום ואי החזירים", "הפגודה המוזהבת לאם סור", "Greenacre International School", "חוף ליפה נוי ומפלי נה מואנג"],
  },
  Bangrak: {
    coast: "החוף הצפוני",
    lead: "חוף ומועדוני חוף בצפון האי. מהמזחים של בנגרק יוצאים לקו פנגן.",
    points: ["מועדוני החוף Chi Samui ו-The Deck", "Fisherman’s Village בבופוט עם שוק ערב", "הבודהה הגדול וואט פלאי לאם", "מזחים עם סירות לקו פנגן"],
  },
};

export const heFaq = (freeholdNames: string): FaqItem[] => [
  {
    question: "מה ההבדל כאן בין Freehold ל-Leasehold?",
    answer: [
      "Freehold היא בעלות מלאה ללא הגבלת זמן. Leasehold היא חכירה — בדרך כלל ל-30 שנה; היא זולה יותר בקנייה, אבל בווילות מתווספת בדרך כלל חכירת קרקע שנתית.",
      `Freehold זמין ב: ${freeholdNames}. צורת הבעלות, משך החכירה ודמי החכירה מופיעים בעמוד של כל פרויקט.`,
    ],
  },
  {
    question: "האם הריהוט כלול?",
    answer: [
      "תלוי בפרויקט. ריהוט כלול, בין היתר, ב-Maenam Pool Villas, ‏Lamai Lagoon Residences ו-Lamai Central Villas. במקומות אחרים הריהוט הוא חבילה אופציונלית — למשל ב-Lamai Rooftop Villa, ‏Thong Krut Bay Villas ו-Plai Laem Pool Villas.",
      "מה כלול מתואר בחלק „מפרט” של כל פרויקט, ותמיד מאושר בחוזה.",
    ],
  },
  {
    question: "מה העלויות אחרי הרכישה?",
    answer: [
      "בדירות: דמי ניהול לשטחים המשותפים (למשל 80 THB למ״ר בחודש ב-Bangrak Beach Apartments, ‏60 THB למ״ר ב-Lamai Lagoon Residences) וקרן שמירה חד-פעמית.",
      "בווילות Leasehold: חכירת קרקע שנתית — מכ-19,000 עד כ-105,000 THB לפי הפרויקט והמגרש — ולעיתים קרובות דמי מתחם. הסכומים המדויקים בחלק „עלויות” בעמוד הפרויקט.",
    ],
  },
  {
    question: "איך עובדים התשלומים?",
    answer: [
      "כמעט כל הפרויקטים בבנייה או לקראתה, ולכן התשלום בשלבים: הזמנה (מ-50,000 THB ועד 10% מהמחיר), ואז תשלומים לפי התקדמות הבנייה. ב-Lamai Park Villas היזם מציע מימון של עד 50% מהמחיר לתקופה של עד 5 שנים.",
      "לוחות תשלומים מפורטים — בעמוד של כל פרויקט.",
    ],
  },
  {
    question: "מתי אפשר להיכנס לגור?",
    answer: [
      "לכל פרויקט לוח זמנים משלו: מבנייה של כ-6–8 חודשים (Lamai Family Villas) או 7 חודשים (Lamai Central Villas), דרך כ-18 חודשים (Thong Krut Bay Villas) ועד סוף 2028 (Lamai Lagoon Residences). המסירות ב-Lamai Park Villas מתחילות בנובמבר 2026.",
      "כשהיזם לא ציין תאריך, אנחנו כותבים זאת: טעון אישור.",
    ],
  },
  {
    question: "באיזה מטבע המחירים?",
    answer: ["המחירים בבאט תאילנדי (THB), כמו במחירוני היזמים. הסכומים בשקלים לצדם משוערים, לפי שער החליפין העדכני (התאריך מופיע בעמוד כל פרויקט). מחייבים תנאי החוזה עם היזם."],
  },
  {
    question: "האם התמונות מציגות בתים גמורים?",
    answer: ["לא — אלה הדמיות של היזמים, להמחשה בלבד, והן עשויות להיות שונות מהנכס המוגמר. כל תמונה באתר מסומנת כך."],
  },
  {
    question: "אפשר לקבל תוכניות קומה?",
    answer: ["תוכניות קומה אינן חלק ממצגות היזמים. בקשו אותן בטופס שבעמוד הפרויקט — נאמר לכם איזה תיעוד קיים לתכנון הזה."],
  },
];

export const heProcess = [
  { title: "בחירה ובדיקות", text: "אתם בוחרים פרויקט ותכנון. לפני הרכישה אנו מאשרים מול היזם זמינות, ריהוט, אגרות רישום ומסים ותנאי ההעברה." },
  { title: "הזמנה", text: "דמי ההזמנה נעים בין 50,000 THB ל-10% מהמחיר, לפי הפרויקט. לאחר מכן נחתם החוזה עם היזם." },
  { title: "חוזה ותשלומים בשלבים", text: "את התשלומים הבאים משלמים לפי התקדמות הבנייה: יסודות, שלד, גג, גמרים. לוח התשלומים של כל פרויקט — בעמוד שלו." },
  { title: "סיום ומסירה", text: "התשלום האחרון — בדרך כלל 3% עד 10% מהמחיר — משולם במסירה. ב-Leasehold החכירה נרשמת במשרד המקרקעין." },
];

export const heComparison: Record<string, { pool: string; furniture: string; handover: string; size: string }> = {
  "bangrak-beach-apartments": { pool: "בריכות משותפות", furniture: "בתיאום עם היזם", handover: "2026 או 2027", size: "53 יחידות במחירון מ-15.09.2026" },
  "lamai-rooftop-villa": { pool: "פרטית, מערכת מי מלח", furniture: "לא — חבילה ב-1.2 מיליון THB", handover: "טעון אישור", size: "טעון אישור" },
  "maenam-pool-villas": { pool: "פרטית בכל וילה", furniture: "כן, עם מטבח מאובזר", handover: "טעון אישור", size: "12 וילות" },
  "lamai-bali-villas": { pool: "פרטית בכל וילה", furniture: "מטבח מאובזר; השאר טעון אישור", handover: "כ-12 חודשי בנייה", size: "5 וילות" },
  "maenam-trio-villas": { pool: "פרטית, 6 × 3 מ׳", furniture: "אופציה: ‎+500,000 THB (ללא מכשירים)", handover: "טעון אישור", size: "3 וילות" },
  "lamai-garden-villas": { pool: "פרטית, 28.86–32.76 מ״ר", furniture: "ייקבע בחוזה", handover: "כ-8 חודשים אחרי ההיתר", size: "8 וילות (6 נמכרו לפי התוכנית)" },
  "chaweng-lake-villas": { pool: "פרטית, כ-23–24 מ״ר, מי מלח", furniture: "חבילה נפרדת; מטבח ומיזוג כלולים", handover: "טעון אישור", size: "טעון אישור" },
  "bophut-hills-villas": { pool: "פרטית בכל בית", furniture: "טעון אישור", handover: "טעון אישור", size: "10 וילות ו-8 לופטים" },
  "thong-krut-bay-villas": { pool: "פרטית, מ-3 × 6 עד 4 × 9 מ׳", furniture: "אופציה: חבילה ב-550–750 אלף THB", handover: "כ-18 חודשי בנייה", size: "24 וילות" },
  "plai-laem-pool-villas": { pool: "פרטית, ‎5.8 × 2.4 או ‎8.7 × 3 מ׳", furniture: "אופציה: חבילה החל מ-990,000 THB", handover: "טעון אישור", size: "14 וילות" },
  "lamai-lagoon-residences": { pool: "משותפת, בסגנון לגונה", furniture: "כן, מפתח ביד", handover: "סוף 2028", size: "91 דירות" },
  "lamai-tropical-villas": { pool: "פרטית, ‎3.5 × 6.4 מ׳", furniture: "טעון אישור", handover: "טעון אישור", size: "טעון אישור" },
  "lamai-panorama-villas": { pool: "פרטית, 23.8 / 28.9 מ״ר", furniture: "לא; מטבח ומיזוג כלולים", handover: "טעון אישור", size: "טעון אישור" },
  "tiva-lamai": { pool: "פרטית, 11.5–12.4 מ״ר", furniture: "אופציה: חבילת ריהוט", handover: "טעון אישור", size: "21 וילות" },
  "siam-harmony-residence": { pool: "פרטית, ‎7 × 3 מ׳", furniture: "לא — חבילה 300,000 / 350,000 THB", handover: "טעון אישור", size: "30 וילות" },
  "lamai-park-villas": { pool: "פרטית, 24.5 מ״ר", furniture: "טעון אישור", handover: "מנובמבר 2026", size: "טעון אישור" },
  "lamai-family-villas": { pool: "פרטית, 32.6 מ״ר", furniture: "טעון אישור", handover: "כ-6–8 חודשים", size: "16 וילות" },
  "lamai-central-villas": { pool: "פרטית", furniture: "כן, מפתח ביד", handover: "7 חודשים מתחילת הבנייה", size: "6 וילות" },
};

export const heOwnership: Record<string, { freehold: string; leasehold: string; landRent: string }> = {
  "bangrak-beach-apartments": { freehold: "כן — בעלות מלאה ללא הגבלת זמן", leasehold: "חכירה ל-30 שנה, מחיר מעט נמוך יותר", landRent: "לא רלוונטי (קונדו); דמי ניהול 80 THB למ״ר בחודש" },
  "lamai-rooftop-villa": { freehold: "כן — 11,500,000 THB", leasehold: "7,500,000 THB; משך החכירה טעון אישור", landRent: "90,000 THB לשנה, משולם כל 3 שנים (270,000 THB)" },
  "maenam-pool-villas": { freehold: "לא", leasehold: "משך ותנאי החכירה טעונים אישור", landRent: "50,000–60,000 THB לשנה; השנתיים הראשונות בחינם" },
  "lamai-bali-villas": { freehold: "לא", leasehold: "30 שנה, החכירה רשומה על שם הקונה", landRent: "60,000 THB לשנה, משולם כל 5 שנים; ‎+5% כל 5 שנים" },
  "maenam-trio-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "72,000 THB לשנה (6,000 THB לחודש)" },
  "lamai-garden-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "לא צוין — טעון אישור" },
  "chaweng-lake-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "70,000–99,000 THB לשנה, קבוע ל-30 שנה" },
  "bophut-hills-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "לופטים החל מ-19,442 THB, וילות החל מ-81,345 THB לשנה; משתנה בתקופות הבאות" },
  "thong-krut-bay-villas": { freehold: "לא", leasehold: "30 שנה; המבנה על שם הקונה", landRent: "60,000–84,000 THB לשנה; ‎+5% כל 5 שנים" },
  "plai-laem-pool-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "61,000–86,000 THB לשנה, ללא העלאות" },
  "lamai-lagoon-residences": { freehold: "כן — יחידות נבחרות במכסת הזרים", leasehold: "לא", landRent: "לא רלוונטי (קונדו); דמי ניהול 60 THB למ״ר בחודש" },
  "lamai-tropical-villas": { freehold: "לא", leasehold: "החכירה כלולה במחיר; המשך טעון אישור", landRent: "כלולה (2,000,000 THB; נוף לים 3,000,000 THB)" },
  "lamai-panorama-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "70,000 THB לשנה, משולם כל 3 שנים (210,000 THB)" },
  "tiva-lamai": { freehold: "לא", leasehold: "חכירה כלולה במחיר; משך טעון אישור", landRent: "כלולה; דמי ניהול 2,500 THB לחודש" },
  "siam-harmony-residence": { freehold: "לא", leasehold: "עד 2057; הרישום טעון אישור", landRent: "דמי שנתיים 50,000 THB לפי החוברת (טעון אישור)" },
  "lamai-park-villas": { freehold: "כן — התנאים תלויים בקונה", leasehold: "כן — משך ומחיר טעונים אישור", landRent: "טעון אישור" },
  "lamai-family-villas": { freehold: "לא", leasehold: "עד 2055", landRent: "כ-60,000–90,000 THB לשנה; ללא תשלום עד 11/2030, ‎+5% כל 5 שנים" },
  "lamai-central-villas": { freehold: "לא", leasehold: "30 שנה", landRent: "82,800–104,400 THB לשנה" },
};
