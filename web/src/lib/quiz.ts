// Cat quiz content. Facts paraphrased from cats.md (original wording).

export type Trivia = {
  q: string;
  options: string[];
  answer: number; // index into options
  fact: string;
};

export const TRIVIA: Trivia[] = [
  {
    q: "Roughly how many hours a day does the average cat sleep?",
    options: ["4–6", "8–10", "12–16", "20–22"],
    answer: 2,
    fact: "Cats are crepuscular and snooze 12–16 hours a day — kittens and seniors even more.",
  },
  {
    q: "Which taste can cats NOT detect?",
    options: ["Sweet", "Salty", "Bitter", "Sour"],
    answer: 0,
    fact: "Cats lack a working sweet receptor (a Tas1r2 pseudogene), an adaptation to a meat-only diet.",
  },
  {
    q: "What is a group of cats called?",
    options: ["A pounce", "A clowder", "A glaring", "A mischief"],
    answer: 1,
    fact: "A group of cats is a 'clowder'. (A group of kittens is a 'kindle'.)",
  },
  {
    q: "About how old was the longest-lived cat on record?",
    options: ["22 years", "28 years", "33 years", "38 years"],
    answer: 3,
    fact: "Creme Puff of Texas lived 38 years and 3 days (1967–2005).",
  },
  {
    q: "Which ancient culture honoured cats through the goddess Bastet?",
    options: ["Rome", "Egypt", "Greece", "Persia"],
    answer: 1,
    fact: "In ancient Egypt cats were sacred, associated with the goddess Bastet.",
  },
  {
    q: "Japan's lucky 'beckoning cat' figurine is the…",
    options: ["Maneki-neko", "Tanuki", "Daruma", "Koma-inu"],
    answer: 0,
    fact: "The maneki-neko ('beckoning cat') is a common good-fortune charm in Japan.",
  },
  {
    q: "Roughly how many whiskers does a cat have on each side of its muzzle?",
    options: ["6", "12", "24", "40"],
    answer: 2,
    fact: "Cats typically have about 24 whiskers — proprioceptive 'width gauges' for tight gaps.",
  },
  {
    q: "A cat's hearing reaches up to about…",
    options: ["20 kHz", "45 kHz", "85 kHz", "150 kHz"],
    answer: 2,
    fact: "Cats hear up to ~85 kHz — far beyond humans (~20 kHz) and even dogs.",
  },
];

export type PersonalityQuestion = {
  q: string;
  options: { label: string; type: string }[];
};

export type Archetype = { name: string; emoji: string; blurb: string };

export const ARCHETYPES: Record<string, Archetype> = {
  loaf: { name: "The Lap Loaf", emoji: "🍞", blurb: "Cuddly, warm, and permanently in nap mode. Your ideal day is a sunbeam and a human to sit on." },
  gremlin: { name: "The Zoomie Gremlin", emoji: "😼", blurb: "Chaos incarnate. 3 a.m. sprints, knocked-over cups, zero regrets. Life is a toy." },
  sniper: { name: "The Window Sniper", emoji: "🪟", blurb: "Focused hunter. You chatter at birds, stalk the laser, and never miss a pounce." },
  aristocat: { name: "The Aloof Aristocat", emoji: "👑", blurb: "Elegant and independent. Affection is on YOUR terms, thank you very much." },
  explorer: { name: "The Curious Explorer", emoji: "🧭", blurb: "Every box, bag, and cupboard must be investigated. Adventure first, dignity later." },
};

export const PERSONALITY: PersonalityQuestion[] = [
  {
    q: "It's 3 a.m. You are…",
    options: [
      { label: "Curled on a warm human", type: "loaf" },
      { label: "Doing laps of the hallway", type: "gremlin" },
      { label: "Staring out the window", type: "sniper" },
      { label: "Asleep on the highest shelf", type: "aristocat" },
    ],
  },
  {
    q: "A new cardboard box appears. You…",
    options: [
      { label: "Nap in it immediately", type: "loaf" },
      { label: "Attack it, then live in it", type: "gremlin" },
      { label: "Use it as an ambush blind", type: "sniper" },
      { label: "Climb inside to explore", type: "explorer" },
    ],
  },
  {
    q: "Your ideal afternoon?",
    options: [
      { label: "A long sunbeam snooze", type: "loaf" },
      { label: "Chasing a wand toy", type: "gremlin" },
      { label: "Bird-watching, tail twitching", type: "sniper" },
      { label: "Inspecting every room", type: "explorer" },
    ],
  },
  {
    q: "A stranger visits. You…",
    options: [
      { label: "Demand pets from them", type: "loaf" },
      { label: "Sprint past at top speed", type: "gremlin" },
      { label: "Observe from a safe perch", type: "aristocat" },
      { label: "Sniff their bags thoroughly", type: "explorer" },
    ],
  },
  {
    q: "How do you show love?",
    options: [
      { label: "Endless purring cuddles", type: "loaf" },
      { label: "Bringing you a 'gift'", type: "sniper" },
      { label: "Gracing you with my presence", type: "aristocat" },
      { label: "Following you everywhere", type: "explorer" },
    ],
  },
];
