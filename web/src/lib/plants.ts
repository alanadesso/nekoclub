// Plant & household-item safety checker for cats — sibling to foods.ts.
// Notes are ORIGINAL wording, paraphrased from general feline-toxicology knowledge.
// This is general info, NOT veterinary advice — always consult a vet for any
// suspected exposure.

export type PlantSafety = "safe" | "caution" | "toxic";

export type Plant = {
  name: string;
  slug: string;
  safety: PlantSafety;
  emoji: string;
  note: string;
  category:
    | "houseplant"
    | "flower"
    | "herb"
    | "tree"
    | "household"
    | "holiday"
    | "essential-oil";
};

export const PLANT_SAFETY_META: Record<PlantSafety, { label: string; badge: string; rank: number }> = {
  toxic: { label: "Toxic", badge: "bg-red-500/15 text-red-700 dark:text-red-300", rank: 0 },
  caution: { label: "Caution", badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300", rank: 1 },
  safe: { label: "Safe", badge: "bg-green-500/15 text-green-700 dark:text-green-300", rank: 2 },
};

const slugify = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const raw: Omit<Plant, "slug">[] = [
  { name: "True lily", safety: "toxic", emoji: "🌺", category: "flower", note: "Every part of true lilies (Lilium spp.) — even pollen or vase water — can cause sudden kidney failure. See a vet immediately if exposed." },
  { name: "Easter lily", safety: "toxic", emoji: "🌷", category: "flower", note: "A classic true lily — extremely dangerous to cats; take any contact as an emergency vet visit." },
  { name: "Tiger lily", safety: "toxic", emoji: "🐅", category: "flower", note: "Another deadly Lilium — even a nibbled leaf or licked pollen can shut down a cat's kidneys." },
  { name: "Daylily", safety: "toxic", emoji: "🌼", category: "flower", note: "Hemerocallis flowers are also kidney-toxic to cats, despite the different genus. Treat any ingestion as urgent." },
  { name: "Sago palm", safety: "toxic", emoji: "🌴", category: "houseplant", note: "Stunningly toxic — seeds especially cause severe liver damage and are often fatal. Get to a vet at once." },
  { name: "Tulip", safety: "toxic", emoji: "🌷", category: "flower", note: "The bulb is the worst part, but the whole plant can cause vomiting and heart problems." },
  { name: "Hyacinth", safety: "toxic", emoji: "💐", category: "flower", note: "Bulbs are highly irritating and can trigger severe vomiting, diarrhoea and tremors." },
  { name: "Daffodil", safety: "toxic", emoji: "🌼", category: "flower", note: "The bulb in particular is poisonous — causes drooling, vomiting and heart arrhythmias." },
  { name: "Amaryllis", safety: "toxic", emoji: "🌺", category: "flower", note: "Stems, leaves and bulbs all contain toxins that cause vomiting, drooling and depression." },
  { name: "Azalea", safety: "toxic", emoji: "🌸", category: "flower", note: "Even a few leaves can trigger vomiting, weakness and dangerous heart-rhythm problems." },
  { name: "Rhododendron", safety: "toxic", emoji: "🌸", category: "flower", note: "Same toxic group as azaleas — a serious risk to a curious nibbler. Call a vet on any ingestion." },
  { name: "Oleander", safety: "toxic", emoji: "🌺", category: "flower", note: "Highly poisonous; affects the heart and can be fatal. Treat any exposure as an emergency." },
  { name: "Foxglove", safety: "toxic", emoji: "💜", category: "flower", note: "Contains heart-active compounds that can cause life-threatening arrhythmias." },
  { name: "Yew", safety: "toxic", emoji: "🌲", category: "tree", note: "All parts but the red flesh of the berry are dangerous — affects the heart, can be fatal." },
  { name: "English ivy", safety: "toxic", emoji: "🍃", category: "houseplant", note: "Causes drooling, vomiting and abdominal pain when chewed; keep it out of reach." },
  { name: "Pothos", safety: "toxic", emoji: "🌿", category: "houseplant", note: "Common trailing houseplant; calcium oxalate crystals burn the mouth and cause vomiting." },
  { name: "Philodendron", safety: "toxic", emoji: "🌿", category: "houseplant", note: "Same oxalate crystals as pothos — mouth pain, drooling and swelling on a nibble." },
  { name: "Dieffenbachia", safety: "toxic", emoji: "🌱", category: "houseplant", note: "Aptly nicknamed 'dumb cane' — chewing it can swell the mouth and tongue painfully." },
  { name: "Peace lily", safety: "toxic", emoji: "🌿", category: "houseplant", note: "Not a true lily, but still irritating: oral pain, drooling and vomiting on chewing." },
  { name: "Calla lily", safety: "toxic", emoji: "🌸", category: "flower", note: "Another non-Lilium 'lily' with oxalate crystals — causes intense mouth burning if chewed." },
  { name: "Aloe vera", safety: "toxic", emoji: "🌵", category: "houseplant", note: "The latex layer beneath the skin upsets the stomach and can cause vomiting and lethargy." },
  { name: "Cyclamen", safety: "toxic", emoji: "🌸", category: "flower", note: "Tubers concentrate the toxin — can cause vomiting and, in larger doses, heart issues." },
  { name: "Autumn crocus", safety: "toxic", emoji: "🌷", category: "flower", note: "Contains colchicine — severe vomiting, bone marrow and organ damage. Get to a vet fast." },
  { name: "Chrysanthemum", safety: "toxic", emoji: "🌼", category: "flower", note: "Pyrethrin-containing 'mums' cause drooling, vomiting and incoordination." },
  { name: "Hydrangea", safety: "toxic", emoji: "💠", category: "flower", note: "Contains cyanogenic compounds; chewing leaves or flowers can cause vomiting and weakness." },
  { name: "Mistletoe", safety: "toxic", emoji: "🌿", category: "holiday", note: "Berries are the worst part — GI upset and, in quantity, heart and breathing trouble." },
  { name: "Holly", safety: "toxic", emoji: "🎄", category: "holiday", note: "Spiny leaves and bright berries cause drooling, vomiting and stomach upset." },
  { name: "Poinsettia", safety: "caution", emoji: "🎄", category: "holiday", note: "Usually only a mild mouth and stomach irritant, but worth keeping out of reach over the holidays." },
  { name: "Christmas cactus", safety: "caution", emoji: "🌵", category: "holiday", note: "Generally low-toxicity — chewing can cause mild vomiting or diarrhoea, rarely worse." },
  { name: "Jade plant", safety: "toxic", emoji: "🌱", category: "houseplant", note: "Mechanism isn't fully understood, but it reliably causes vomiting, lethargy and incoordination." },
  { name: "Begonia", safety: "toxic", emoji: "🌸", category: "flower", note: "Tubers are the riskiest part — calcium oxalates that burn the mouth on chewing." },
  { name: "Caladium", safety: "toxic", emoji: "🍃", category: "houseplant", note: "Bright 'angel wing' leaves are loaded with oxalates — drooling and mouth pain follow a bite." },
  { name: "Castor bean", safety: "toxic", emoji: "🫘", category: "houseplant", note: "Seeds contain ricin — one of the most dangerous plant toxins. Avoid in any cat household." },
  { name: "Kalanchoe", safety: "toxic", emoji: "🌸", category: "houseplant", note: "Pretty supermarket succulent that's actually heart-toxic — vomiting, weakness, arrhythmias." },
  { name: "ZZ plant", safety: "toxic", emoji: "🌿", category: "houseplant", note: "Oxalate crystals in every part — chewing causes mouth pain, drooling and vomiting." },
  { name: "Cannabis", safety: "toxic", emoji: "🌿", category: "houseplant", note: "All forms (leaves, edibles, smoke) are toxic — staggering, vomiting and dangerously low temperature." },
  { name: "Tobacco", safety: "toxic", emoji: "🚬", category: "houseplant", note: "Nicotine in any form is dangerous to cats — even a chewed cigarette butt warrants a vet call." },
  { name: "Spider plant", safety: "safe", emoji: "🪴", category: "houseplant", note: "Non-toxic and a common cat target; it can be mildly intoxicating but does no real harm." },
  { name: "Catnip", safety: "safe", emoji: "🌿", category: "herb", note: "The famously fun feline herb — non-toxic and just makes most cats blissfully silly." },
  { name: "Cat grass", safety: "safe", emoji: "🌱", category: "herb", note: "Wheat, oat or barley sprouts grown for cats to nibble safely — a great way to redirect chewing." },
  { name: "Boston fern", safety: "safe", emoji: "🌿", category: "houseplant", note: "A lush, non-toxic fern that's safe in a cat household, though chewing may still upset a stomach." },
  { name: "Areca palm", safety: "safe", emoji: "🌴", category: "houseplant", note: "One of the few palms that's truly cat-safe — pretty, leafy, and not on toxic lists." },
  { name: "Parlor palm", safety: "safe", emoji: "🌴", category: "houseplant", note: "Another genuinely safe indoor palm — soft fronds, low light, no known toxicity." },
  { name: "Phalaenopsis orchid", safety: "safe", emoji: "🌸", category: "flower", note: "Moth orchids are non-toxic — though try to discourage flower-snacking out of general respect." },
  { name: "African violet", safety: "safe", emoji: "💜", category: "houseplant", note: "Cheerful purple-flowered houseplant that's safe for cats to be around." },
  { name: "Hibiscus", safety: "safe", emoji: "🌺", category: "flower", note: "Most hibiscus species are considered non-toxic to cats (rose-of-Sharon is an exception)." },
  { name: "Petunia", safety: "safe", emoji: "🌸", category: "flower", note: "A common safe choice for windowboxes — no known feline toxicity." },
  { name: "Snapdragon", safety: "safe", emoji: "🌷", category: "flower", note: "Non-toxic garden flowers — safe near a curious cat." },
  { name: "Sunflower", safety: "safe", emoji: "🌻", category: "flower", note: "Bright and safe — even the seeds aren't toxic, though hulls are a choking risk." },
  { name: "Marigold (calendula)", safety: "safe", emoji: "🌼", category: "flower", note: "Pot marigold (Calendula) is safe; do note that French/African marigolds can mildly irritate." },
  { name: "Rose", safety: "safe", emoji: "🌹", category: "flower", note: "Roses themselves aren't toxic, but the thorns are a real injury risk — strip them first." },
  { name: "Zinnia", safety: "safe", emoji: "🌼", category: "flower", note: "Cheerful garden flowers that aren't on toxic lists for cats." },
  { name: "Echeveria", safety: "safe", emoji: "🌵", category: "houseplant", note: "These rosette succulents are non-toxic — though excessive nibbling can still cause GI upset." },
  { name: "Haworthia", safety: "safe", emoji: "🌵", category: "houseplant", note: "Small spiky succulents that are safe for cats — a good 'aloe-look-alike' replacement." },
  { name: "Tinsel", safety: "caution", emoji: "✨", category: "holiday", note: "Not toxic, but a serious linear-foreign-body and choking risk if swallowed. See a vet immediately if ingested." },
  { name: "Christmas tree water", safety: "caution", emoji: "🎄", category: "holiday", note: "Stagnant tree water often contains preservatives, sap and bacteria — keep the basin covered." },
  { name: "Lit candle", safety: "caution", emoji: "🕯️", category: "household", note: "Open flames are a tail-and-whisker hazard; some scented waxes also release feline-irritating compounds." },
  { name: "Antifreeze", safety: "toxic", emoji: "🧴", category: "household", note: "Ethylene glycol is deadly even in tiny licks — sweet-tasting and lethal. Treat any contact as an immediate emergency." },
  { name: "Cocoa mulch", safety: "toxic", emoji: "🌰", category: "household", note: "Contains theobromine, like chocolate — toxic to cats. Use cedar or pine mulch instead in cat gardens." },
  { name: "Tea-tree oil", safety: "toxic", emoji: "🧴", category: "essential-oil", note: "Even small amounts on skin or fur can cause tremors, weakness and liver damage. See a vet fast." },
  { name: "Eucalyptus oil", safety: "toxic", emoji: "🧴", category: "essential-oil", note: "Strongly irritating and toxic — drooling, vomiting and central nervous system effects." },
  { name: "Peppermint oil", safety: "toxic", emoji: "🧴", category: "essential-oil", note: "Cats lack the liver pathway to detoxify it — never apply to a cat or diffuse around them." },
  { name: "Citrus oil", safety: "toxic", emoji: "🍋", category: "essential-oil", note: "Concentrated citrus oils (lemon, orange, etc.) are toxic — drooling, weakness and liver stress." },
  { name: "Lavender oil", safety: "caution", emoji: "💜", category: "essential-oil", note: "The plant is generally tolerated, but concentrated oil can cause vomiting and central nervous-system effects." },
  { name: "Cinnamon oil", safety: "toxic", emoji: "🧴", category: "essential-oil", note: "Highly concentrated phenols irritate the mouth and skin and can damage the liver." },
  { name: "Rubber bands", safety: "caution", emoji: "🟠", category: "household", note: "A favourite cat toy that becomes a swallowing hazard fast — pick them up after play." },
  { name: "Hair ties", safety: "caution", emoji: "💇", category: "household", note: "Often swallowed and can lodge in the intestines as a linear foreign body. See a vet if you suspect it." },
  { name: "String / yarn", safety: "toxic", emoji: "🧶", category: "household", note: "A classic linear-foreign-body risk — can saw through the gut. Always supervise play and store after." },
  { name: "Plastic bag", safety: "caution", emoji: "🛍️", category: "household", note: "Suffocation and chewing risks — never leave bags with handles where a cat can poke their head through." },
];

export const PLANTS: Plant[] = raw.map((p) => ({ ...p, slug: slugify(p.name) }));
