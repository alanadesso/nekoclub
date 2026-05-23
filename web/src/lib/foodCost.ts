// Monthly food + litter cost estimator data for /tools/food-cost.
// Prices are representative USD figures (2026 retail averages) — actual costs vary
// by brand, region, and bulk discounts. This is a planning estimate, not a quote.

export type DietType = "dry" | "wet" | "mixed" | "premium-wet";
export type LitterType = "clay" | "clumping" | "crystal" | "natural" | "pellet";

export type DietProfile = {
  key: DietType;
  label: string;
  pricePerKgUsd: number;
  gramsPerKgBodyweightPerDay: number;
  blurb: string;
};

export type LitterProfile = {
  key: LitterType;
  label: string;
  pricePerKgUsd: number;
  kgPerCatPerMonth: number;
  blurb: string;
};

export const DIETS: DietProfile[] = [
  {
    key: "dry",
    label: "Dry kibble",
    pricePerKgUsd: 8,
    gramsPerKgBodyweightPerDay: 20,
    blurb: "Affordable and shelf-stable; calorie-dense so portions stay small.",
  },
  {
    key: "wet",
    label: "Wet food (cans/pouches)",
    pricePerKgUsd: 12,
    gramsPerKgBodyweightPerDay: 50,
    blurb: "Higher moisture supports hydration; you'll feed more grams per day than with dry.",
  },
  {
    key: "mixed",
    label: "Mixed (dry + wet)",
    pricePerKgUsd: 10,
    gramsPerKgBodyweightPerDay: 35,
    blurb: "A common compromise — kibble for convenience, wet food for variety and water intake.",
  },
  {
    key: "premium-wet",
    label: "Premium wet / grain-free",
    pricePerKgUsd: 18,
    gramsPerKgBodyweightPerDay: 55,
    blurb: "Boutique and prescription wet diets cost more but often have richer ingredients — ask your vet whether your cat needs it.",
  },
];

export const LITTERS: LitterProfile[] = [
  {
    key: "clay",
    label: "Non-clumping clay",
    pricePerKgUsd: 1,
    kgPerCatPerMonth: 7,
    blurb: "The cheapest option, but you'll change the whole tray more often.",
  },
  {
    key: "clumping",
    label: "Clumping clay",
    pricePerKgUsd: 2,
    kgPerCatPerMonth: 5,
    blurb: "Easy to scoop, longer-lasting, and the most common choice in modern households.",
  },
  {
    key: "crystal",
    label: "Silica crystal",
    pricePerKgUsd: 5,
    kgPerCatPerMonth: 4,
    blurb: "Lightweight and very absorbent; a single fill can last weeks per cat.",
  },
  {
    key: "natural",
    label: "Natural (corn / wheat / tofu)",
    pricePerKgUsd: 3,
    kgPerCatPerMonth: 5,
    blurb: "Biodegradable and low-dust — popular with eco-minded households.",
  },
  {
    key: "pellet",
    label: "Wood / paper pellet",
    pricePerKgUsd: 2,
    kgPerCatPerMonth: 6,
    blurb: "Gentle on sensitive paws and good for post-surgery recovery; some cats need time to adjust.",
  },
];

export function monthlyFoodCostUsd(
  catWeightKg: number,
  diet: DietType,
  numCats: number,
): number {
  const profile = DIETS.find((d) => d.key === diet);
  if (!profile || catWeightKg <= 0 || numCats <= 0) return 0;
  const gramsPerDay = catWeightKg * profile.gramsPerKgBodyweightPerDay;
  const kgPerMonth = (gramsPerDay * 30) / 1000;
  return Math.round(kgPerMonth * profile.pricePerKgUsd * numCats * 100) / 100;
}

export function monthlyLitterCostUsd(litter: LitterType, numCats: number): number {
  const profile = LITTERS.find((l) => l.key === litter);
  if (!profile || numCats <= 0) return 0;
  return Math.round(profile.kgPerCatPerMonth * profile.pricePerKgUsd * numCats * 100) / 100;
}

export function annualEstimateUsd(
  catWeightKg: number,
  diet: DietType,
  litter: LitterType,
  numCats: number,
): { food: number; litter: number; total: number } {
  const monthlyFood = monthlyFoodCostUsd(catWeightKg, diet, numCats);
  const monthlyLitter = monthlyLitterCostUsd(litter, numCats);
  const food = Math.round(monthlyFood * 12 * 100) / 100;
  const litterAnnual = Math.round(monthlyLitter * 12 * 100) / 100;
  return {
    food,
    litter: litterAnnual,
    total: Math.round((food + litterAnnual) * 100) / 100,
  };
}

export const PRESETS: {
  label: string;
  catWeightKg: number;
  diet: DietType;
  litter: LitterType;
  numCats: number;
}[] = [
  { label: "Indoor kitten", catWeightKg: 2, diet: "wet", litter: "natural", numCats: 1 },
  { label: "Adult tabby", catWeightKg: 4.5, diet: "mixed", litter: "clumping", numCats: 1 },
  { label: "Senior cat", catWeightKg: 4, diet: "premium-wet", litter: "crystal", numCats: 1 },
  { label: "Two-cat household", catWeightKg: 4.5, diet: "mixed", litter: "clumping", numCats: 2 },
];
