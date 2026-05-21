// Cat food safety mini-reference for the "Can cats eat this?" checker.
// Notes are ORIGINAL wording, paraphrased from general feline-nutrition knowledge.
// This is general info, NOT veterinary advice.

export type Safety = "safe" | "caution" | "toxic";

export type Food = {
  name: string;
  slug: string;
  safety: Safety;
  note: string;
  emoji: string;
};

export const SAFETY_META: Record<Safety, { label: string; badge: string; rank: number }> = {
  toxic: { label: "Toxic", badge: "bg-red-500/15 text-red-700 dark:text-red-300", rank: 0 },
  caution: { label: "Caution", badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300", rank: 1 },
  safe: { label: "Safe", badge: "bg-green-500/15 text-green-700 dark:text-green-300", rank: 2 },
};

const slugify = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const raw: Omit<Food, "slug">[] = [
  { name: "Chocolate", safety: "toxic", emoji: "🍫", note: "Contains theobromine and caffeine, both poisonous to cats — keep it well out of reach." },
  { name: "Onion", safety: "toxic", emoji: "🧅", note: "Damages red blood cells and causes anaemia, even in small or cooked amounts." },
  { name: "Garlic", safety: "toxic", emoji: "🧄", note: "Even more potent than onion — never season cat food with it." },
  { name: "Grapes", safety: "toxic", emoji: "🍇", note: "Linked to sudden kidney failure; the safe dose is essentially zero." },
  { name: "Raisins", safety: "toxic", emoji: "🍇", note: "Same kidney risk as grapes, concentrated — watch for them in baked goods." },
  { name: "Coffee", safety: "toxic", emoji: "☕", note: "Caffeine overstimulates a cat's heart and nervous system." },
  { name: "Alcohol", safety: "toxic", emoji: "🍺", note: "Tiny amounts can cause serious poisoning — never let a cat near it." },
  { name: "Xylitol", safety: "toxic", emoji: "🚫", note: "This sugar-free sweetener (in gum and some peanut butters) is dangerous to pets." },
  { name: "Raw dough", safety: "toxic", emoji: "🥯", note: "Rises in the warm stomach and ferments into alcohol — a double hazard." },
  { name: "Macadamia nuts", safety: "toxic", emoji: "🌰", note: "Best avoided entirely; nuts are also a choking and fat-overload risk." },
  { name: "Cooked chicken", safety: "safe", emoji: "🍗", note: "Plain, boneless and unseasoned, it's a great lean protein treat." },
  { name: "Cooked turkey", safety: "safe", emoji: "🦃", note: "Fine in small plain pieces — skip the skin, bones and seasoning." },
  { name: "Cooked salmon", safety: "safe", emoji: "🐟", note: "An occasional cooked, boneless treat rich in omega-3s." },
  { name: "Tuna", safety: "caution", emoji: "🐟", note: "Tasty but not a balanced diet; too much can cause mercury and nutrient issues." },
  { name: "Plain rice", safety: "safe", emoji: "🍚", note: "A little cooked plain rice is harmless and can settle an upset tummy." },
  { name: "Cooked egg", safety: "safe", emoji: "🥚", note: "Fully cooked egg is a fine protein snack; never serve it raw." },
  { name: "Carrot", safety: "safe", emoji: "🥕", note: "Cooked and soft, it's a safe crunchy veggie in tiny amounts." },
  { name: "Pumpkin", safety: "safe", emoji: "🎃", note: "Plain cooked pumpkin adds fibre and can help with digestion." },
  { name: "Banana", safety: "caution", emoji: "🍌", note: "Non-toxic but very sugary — a rare lick-sized treat at most." },
  { name: "Apple", safety: "caution", emoji: "🍎", note: "Flesh is okay in tiny bits; always remove the seeds and core." },
  { name: "Blueberry", safety: "safe", emoji: "🫐", note: "A couple of berries make a fine antioxidant-rich nibble." },
  { name: "Cucumber", safety: "safe", emoji: "🥒", note: "Mostly water and harmless — some cats enjoy a thin cool slice." },
  { name: "Cheese", safety: "caution", emoji: "🧀", note: "Most cats are lactose-intolerant; a crumb is okay, more invites tummy upset." },
  { name: "Milk", safety: "caution", emoji: "🥛", note: "Despite the cliché, cow's milk often causes diarrhoea — water is better." },
  { name: "Yogurt", safety: "caution", emoji: "🥛", note: "A tiny bit of plain unsweetened yogurt is usually tolerated; never flavoured." },
  { name: "Bread", safety: "caution", emoji: "🍞", note: "Plain baked bread is harmless but empty calories — keep it to crumbs." },
  { name: "Peanut butter", safety: "caution", emoji: "🥜", note: "High in fat and may hide xylitol; check the label and offer rarely." },
  { name: "Raw fish", safety: "caution", emoji: "🐠", note: "Risks parasites and an enzyme that destroys vitamin B1 — cook it first." },
  { name: "Raw meat", safety: "caution", emoji: "🥩", note: "Carries bacteria like salmonella; cook thoroughly unless on a vet-guided diet." },
  { name: "Dog food", safety: "caution", emoji: "🐶", note: "Not harmful occasionally, but it lacks the taurine cats need long-term." },
  { name: "Catnip", safety: "safe", emoji: "🌿", note: "Safe and famously fun — most cats just get blissfully silly." },
  { name: "Spinach", safety: "caution", emoji: "🥬", note: "Fine for most, but avoid it in cats prone to urinary or kidney stones." },
];

export const FOODS: Food[] = raw.map((f) => ({ ...f, slug: slugify(f.name) }));
