// A small breed mini-wiki for the picker. Traits paraphrased from general
// breed knowledge (cats.md, Page 3). Levels drive the matching.

export type Level = "low" | "medium" | "high";

export type Breed = {
  name: string;
  emoji: string;
  origin: string;
  blurb: string;
  activity: Level;
  affection: Level;
  grooming: Level; // grooming effort the coat needs
};

export const LEVEL_NUM: Record<Level, number> = { low: 1, medium: 2, high: 3 };

export const BREEDS: Breed[] = [
  { name: "Ragdoll", emoji: "🧸", origin: "USA", blurb: "Big, docile lap-cats that go limp when held. Gentle and people-focused.", activity: "low", affection: "high", grooming: "medium" },
  { name: "Maine Coon", emoji: "🦁", origin: "USA", blurb: "Friendly 'gentle giants' with luxurious coats and dog-like loyalty.", activity: "medium", affection: "high", grooming: "high" },
  { name: "Siamese", emoji: "🗣️", origin: "Thailand", blurb: "Talkative, smart and intensely bonded — they'll narrate your whole day.", activity: "high", affection: "high", grooming: "low" },
  { name: "Persian", emoji: "👑", origin: "Iran", blurb: "Calm, quiet companions with long coats that need daily brushing.", activity: "low", affection: "medium", grooming: "high" },
  { name: "Bengal", emoji: "🐆", origin: "USA", blurb: "Athletic, wild-looking and endlessly busy — give them height and play.", activity: "high", affection: "medium", grooming: "low" },
  { name: "British Shorthair", emoji: "🫖", origin: "UK", blurb: "Easygoing, plush teddy-bears that are happy to potter independently.", activity: "low", affection: "medium", grooming: "low" },
  { name: "Sphynx", emoji: "🌵", origin: "Canada", blurb: "Hairless, warm and velcro-affectionate; needs regular skin cleaning.", activity: "medium", affection: "high", grooming: "medium" },
  { name: "Abyssinian", emoji: "🏃", origin: "Coastal Indian Ocean", blurb: "Curious, agile explorers that are always investigating something.", activity: "high", affection: "medium", grooming: "low" },
  { name: "Scottish Fold", emoji: "🪺", origin: "Scotland", blurb: "Sweet, mellow cats known for folded ears and an owl-like look.", activity: "medium", affection: "high", grooming: "medium" },
  { name: "Domestic Shorthair", emoji: "🐈", origin: "Everywhere", blurb: "The classic mixed-breed moggy — adopt one and get a delightful surprise.", activity: "medium", affection: "medium", grooming: "low" },
];
