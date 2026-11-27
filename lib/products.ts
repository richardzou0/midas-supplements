// All product, pricing and ingredient data lives here.
// Change a price or dose in this file and it updates everywhere on the site.

export type Size = 30 | 60 | 90;

export type Product = {
  handle: string;
  name: string;
  short: string;
  tagline: string;
  timing: string;
  timingDetail: string;
  avoid: string[];
  image: string;
  accent: "gold" | "ember" | "both";
  hasIron: boolean;
  benefits: string[]; // structure/function lines — each gets an asterisk
  facts: { name: string; amount: string; dv: string }[];
  otherIngredients: string;
  sizes: Size[] | null; // null = one size
  subscribe: Record<number, number>; // price per size when subscribing
  oneTime: Record<number, number>; // price per size, one-time
  variants?: { label: string; options: string[]; note?: string };
};

export const products: Product[] = [
  {
    handle: "daily-pair",
    name: "The Daily Pair",
    short: "Sun + Iron",
    tagline: "Sun in the morning. Iron at night. That's it.",
    timing: "AM + PM",
    timingDetail:
      "One gold Sun capsule with breakfast. One copper Iron capsule in the evening, at least two hours after coffee, tea or calcium.",
    avoid: [
      "Coffee, tea or calcium within 2 hours of the PM capsule",
      "Doubling up on other iron supplements unless your doctor says so",
    ],
    image: "/images/pair-hero.jpg",
    accent: "both",
    hasIron: true,
    benefits: [
      "Supports normal energy levels",
      "Supports immune function",
      "Helps maintain healthy iron stores",
    ],
    facts: [
      { name: "Vitamin D3 (as cholecalciferol, from lichen)", amount: "50 mcg (2,000 IU)", dv: "250%" },
      { name: "Vitamin K2 (as menaquinone-7)", amount: "90 mcg", dv: "75%" },
      { name: "Iron (as ferrous bisglycinate chelate)", amount: "18 mg", dv: "100%" },
    ],
    otherIngredients:
      "Sun: organic olive oil, softgel (pullulan, glycerin, water). Iron: hypromellose capsule, rice flour, iron oxide (colour).",
    sizes: [30, 60, 90],
    subscribe: { 30: 36, 60: 66, 90: 90 },
    oneTime: { 30: 42, 60: 78, 90: 108 },
    variants: { label: "Iron strength", options: ["18 mg", "27 mg"], note: "Most people start at 18 mg. 27 mg is for heavier periods or if your test or doctor suggests more." },
  },
  {
    handle: "sun",
    name: "Midas Sun",
    short: "Vitamin D3 + K2",
    tagline: "The daylight your calendar doesn't allow.",
    timing: "AM, with food",
    timingDetail:
      "One softgel with breakfast. Vitamin D is fat-soluble, so it absorbs best alongside a meal with some fat in it.",
    avoid: [
      "Taking K2 if you're on blood thinners like warfarin — choose D3 only and check with your doctor",
    ],
    image: "/images/sun.jpg",
    accent: "gold",
    hasIron: false,
    benefits: [
      "Supports immune function",
      "Supports healthy bones and teeth",
      "Supports normal muscle function",
    ],
    facts: [
      { name: "Vitamin D3 (as cholecalciferol, from lichen)", amount: "50 mcg (2,000 IU)", dv: "250%" },
      { name: "Vitamin K2 (as menaquinone-7)", amount: "90 mcg", dv: "75%" },
    ],
    otherIngredients: "Organic olive oil, softgel (pullulan, glycerin, water).",
    sizes: [30, 60, 90],
    subscribe: { 30: 18, 60: 33, 90: 45 },
    oneTime: { 30: 21, 60: 39, 90: 54 },
    variants: { label: "Formula", options: ["D3 + K2", "D3 only"], note: "D3 only is K2-free, for anyone on blood thinners." },
  },
  {
    handle: "iron",
    name: "Midas Iron",
    short: "Gentle iron bisglycinate",
    tagline: "Gentle iron that won't upset your stomach.",
    timing: "PM, away from coffee",
    timingDetail:
      "One capsule in the evening, on its own or with a light snack. Keep it two hours away from coffee, tea, dairy and calcium, which block absorption.",
    avoid: [
      "Coffee, tea, dairy or calcium within 2 hours",
      "Taking it if you haven't checked your levels and you're post-menopausal — test first",
    ],
    image: "/images/iron.jpg",
    accent: "ember",
    hasIron: true,
    benefits: [
      "Helps maintain healthy iron stores",
      "Supports normal energy levels",
      "Gentle on the stomach",
    ],
    facts: [
      { name: "Iron (as ferrous bisglycinate chelate)", amount: "18 mg", dv: "100%" },
    ],
    otherIngredients: "Hypromellose capsule, rice flour, iron oxide (colour).",
    sizes: [30, 60, 90],
    subscribe: { 30: 21, 60: 39, 90: 54 },
    oneTime: { 30: 25, 60: 46, 90: 63 },
    variants: { label: "Strength", options: ["18 mg", "27 mg"], note: "Start at 18 mg unless your test or doctor suggests more." },
  },
  {
    handle: "starter-kit",
    name: "Starter Kit",
    short: "At-home test + 60-day Pair",
    tagline: "Not sure? Find out first.",
    timing: "Test first, then AM + PM",
    timingDetail:
      "Do the finger-prick test on day one and mail it back in the prepaid envelope. Start the Pair whenever you're ready. Results land in your inbox within about 5 business days.",
    avoid: [
      "Starting iron before your results if you're post-menopausal — wait for the numbers",
    ],
    image: "/images/kit.jpg",
    accent: "both",
    hasIron: true,
    benefits: [
      "Know your vitamin D and ferritin numbers",
      "Supports normal energy levels",
      "Helps maintain healthy iron stores",
    ],
    facts: [
      { name: "Vitamin D3 (as cholecalciferol, from lichen)", amount: "50 mcg (2,000 IU)", dv: "250%" },
      { name: "Vitamin K2 (as menaquinone-7)", amount: "90 mcg", dv: "75%" },
      { name: "Iron (as ferrous bisglycinate chelate)", amount: "18 mg", dv: "100%" },
    ],
    otherIngredients:
      "Test: lancets, collection card, prepaid return envelope. Tests 25(OH)D and ferritin through a CLIA-certified partner lab (placeholder).",
    sizes: null,
    subscribe: { 1: 89 },
    oneTime: { 1: 89 },
  },
];

export const getProduct = (handle: string) => products.find((p) => p.handle === handle);

export const perDay = (price: number, days: number) => `$${(price / days).toFixed(2)}`;

export const IRON_WARNING =
  "WARNING: Accidental overdose of iron-containing products is a leading cause of fatal poisoning in children under 6. Keep this product out of reach of children. In case of accidental overdose, call a doctor or poison control center immediately.";

export const FDA_DISCLAIMER =
  "These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.";
