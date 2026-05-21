// Standard feline age mapping: year 1 = 15 human years, year 2 = 24,
// each additional year = +4. Accepts fractional cat years.
export function humanAge(catYears: number): number {
  if (catYears <= 0) return 0;
  if (catYears <= 1) return Math.round(catYears * 15);
  if (catYears <= 2) return Math.round(15 + (catYears - 1) * 9);
  return Math.round(24 + (catYears - 2) * 4);
}

export type Stage = "kitten" | "junior" | "adult" | "mature" | "senior" | "geriatric";

export type LifeStage = { stage: Stage; label: string; maxYears: number; note: string };

// Life-stage bands follow common feline life-stage guidance (original wording).
export const LIFE_STAGES: LifeStage[] = [
  { stage: "kitten", label: "Kitten", maxYears: 0.5, note: "Rapid growth and nonstop play — frequent meals and lots of socialising." },
  { stage: "junior", label: "Junior", maxYears: 2, note: "Teenager energy: still maturing, learning the ropes, and very active." },
  { stage: "adult", label: "Adult", maxYears: 6, note: "In their prime — settled, healthy, and full of personality." },
  { stage: "mature", label: "Mature", maxYears: 10, note: "The feline middle years; keep an eye on weight and activity." },
  { stage: "senior", label: "Senior", maxYears: 14, note: "Slowing down a little; gentler play and regular vet checks help." },
  { stage: "geriatric", label: "Geriatric", maxYears: Infinity, note: "A grand old cat — warmth, soft beds, and easy access to everything." },
];

export function lifeStage(catYears: number): LifeStage {
  return LIFE_STAGES.find((s) => catYears <= s.maxYears) ?? LIFE_STAGES[LIFE_STAGES.length - 1];
}

// Stages where senior-cat affiliate products are relevant.
export const SENIOR_STAGES: Stage[] = ["mature", "senior", "geriatric"];
