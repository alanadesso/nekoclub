// A small breed mini-wiki for the picker. Traits paraphrased from general
// breed knowledge (cats.md, Page 3). Levels drive the matching.
//
// `image` is a freely-licensed (PD/CC) Wikimedia Commons photo of the breed,
// verified via the Commons API; `imageCredit` is its licence. Fail-soft: a breed
// without an image just shows its emoji.

export type Level = "low" | "medium" | "high";

export type Breed = {
  name: string;
  emoji: string;
  origin: string;
  blurb: string;
  activity: Level;
  affection: Level;
  grooming: Level; // grooming effort the coat needs
  image?: string;
  imageCredit?: string; // licence, e.g. "CC BY-SA 4.0"
};

export const LEVEL_NUM: Record<Level, number> = { low: 1, medium: 2, high: 3 };

export const BREEDS: Breed[] = [
  { name: "Ragdoll", emoji: "🧸", origin: "USA", blurb: "Big, docile lap-cats that go limp when held. Gentle and people-focused.", activity: "low", affection: "high", grooming: "medium", image: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Ragdoll_Kater%2C_drei_Jahre_alt%2C_RAG_n_21_seal-tabby-colourpoint%2C_Januar_2015.JPG", imageCredit: "CC BY-SA 3.0" },
  { name: "Maine Coon", emoji: "🦁", origin: "USA", blurb: "Friendly 'gentle giants' with luxurious coats and dog-like loyalty.", activity: "medium", affection: "high", grooming: "high", image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Maine_Coon_kittens_NO_Sigdalskauen.jpg", imageCredit: "CC BY-SA 4.0" },
  { name: "Siamese", emoji: "🗣️", origin: "Thailand", blurb: "Talkative, smart and intensely bonded — they'll narrate your whole day.", activity: "high", affection: "high", grooming: "low", image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Siamese_cat%2C_female.jpg", imageCredit: "CC BY-SA 4.0" },
  { name: "Persian", emoji: "👑", origin: "Iran", blurb: "Calm, quiet companions with long coats that need daily brushing.", activity: "low", affection: "medium", grooming: "high", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/White_Persian_cat_on_a_wall.jpg", imageCredit: "CC BY 4.0" },
  { name: "Bengal", emoji: "🐆", origin: "USA", blurb: "Athletic, wild-looking and endlessly busy — give them height and play.", activity: "high", affection: "medium", grooming: "low", image: "https://upload.wikimedia.org/wikipedia/commons/4/40/BEN_Bengalian_kitten_%284492540155%29.jpg", imageCredit: "CC BY-SA 2.0" },
  { name: "British Shorthair", emoji: "🫖", origin: "UK", blurb: "Easygoing, plush teddy-bears that are happy to potter independently.", activity: "low", affection: "medium", grooming: "low", image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Gray_British_Shorthair_with_closed_eyes_in_Dubai.jpg", imageCredit: "CC BY-SA 4.0" },
  { name: "Sphynx", emoji: "🌵", origin: "Canada", blurb: "Hairless, warm and velcro-affectionate; needs regular skin cleaning.", activity: "medium", affection: "high", grooming: "medium", image: "https://upload.wikimedia.org/wikipedia/commons/2/29/Cat_Sphynx._Kittens._img_11.jpg", imageCredit: "CC BY-SA 4.0" },
  { name: "Abyssinian", emoji: "🏃", origin: "Coastal Indian Ocean", blurb: "Curious, agile explorers that are always investigating something.", activity: "high", affection: "medium", grooming: "low", image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Abyssinian_cat.png", imageCredit: "Public domain" },
  { name: "Scottish Fold", emoji: "🪺", origin: "Scotland", blurb: "Sweet, mellow cats known for folded ears and an owl-like look.", activity: "medium", affection: "high", grooming: "medium", image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Purple-scottish-fold.png", imageCredit: "CC BY-SA 3.0" },
  { name: "Domestic Shorthair", emoji: "🐈", origin: "Everywhere", blurb: "The classic mixed-breed moggy — adopt one and get a delightful surprise.", activity: "medium", affection: "medium", grooming: "low", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cat_November_2010-1a.jpg", imageCredit: "CC BY-SA 3.0" },
];
