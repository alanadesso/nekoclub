// Cat vaccination & deworming schedule reference. General guidance only —
// regional regulations and individual risk profiles vary, so always ask your vet
// for the schedule that fits your cat.

export type Shot = {
  age: string;
  weeks: number;
  ageGroup: "kitten" | "adult" | "senior";
  vaccines: string[];
  notes: string;
};

export const VACCINATION_SCHEDULE: Shot[] = [
  {
    age: "6-8 weeks",
    weeks: 7,
    ageGroup: "kitten",
    vaccines: ["FVRCP (core, first dose)"],
    notes: "First combination shot covers feline herpesvirus, calicivirus, and panleukopenia.",
  },
  {
    age: "10-12 weeks",
    weeks: 11,
    ageGroup: "kitten",
    vaccines: ["FVRCP (booster)", "FeLV (first dose, if outdoor or in a multi-cat home)"],
    notes: "Second FVRCP, plus the first FeLV dose for cats with any outdoor or shared exposure.",
  },
  {
    age: "14-16 weeks",
    weeks: 15,
    ageGroup: "kitten",
    vaccines: ["FVRCP (final kitten dose)", "Rabies (core, where required)", "FeLV (booster)"],
    notes: "Completes the kitten series; rabies is legally required in many regions from this age.",
  },
  {
    age: "6 months",
    weeks: 26,
    ageGroup: "kitten",
    vaccines: ["Spay/neuter visit (no shots usually)"],
    notes: "Not a vaccination per se — a good chance for your vet to review the schedule.",
  },
  {
    age: "1 year (or 1 year after final kitten shots)",
    weeks: 52,
    ageGroup: "adult",
    vaccines: ["FVRCP (booster)", "Rabies (booster)", "FeLV (booster if at risk)"],
    notes: "The first adult boosters lock in the immunity built during the kitten series.",
  },
  {
    age: "2 years",
    weeks: 104,
    ageGroup: "adult",
    vaccines: ["FVRCP (booster, often 3-yearly thereafter)"],
    notes: "Many vets move to a 3-year cycle for FVRCP after the first adult booster.",
  },
  {
    age: "3 years",
    weeks: 156,
    ageGroup: "adult",
    vaccines: ["Rabies (booster — 1 or 3-yearly per local law)"],
    notes: "Rabies cadence is set by local law and the specific vaccine product used.",
  },
  {
    age: "4 years",
    weeks: 208,
    ageGroup: "adult",
    vaccines: ["FeLV (booster if at risk)"],
    notes: "FeLV is typically yearly for cats with outdoor access or new feline housemates.",
  },
  {
    age: "Annual wellness",
    weeks: 365,
    ageGroup: "adult",
    vaccines: ["Health check (boosters as scheduled)"],
    notes: "Annual exams catch problems early even when no vaccines are due that year.",
  },
  {
    age: "Senior (10+ years)",
    weeks: 520,
    ageGroup: "senior",
    vaccines: ["Boosters per vet's risk assessment"],
    notes: "Older cats benefit from twice-yearly check-ups and individualised vaccine planning.",
  },
];

export type Vaccine = {
  code: string;
  name: string;
  type: "core" | "non-core";
  protects: string;
  cadence: string;
};

export const VACCINES: Vaccine[] = [
  {
    code: "FVRCP",
    name: "Feline viral rhinotracheitis, calicivirus, panleukopenia",
    type: "core",
    protects: "Three highly contagious feline viruses that cause respiratory disease and a fatal gastrointestinal illness.",
    cadence: "Kitten series, 1-year booster, then every 1-3 years depending on product and lifestyle.",
  },
  {
    code: "Rabies",
    name: "Rabies",
    type: "core",
    protects: "Rabies virus — fatal to cats and a serious zoonotic risk for humans.",
    cadence: "First dose around 14-16 weeks, then 1 or 3-yearly as local law requires.",
  },
  {
    code: "FeLV",
    name: "Feline leukemia virus",
    type: "non-core",
    protects: "Feline leukemia, which suppresses the immune system and is spread through close cat-to-cat contact.",
    cadence: "Strongly recommended for kittens; ongoing boosters for outdoor or multi-cat homes.",
  },
  {
    code: "FIV",
    name: "Feline immunodeficiency virus",
    type: "non-core",
    protects: "FIV, the feline cousin of HIV — only available in some regions, and not widely used.",
    cadence: "Region-specific; discuss with your vet if at all.",
  },
  {
    code: "Bordetella",
    name: "Bordetella bronchiseptica",
    type: "non-core",
    protects: "A bacterial respiratory infection that spreads in shelters and boarding catteries.",
    cadence: "Considered for cats heading into high-density environments; usually annual.",
  },
];

export type Deworming = { age: string; weeks: number; product: string; notes: string };

export const DEWORMING: Deworming[] = [
  {
    age: "2 weeks",
    weeks: 2,
    product: "Pyrantel pamoate (kitten-safe roundworm wormer)",
    notes: "Almost all kittens are born with roundworms; the first dose starts very young.",
  },
  {
    age: "4 weeks",
    weeks: 4,
    product: "Pyrantel pamoate (repeat dose)",
    notes: "Repeats catch worms that hatched after the first dose.",
  },
  {
    age: "6 weeks",
    weeks: 6,
    product: "Broad-spectrum wormer (roundworm + tapeworm if needed)",
    notes: "Your vet will pick a kitten-weight-appropriate product.",
  },
  {
    age: "8 weeks",
    weeks: 8,
    product: "Broad-spectrum wormer + flea preventive",
    notes: "Fleas spread tapeworm — preventives often combine the two.",
  },
  {
    age: "12 weeks",
    weeks: 12,
    product: "Broad-spectrum wormer",
    notes: "Final paediatric dose before moving to an adult schedule.",
  },
  {
    age: "16 weeks",
    weeks: 16,
    product: "Adult-style wormer",
    notes: "Once kittens reach this age, they move onto the regular adult cadence.",
  },
  {
    age: "Every 3 months (indoor + outdoor risk)",
    weeks: 52,
    product: "Broad-spectrum adult wormer",
    notes: "Quarterly deworming is the common recommendation for cats that hunt or go outdoors.",
  },
  {
    age: "Every 6-12 months (strictly indoor, low risk)",
    weeks: 104,
    product: "Routine wormer per vet's risk assessment",
    notes: "Strictly indoor cats with no flea exposure can be on a lighter schedule — your vet will confirm.",
  },
];

export const DISCLAIMER =
  "Schedules and product names vary by region and by individual risk — always ask your vet for the plan that fits your cat.";
