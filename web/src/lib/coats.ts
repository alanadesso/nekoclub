// Cat coat-and-pattern guide. Pattern descriptions and genetics mini-explainers
// are ORIGINAL wording, paraphrased from general feline-coat-genetics knowledge.

export type CoatPattern = {
  slug: string;
  name: string;
  emoji: string;
  blurb: string;
  signs: string[];
  trivia: string;
  example_breeds?: string[];
};

export const COAT_PATTERNS: CoatPattern[] = [
  {
    slug: "tabby",
    name: "Tabby",
    emoji: "🐅",
    blurb: "The wild-type cat coat: every domestic cat carries the tabby pattern under the hood, even if a solid coat hides it. You'll see it as stripes, swirls, dots, or simply ticked hairs.",
    signs: [
      "An 'M' shape on the forehead",
      "Stripes, swirls, spots, or finely ticked hairs",
      "Dark eyeliner around the eyes",
      "Stripey or barred legs and tail",
    ],
    trivia: "Tabby is the ancestral pattern — solid coats are tabbies whose markings are masked by an extra gene.",
    example_breeds: ["Maine Coon", "American Shorthair", "Bengal", "Abyssinian"],
  },
  {
    slug: "calico",
    name: "Calico",
    emoji: "🎨",
    blurb: "Three distinct colour patches — usually black, orange and white — laid down in big bold blocks. Calicos are almost always female because of how their colours are inherited.",
    signs: [
      "Clear orange, black and white patches",
      "Large blocks rather than mingled fur",
      "Often a white chest, belly and paws",
      "Usually female",
    ],
    trivia: "Calicos are nearly all female because the orange gene rides on the X chromosome — a male calico needs a rare XXY karyotype.",
    example_breeds: ["Japanese Bobtail", "Manx", "American Shorthair"],
  },
  {
    slug: "tortoiseshell",
    name: "Tortoiseshell",
    emoji: "🐢",
    blurb: "A mottled, marbled blend of black and orange (or their dilute versions) with little or no white. The colours swirl together like brushstrokes rather than sitting in big blocks.",
    signs: [
      "Black and orange swirled together",
      "Little or no white",
      "Often a split-coloured face",
      "Almost always female",
    ],
    trivia: "Like calicos, 'torties' are nearly always female — and folklore credits them with extra-spicy personalities, dubbed 'tortitude'.",
    example_breeds: ["Domestic Shorthair", "British Shorthair", "Persian"],
  },
  {
    slug: "tuxedo",
    name: "Tuxedo",
    emoji: "🤵",
    blurb: "A formalwear bicolour: solid black with crisp white on the chest, belly and paws — and ideally a little white chin spot. Tuxedos look permanently dressed for a wedding.",
    signs: [
      "Black body with a white chest and belly",
      "White paws ('mittens' or 'boots')",
      "Often a white chin or moustache",
      "Sometimes a white facial blaze",
    ],
    trivia: "Tuxedo isn't a separate gene — it's a specific low-grade white-spotting pattern layered on top of a solid black coat.",
    example_breeds: ["Domestic Shorthair", "Turkish Van", "Maine Coon"],
  },
  {
    slug: "colorpoint",
    name: "Colorpoint",
    emoji: "🎯",
    blurb: "A pale body with darker 'points' on the cooler parts: face, ears, paws and tail. The contrast comes from a heat-sensitive form of pigment that only develops where the skin runs cool.",
    signs: [
      "Pale cream or fawn body",
      "Darker mask, ears, legs and tail",
      "Striking blue eyes",
      "Kittens are born almost white",
    ],
    trivia: "The colourpoint gene is a temperature-sensitive enzyme — the warmer the skin, the lighter the fur, which is why points sit on the body's coolest extremities.",
    example_breeds: ["Siamese", "Birman", "Ragdoll", "Himalayan"],
  },
  {
    slug: "bicolor",
    name: "Bicolor",
    emoji: "🖤",
    blurb: "Any cat with two colours where one is white — anything from a single dipped paw to nearly all-white with a few coloured patches. Bicolour is really a spectrum of white spotting.",
    signs: [
      "One coloured + white",
      "White paws, chest or belly",
      "Colour may sit on the head, back or tail",
      "Patterns range from minimal to extensive",
    ],
    trivia: "Bicolour cats are graded on a 1–10 scale of white spotting, from a tiny chest locket up to nearly pure white.",
    example_breeds: ["Turkish Van", "Maine Coon", "Norwegian Forest Cat"],
  },
  {
    slug: "solid",
    name: "Solid",
    emoji: "⬛",
    blurb: "A single uniform colour from nose to tail — black, blue (grey), white, cream, chocolate, lilac, or red. Solid coats hide the underlying tabby pattern under a 'masking' gene.",
    signs: [
      "One even coat colour",
      "No white spotting",
      "No visible stripes or patches",
      "Sometimes faint 'ghost' tabby marks on a kitten",
    ],
    trivia: "Solid coats happen because the dominant non-agouti gene blanks out the tabby banding on each hair, leaving an even base colour.",
    example_breeds: ["Bombay", "Russian Blue", "British Shorthair", "Korat"],
  },
  {
    slug: "smoke-shaded",
    name: "Smoke & Shaded",
    emoji: "💨",
    blurb: "A coat that looks solid until the cat moves — then a pale undercoat flashes through. Smokes have a white root with a long coloured tip; shadeds and tipped cats simply have less colour overall.",
    signs: [
      "White or silver roots, darker tips",
      "Cat looks 'silver' when ruffled",
      "Often longhaired",
      "Striking copper or green eyes",
    ],
    trivia: "Smokes, shadeds and chinchillas are all on the same scale of how far down each hair shaft the colour reaches.",
    example_breeds: ["Persian", "Maine Coon", "British Longhair"],
  },
  {
    slug: "pointed-mink-sepia",
    name: "Pointed / Mink / Sepia",
    emoji: "🪄",
    blurb: "Three flavours of partial-albinism colour. Pointed is high contrast with blue eyes, sepia is low contrast with copper eyes, and mink sits between them with aqua eyes.",
    signs: [
      "Visible darker points on a paler body",
      "Eye colour shifts with the pattern (blue / aqua / copper)",
      "Cooler areas always darkest",
      "Pattern develops as kittens grow",
    ],
    trivia: "All three patterns come from variants of the same TYR gene — Siamese, Burmese and Tonkinese essentially share one family of pigment mutations.",
    example_breeds: ["Siamese", "Burmese", "Tonkinese"],
  },
  {
    slug: "van",
    name: "Van",
    emoji: "🎩",
    blurb: "An almost-all-white coat with colour confined to the head and tail. Named for the Turkish Van breed, the pattern is the most extreme form of white spotting that still has some colour.",
    signs: [
      "Pure white body",
      "Coloured patches on the head",
      "A coloured tail",
      "Sometimes a tiny body spot",
    ],
    trivia: "The 'van' pattern needs two copies of the white-spotting allele and is most famous in the swimming-loving Turkish Van.",
    example_breeds: ["Turkish Van", "Turkish Angora"],
  },
  {
    slug: "harlequin",
    name: "Harlequin",
    emoji: "🃏",
    blurb: "Mostly white with bold, well-separated patches of colour scattered across the body — plus a coloured tail. It's the level of white spotting between a regular bicolour and a full van.",
    signs: [
      "Roughly three-quarters white",
      "Distinct coloured patches",
      "Always a coloured tail",
      "Patches tend to be on the back and head",
    ],
    trivia: "Harlequin sits at about an 8 on the 1–10 white-spotting scale — more white than a tuxedo, less than a van.",
    example_breeds: ["Turkish Van", "Maine Coon", "Domestic Longhair"],
  },
];

export type Genetic = { key: string; label: string; explainer: string };

export const COAT_GENETICS: Genetic[] = [
  {
    key: "agouti",
    label: "Agouti (banded hair)",
    explainer: "The agouti gene paints each hair with alternating dark and light bands, producing tabby ticking. Switch it off (non-agouti) and the hair grows in solid colour instead.",
  },
  {
    key: "eumelanin-phaeomelanin",
    label: "Eumelanin vs. phaeomelanin",
    explainer: "Cats produce two pigment types: eumelanin (black/brown) and phaeomelanin (red/yellow). Different gene switches decide which one each hair makes.",
  },
  {
    key: "dilute",
    label: "Dilute (d)",
    explainer: "The dilute gene clumps pigment granules unevenly down each hair, softening black to blue, chocolate to lilac, and red to cream.",
  },
  {
    key: "orange-o",
    label: "Orange (O) — sex-linked",
    explainer: "The 'O' gene sits on the X chromosome. Females (XX) can carry one orange and one non-orange X — which is why tortoiseshells and calicos are mosaics, and almost always female.",
  },
  {
    key: "white-spotting-s",
    label: "White spotting (S)",
    explainer: "The white-spotting gene blocks pigment cells from reaching parts of the developing kitten — producing tuxedos at low doses, bicolours mid-scale, and vans at the extreme.",
  },
  {
    key: "dominant-white-w",
    label: "Dominant white (W) / masking",
    explainer: "A separate dominant 'W' gene can mask any underlying colour entirely, leaving a pure-white cat — and is linked to congenital deafness in many blue-eyed whites.",
  },
  {
    key: "tabby-variants",
    label: "Tabby variants",
    explainer: "All tabbies share the agouti base, but a separate Tabby locus picks the pattern: mackerel (thin stripes), classic (broad swirls), spotted (broken stripes), or ticked (no pattern at all).",
  },
  {
    key: "colorpoint-cs",
    label: "Colorpoint (cs)",
    explainer: "The Siamese 'cs' allele makes a temperature-sensitive enzyme: it only produces full colour where the skin is cool. Warmer body parts stay pale, leaving dark points on ears, face, paws and tail.",
  },
  {
    key: "longhair-fgf5",
    label: "Long hair (FGF5)",
    explainer: "Long coats come from recessive mutations in the FGF5 gene, which extend the growth phase of each hair. Different mutations are seen in different long-haired breeds.",
  },
  {
    key: "smoke-inhibitor-i",
    label: "Silver / smoke (Inhibitor)",
    explainer: "The 'Inhibitor' gene blocks pigment near the hair root, leaving a white base under a coloured tip — turning solids into smokes and tabbies into silvers.",
  },
];
