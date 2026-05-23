// Playful cat-zodiac matcher. Each Western sign and Japanese zodiac animal gets
// reimagined as a cat personality archetype. All wording is ORIGINAL and
// paraphrased for fun — this is entertainment, not astrology.

export type Sign = {
  key: string;
  name: string;
  emoji: string;
  dates: string;
  catName: string;
  blurb: string;
  treat: string;
};

export const WESTERN_ZODIAC: Sign[] = [
  {
    key: "aries",
    name: "Aries",
    emoji: "♈",
    dates: "Mar 21 – Apr 19",
    catName: "The Pounce Champion",
    blurb: "Bold, fiery and always first into the cardboard box. An Aries cat charges through life face-first — they'll pounce, fight the curtains, then nap with their paws still in the air.",
    treat: "A fresh wand toy and a wide-open hallway to sprint down.",
  },
  {
    key: "taurus",
    name: "Taurus",
    emoji: "♉",
    dates: "Apr 20 – May 20",
    catName: "The Comfort Connoisseur",
    blurb: "Soft beds, steady routines and snack times to the minute. A Taurus cat is patient and lovely until you move the food bowl six inches — then it's war.",
    treat: "A heated cat bed and a strict dinner schedule.",
  },
  {
    key: "gemini",
    name: "Gemini",
    emoji: "♊",
    dates: "May 21 – Jun 20",
    catName: "The Curious Chatterbox",
    blurb: "Bright-eyed, talky and constantly switching mood. A Gemini cat will demand cuddles, then demand to be left alone, then demand cuddles again — all inside three minutes.",
    treat: "A puzzle feeder and a window with a busy street view.",
  },
  {
    key: "cancer",
    name: "Cancer",
    emoji: "♋",
    dates: "Jun 21 – Jul 22",
    catName: "The Velcro Cat",
    blurb: "Soft, sensitive and deeply bonded. A Cancer cat will follow you room to room, nap on your laundry, and quietly know when you need a purr on the chest.",
    treat: "A warm worn-out hoodie left out on the bed.",
  },
  {
    key: "leo",
    name: "Leo",
    emoji: "♌",
    dates: "Jul 23 – Aug 22",
    catName: "The Tiny Sun King",
    blurb: "Dramatic, golden and absolutely the centre of attention. A Leo cat poses on the highest cushion in the room and demands applause for existing.",
    treat: "A sunny windowsill and an audience to nap in front of.",
  },
  {
    key: "virgo",
    name: "Virgo",
    emoji: "♍",
    dates: "Aug 23 – Sep 22",
    catName: "The Tidy Grooming Perfectionist",
    blurb: "Neat, observant and quietly judgemental. A Virgo cat keeps their fur immaculate, sorts their toys by mood, and side-eyes you when you reorganise the shelves.",
    treat: "A clean, freshly-scooped litter tray and a tall observation perch.",
  },
  {
    key: "libra",
    name: "Libra",
    emoji: "♎",
    dates: "Sep 23 – Oct 22",
    catName: "The Diplomat Floof",
    blurb: "Charming, sociable and a peacemaker between household cats. A Libra cat melts hearts at the front door and somehow ends up with three favourite people.",
    treat: "A soft brush session in the middle of the living room.",
  },
  {
    key: "scorpio",
    name: "Scorpio",
    emoji: "♏",
    dates: "Oct 23 – Nov 21",
    catName: "The Mystery Stalker",
    blurb: "Intense, watchful and a little mysterious. A Scorpio cat appears from behind a door at 3 a.m., locks eyes with you, and refuses to explain why.",
    treat: "A cardboard ambush fort and a feather toy that twitches.",
  },
  {
    key: "sagittarius",
    name: "Sagittarius",
    emoji: "♐",
    dates: "Nov 22 – Dec 21",
    catName: "The Adventure Floof",
    blurb: "Curious, optimistic and convinced the universe is one big box to explore. A Sagittarius cat hops in any open suitcase and treats vet trips as field trips.",
    treat: "A cat backpack with a window and a quiet patio outing.",
  },
  {
    key: "capricorn",
    name: "Capricorn",
    emoji: "♑",
    dates: "Dec 22 – Jan 19",
    catName: "The Senior Executive Cat",
    blurb: "Composed, disciplined and definitely the household CEO. A Capricorn cat keeps a tight schedule, naps with intent, and gives you one (1) blink of approval per week.",
    treat: "A high shelf with a clear view of the entire flat.",
  },
  {
    key: "aquarius",
    name: "Aquarius",
    emoji: "♒",
    dates: "Jan 20 – Feb 18",
    catName: "The Quirky Inventor",
    blurb: "Eccentric, brainy and frequently up to something. An Aquarius cat ignores the new toy you bought and plays with the box, the receipt and the plastic ring.",
    treat: "An empty cardboard box and a single mysterious bottle cap.",
  },
  {
    key: "pisces",
    name: "Pisces",
    emoji: "♓",
    dates: "Feb 19 – Mar 20",
    catName: "The Dreamy Loaf",
    blurb: "Gentle, intuitive and a champion napper. A Pisces cat purrs through long sunlit dreams and somehow knows when you've had a rough day.",
    treat: "A fluffy blanket in a sunbeam and a slow tummy rub if invited.",
  },
];

export const JAPANESE_ZODIAC: Sign[] = [
  {
    key: "rat",
    name: "Rat",
    emoji: "🐀",
    dates: "Year of the Rat",
    catName: "The Crumb Detective",
    blurb: "Clever, resourceful and forever investigating the kitchen floor. A Rat-year cat opens cabinets you thought were childproof and remembers exactly which drawer has the treats.",
    treat: "A puzzle feeder hidden behind a chair — extra credit for effort.",
  },
  {
    key: "ox",
    name: "Ox",
    emoji: "🐂",
    dates: "Year of the Ox",
    catName: "The Steady Loaf",
    blurb: "Patient, strong and reliably present. An Ox-year cat sits in the same spot on the same cushion at the same time every day — and would prefer you not move it.",
    treat: "An unchanging routine and a sturdy scratching post.",
  },
  {
    key: "tiger",
    name: "Tiger",
    emoji: "🐅",
    dates: "Year of the Tiger",
    catName: "The Stripey Daredevil",
    blurb: "Bold, brave and a tiny apex predator at heart. A Tiger-year cat lurks behind the sofa, springs at ankles, and considers a closed door a personal insult.",
    treat: "A long teaser wand and an open-plan room to charge through.",
  },
  {
    key: "rabbit",
    name: "Rabbit",
    emoji: "🐇",
    dates: "Year of the Rabbit",
    catName: "The Gentle Bouncer",
    blurb: "Soft, kind and a touch shy. A Rabbit-year cat lingers in doorways, twitches at sudden sounds, and gives the best head bumps once you've earned them.",
    treat: "A cosy hiding nook and a slow, gentle approach.",
  },
  {
    key: "dragon",
    name: "Dragon",
    emoji: "🐉",
    dates: "Year of the Dragon",
    catName: "The Drama King (or Queen)",
    blurb: "Magnificent, theatrical and convinced they're descended from royalty. A Dragon-year cat enters a room like there should be a fanfare and exits as if cameras are following.",
    treat: "A velvet cushion on the highest shelf — and constant praise.",
  },
  {
    key: "snake",
    name: "Snake",
    emoji: "🐍",
    dates: "Year of the Snake",
    catName: "The Silent Observer",
    blurb: "Wise, watchful and devastatingly elegant. A Snake-year cat sits perfectly still, eyes half-closed, knowing exactly what is going on in every room of the house.",
    treat: "A long sunbeam on a quiet afternoon — and no children.",
  },
  {
    key: "horse",
    name: "Horse",
    emoji: "🐎",
    dates: "Year of the Horse",
    catName: "The Zoomies Pro",
    blurb: "Energetic, free-spirited and a habitual 3 a.m. sprinter. A Horse-year cat treats hallways as racetracks and considers stationary humans a kind of obstacle course.",
    treat: "An empty corridor and a feather chase right before bed.",
  },
  {
    key: "goat",
    name: "Goat",
    emoji: "🐐",
    dates: "Year of the Goat",
    catName: "The Soft-Hearted Snuggler",
    blurb: "Gentle, artistic and lap-loving. A Goat-year cat curls into the smallest possible loaf shape and stays there for several hours, gently judging your interior design.",
    treat: "A handknitted blanket and a long Sunday afternoon nap.",
  },
  {
    key: "monkey",
    name: "Monkey",
    emoji: "🐒",
    dates: "Year of the Monkey",
    catName: "The Mischief Engineer",
    blurb: "Clever, playful and chronically up to no good. A Monkey-year cat learns how to open doors within a week and uses the skill exclusively at 5 a.m.",
    treat: "A treat puzzle they have to solve to eat dinner.",
  },
  {
    key: "rooster",
    name: "Rooster",
    emoji: "🐓",
    dates: "Year of the Rooster",
    catName: "The Dawn Alarm",
    blurb: "Proud, punctual and never quiet. A Rooster-year cat begins yelling for breakfast precisely seven minutes before your alarm, every single morning.",
    treat: "An automatic feeder set to go off at sunrise — for your sanity.",
  },
  {
    key: "dog",
    name: "Dog",
    emoji: "🐕",
    dates: "Year of the Dog",
    catName: "The Loyal Shadow",
    blurb: "Loyal, honest and surprisingly cuddly. A Dog-year cat follows you from room to room, greets you at the door, and is just one bark away from being someone's labrador.",
    treat: "A walk around the flat with you, slowly, several times a day.",
  },
  {
    key: "boar",
    name: "Boar",
    emoji: "🐗",
    dates: "Year of the Boar",
    catName: "The Generous Glutton",
    blurb: "Warm-hearted, easy-going and powered almost entirely by snacks. A Boar-year cat is a great cuddler, an even greater eater, and an enthusiastic taste-tester of yours.",
    treat: "A second dinner — but in a slow-feeder bowl.",
  },
];

const ZODIAC_RANGES: { key: string; from: [number, number]; to: [number, number] }[] = [
  { key: "capricorn", from: [12, 22], to: [1, 19] },
  { key: "aquarius", from: [1, 20], to: [2, 18] },
  { key: "pisces", from: [2, 19], to: [3, 20] },
  { key: "aries", from: [3, 21], to: [4, 19] },
  { key: "taurus", from: [4, 20], to: [5, 20] },
  { key: "gemini", from: [5, 21], to: [6, 20] },
  { key: "cancer", from: [6, 21], to: [7, 22] },
  { key: "leo", from: [7, 23], to: [8, 22] },
  { key: "virgo", from: [8, 23], to: [9, 22] },
  { key: "libra", from: [9, 23], to: [10, 22] },
  { key: "scorpio", from: [10, 23], to: [11, 21] },
  { key: "sagittarius", from: [11, 22], to: [12, 21] },
];

const inRange = (
  month: number,
  day: number,
  from: [number, number],
  to: [number, number],
): boolean => {
  const [fm, fd] = from;
  const [tm, td] = to;
  if (fm <= tm) {
    if (month === fm) return day >= fd;
    if (month === tm) return day <= td;
    return month > fm && month < tm;
  }
  if (month === fm) return day >= fd;
  if (month === tm) return day <= td;
  return month > fm || month < tm;
};

export function signForDate(month: number, day: number): Sign {
  for (const range of ZODIAC_RANGES) {
    if (inRange(month, day, range.from, range.to)) {
      const found = WESTERN_ZODIAC.find((s) => s.key === range.key);
      if (found) return found;
    }
  }
  return WESTERN_ZODIAC[0];
}
