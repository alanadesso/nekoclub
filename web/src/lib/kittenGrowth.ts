// Kitten weight + feeding milestones for /tools/kitten-growth.
// Numbers are typical averages — individual kittens vary, and bigger or smaller doesn't
// always mean unhealthy. Always ask your vet if a kitten is way off the curve.

export type GrowthMilestone = {
  weeks: number;
  expectedWeightG: number;
  rangeG: [number, number];
  feeding: string;
  developmental: string;
};

export const GROWTH_TABLE: GrowthMilestone[] = [
  {
    weeks: 1,
    expectedWeightG: 150,
    rangeG: [110, 200],
    feeding: "Exclusively nursing or bottle-feeding kitten formula every 2-3 hours, day and night.",
    developmental: "Eyes still closed; the kitten sleeps almost constantly between feeds.",
  },
  {
    weeks: 2,
    expectedWeightG: 250,
    rangeG: [200, 320],
    feeding: "Still on milk only, but the gaps between feeds can stretch to about 3-4 hours.",
    developmental: "Eyes open this week and ears begin to unfold; first wobbly attempts to stand.",
  },
  {
    weeks: 3,
    expectedWeightG: 350,
    rangeG: [280, 420],
    feeding: "Milk remains the main meal; you can offer a tiny smear of wet food to introduce flavour.",
    developmental: "Walking improves; the milk teeth start to push through the gums.",
  },
  {
    weeks: 4,
    expectedWeightG: 450,
    rangeG: [380, 550],
    feeding: "Begin weaning: a slushy mix of kitten formula and wet kitten food a few times a day.",
    developmental: "Playful pouncing appears and the litter tray makes its debut.",
  },
  {
    weeks: 5,
    expectedWeightG: 550,
    rangeG: [450, 680],
    feeding: "Four small wet-food meals a day, less and less formula in the mix.",
    developmental: "Confident on all four paws and starting to groom themselves.",
  },
  {
    weeks: 6,
    expectedWeightG: 700,
    rangeG: [580, 850],
    feeding: "Mostly weaned onto wet kitten food, with water freely available.",
    developmental: "Social play with siblings teaches bite inhibition and boundaries.",
  },
  {
    weeks: 7,
    expectedWeightG: 850,
    rangeG: [700, 1000],
    feeding: "Four meals a day of wet kitten food, with optional softened kibble alongside.",
    developmental: "Hunting games (stalk, pounce, grab) become much more coordinated.",
  },
  {
    weeks: 8,
    expectedWeightG: 1000,
    rangeG: [850, 1200],
    feeding: "Fully weaned: three or four kitten-food meals a day; first vet check and vaccinations due.",
    developmental: "Old enough in many regions to leave the litter and join a new home.",
  },
  {
    weeks: 10,
    expectedWeightG: 1300,
    rangeG: [1100, 1550],
    feeding: "Three or four small meals daily of complete kitten food.",
    developmental: "Personality really shows; confident exploring and bonding with humans.",
  },
  {
    weeks: 12,
    expectedWeightG: 1600,
    rangeG: [1350, 1900],
    feeding: "Three meals a day; growing fast and needing the calorie density of kitten food.",
    developmental: "Booster vaccinations around this age; baby teeth still in place.",
  },
  {
    weeks: 16,
    expectedWeightG: 2200,
    rangeG: [1800, 2700],
    feeding: "Two or three meals of kitten food each day; appetite climbs alongside growth.",
    developmental: "Adult teeth begin to replace baby teeth; spay/neuter conversations start here.",
  },
  {
    weeks: 20,
    expectedWeightG: 2800,
    rangeG: [2300, 3300],
    feeding: "Two meals a day of kitten food remain ideal until at least a year old.",
    developmental: "Lanky teenage phase — coordinated but still gangly in proportions.",
  },
  {
    weeks: 24,
    expectedWeightG: 3200,
    rangeG: [2700, 3800],
    feeding: "Two meals a day; check the body-condition score with your vet at the six-month visit.",
    developmental: "Around 75% of adult size; sexual maturity has usually arrived by now.",
  },
  {
    weeks: 52,
    expectedWeightG: 4000,
    rangeG: [3200, 5000],
    feeding: "Transition to adult cat food (gradually, over a week or two) once growth plateaus.",
    developmental: "Officially an adult cat — most cats reach final adult size between 12 and 18 months.",
  },
];

export function expectedWeightG(weeks: number): number {
  if (weeks <= 0) return 100;
  const first = GROWTH_TABLE[0];
  const last = GROWTH_TABLE[GROWTH_TABLE.length - 1];
  if (weeks <= first.weeks) {
    // Interpolate from birth (~100g) to week 1.
    const t = weeks / first.weeks;
    return Math.round(100 + (first.expectedWeightG - 100) * t);
  }
  if (weeks >= last.weeks) return last.expectedWeightG;
  for (let i = 0; i < GROWTH_TABLE.length - 1; i++) {
    const a = GROWTH_TABLE[i];
    const b = GROWTH_TABLE[i + 1];
    if (weeks >= a.weeks && weeks <= b.weeks) {
      const t = (weeks - a.weeks) / (b.weeks - a.weeks);
      return Math.round(a.expectedWeightG + (b.expectedWeightG - a.expectedWeightG) * t);
    }
  }
  return last.expectedWeightG;
}

export function isWeightHealthy(
  weeks: number,
  weightG: number,
): "low" | "healthy" | "high" | "unknown" {
  if (weeks < 0 || weightG <= 0) return "unknown";
  // Find the surrounding milestones and interpolate the healthy range.
  const first = GROWTH_TABLE[0];
  const last = GROWTH_TABLE[GROWTH_TABLE.length - 1];
  let lowG: number;
  let highG: number;
  if (weeks <= first.weeks) {
    [lowG, highG] = first.rangeG;
  } else if (weeks >= last.weeks) {
    [lowG, highG] = last.rangeG;
  } else {
    let a: GrowthMilestone = first;
    let b: GrowthMilestone = last;
    for (let i = 0; i < GROWTH_TABLE.length - 1; i++) {
      if (weeks >= GROWTH_TABLE[i].weeks && weeks <= GROWTH_TABLE[i + 1].weeks) {
        a = GROWTH_TABLE[i];
        b = GROWTH_TABLE[i + 1];
        break;
      }
    }
    const t = (weeks - a.weeks) / (b.weeks - a.weeks);
    lowG = a.rangeG[0] + (b.rangeG[0] - a.rangeG[0]) * t;
    highG = a.rangeG[1] + (b.rangeG[1] - a.rangeG[1]) * t;
  }
  if (weightG < lowG) return "low";
  if (weightG > highG) return "high";
  return "healthy";
}

// Rough kitten calorie guideline. ~200 kcal/kg up to about 16 weeks (4 months),
// tapering linearly to roughly 100 kcal/kg by 52 weeks. Always confirm with your vet.
export function dailyKcalForKittenG(currentWeightG: number, weeks: number): number {
  if (currentWeightG <= 0 || weeks < 0) return 0;
  const kg = currentWeightG / 1000;
  let kcalPerKg: number;
  if (weeks <= 16) {
    kcalPerKg = 200;
  } else if (weeks >= 52) {
    kcalPerKg = 100;
  } else {
    const t = (weeks - 16) / (52 - 16);
    kcalPerKg = 200 - (200 - 100) * t;
  }
  return Math.round(kg * kcalPerKg);
}
