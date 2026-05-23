// Cat pregnancy & gestation timeline reference. General educational info —
// every pregnancy is different, so always work with your vet for confirmation, scans,
// and birth planning. Typical feline gestation runs 63-67 days.

export type GestationStage = {
  weekRange: string;
  daysFrom: number;
  daysTo: number;
  title: string;
  what: string;
  signs: string[];
  care: string;
};

export const GESTATION: GestationStage[] = [
  {
    weekRange: "Week 1-2",
    daysFrom: 0,
    daysTo: 14,
    title: "Fertilisation and implantation",
    what: "Fertilised eggs travel down the fallopian tubes and embed in the uterine wall around days 10-14. Outwardly, the queen looks completely normal.",
    signs: [
      "No visible changes",
      "Behaviour and appetite unchanged",
      "Mating may have occurred 5-10 days earlier",
    ],
    care: "Confirm mating dates and start a calendar — most accurate due-date guesses are anchored here.",
  },
  {
    weekRange: "Week 3",
    daysFrom: 15,
    daysTo: 21,
    title: "Pinking up",
    what: "Around day 18-21 the nipples become noticeably pinker and slightly enlarged — a classic early sign in first-time queens.",
    signs: [
      "Pink, swollen nipples",
      "Mild appetite shift (sometimes a brief dip)",
      "A little more affectionate or seeking quiet spots",
    ],
    care: "Book a vet visit; from day 17 a vet can sometimes confirm pregnancy by gentle abdominal palpation.",
  },
  {
    weekRange: "Week 4",
    daysFrom: 22,
    daysTo: 28,
    title: "Ultrasound confirms it",
    what: "From about day 25 an ultrasound scan can show fetal heartbeats and roughly count the kittens. The queen's belly may start looking subtly rounder.",
    signs: [
      "Slight belly rounding low and behind the ribs",
      "Steadier appetite, sometimes mild morning queasiness",
      "Mood often calm and content",
    ],
    care: "Schedule the confirmation ultrasound and start switching gradually to a kitten or all-life-stages food for richer nutrition.",
  },
  {
    weekRange: "Week 5",
    daysFrom: 29,
    daysTo: 35,
    title: "Movement begins",
    what: "Kittens grow rapidly and by around day 35 you may feel gentle movement if you rest a hand on her side. The belly clearly looks pregnant now.",
    signs: [
      "Visible belly growth",
      "Notably larger appetite",
      "Sleeping more and seeking warm hideaways",
    ],
    care: "Increase her food gradually — by the end of pregnancy she'll eat about 1.5x her maintenance amount; offer smaller, more frequent meals.",
  },
  {
    weekRange: "Week 6-7",
    daysFrom: 36,
    daysTo: 49,
    title: "Skeletons form",
    what: "From about day 42 the kittens' skeletons are mineralised enough to show on X-ray, which is the most reliable way to count them.",
    signs: [
      "Obvious pear-shaped belly",
      "Kitten movement easily felt from outside",
      "Mammary glands enlarging",
    ],
    care: "Set up a quiet nesting box in a low-traffic room and let her get used to it — most queens choose the den a week or so before birth.",
  },
  {
    weekRange: "Week 8",
    daysFrom: 50,
    daysTo: 56,
    title: "Nesting begins",
    what: "She becomes restless and territorial, scoping out birthing spots and arranging her chosen nest. Movements inside the belly are very visible.",
    signs: [
      "Restless, pacing, checking quiet corners",
      "Reduced appetite as kittens crowd the stomach",
      "Increased grooming, especially of the belly and rear",
    ],
    care: "Stock the supplies: clean towels, a heating pad on low, kitten formula, a digital scale, and your vet's after-hours number.",
  },
  {
    weekRange: "Week 9",
    daysFrom: 57,
    daysTo: 63,
    title: "Pre-labour",
    what: "In the final days you'll see milk production and a temperature drop (below 37.8°C / 100°F) 12-24 hours before labour begins.",
    signs: [
      "Drop in body temperature",
      "Visible milk and waxy plug from the nipples",
      "Loss of appetite and persistent nesting",
      "Vocal, clingy, or hiding away alone",
    ],
    care: "Stay nearby but calm; check on her without crowding and have the vet's emergency line within reach.",
  },
  {
    weekRange: "Day 63-67",
    daysFrom: 63,
    daysTo: 67,
    title: "Labour and birth",
    what: "Kittens usually arrive 5-30 minutes apart over several hours. Most queens manage on their own; your job is to stay quiet, dim the lights, and watch for trouble.",
    signs: [
      "Strong contractions and straining",
      "Clear or pinkish discharge",
      "Loud purring or vocalising between kittens",
      "Licking each newborn clean and chewing the umbilical cord",
    ],
    care: "Call the vet immediately if she strains hard for more than 30 minutes with no kitten, if there's heavy bleeding, or if a kitten seems stuck.",
  },
];

export type Tip = { title: string; body: string };

export const PREP_TIPS: Tip[] = [
  {
    title: "Confirm with your vet early",
    body: "An ultrasound from week 4 confirms pregnancy and roughly dates it — and an X-ray near the end tells you how many kittens to expect.",
  },
  {
    title: "Switch to kitten food",
    body: "From around week 4, gradually transition to kitten or all-life-stages food; the extra calories and protein support both the queen and her growing litter.",
  },
  {
    title: "Build a nesting box",
    body: "A large cardboard box with low entry, lined with clean towels, in a warm quiet room. Introduce it about two weeks before the due date so she chooses it on her own.",
  },
  {
    title: "Keep her indoors near the end",
    body: "From week 7 onwards keep her safely inside so she doesn't pick an inaccessible spot (a neighbour's shed, under the deck) to give birth.",
  },
  {
    title: "Learn the labour warning signs",
    body: "Strong straining for more than 30 minutes with no kitten, dark green discharge before any kitten appears, or a clearly stuck kitten all mean call the vet now.",
  },
  {
    title: "Prepare a birth kit",
    body: "Clean towels, a digital scale for weighing kittens, kitten formula and bottles as a backup, dental floss for tying umbilical cords, and the vet's emergency number.",
  },
  {
    title: "Don't disturb during labour",
    body: "Watch from a respectful distance — interfering can stall labour. Step in only if a kitten is stuck or the mother ignores a newborn.",
  },
  {
    title: "Plan post-partum care",
    body: "Schedule a vet check within 24-48 hours, keep the nest warm (around 30°C / 86°F for the first week), and weigh kittens daily so you spot any failing-to-thrive early.",
  },
];

export function dueDateFromConception(conceptionISO: string): string {
  const start = new Date(conceptionISO);
  if (Number.isNaN(start.getTime())) return "";
  const due = new Date(start.getTime() + 65 * 24 * 60 * 60 * 1000);
  return due.toISOString().slice(0, 10);
}

export function stageFor(dayInPregnancy: number): GestationStage | null {
  if (!Number.isFinite(dayInPregnancy) || dayInPregnancy < 0) return null;
  return GESTATION.find((s) => dayInPregnancy >= s.daysFrom && dayInPregnancy <= s.daysTo) ?? null;
}
