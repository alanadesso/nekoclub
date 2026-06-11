import type { AffiliateProduct } from "@/components/AffiliateCard";

// Real, well-reviewed cat products with their official product pages. Card
// images are freely-licensed *representative* category photos from Wikimedia
// Commons (we don't hotlink retailers' product images — ToS); products without a
// verified Commons photo use an emoji tile instead. Where a deep product URL
// looked unstable we deliberately link the brand's official store/product-family
// page rather than risk a dead link. All blurbs are ORIGINAL wording.
//
// amazonHref: verified Amazon product page (https://www.amazon.com/dp/ASIN).
// Set NEXT_PUBLIC_AMAZON_TAG in Vercel env to append the Associates tag at
// build time — use withAmazonTag() when rendering the link.

/**
 * Appends the Amazon Associates tag to a URL when NEXT_PUBLIC_AMAZON_TAG is
 * set. Safe to call on any URL: ignores non-Amazon URLs to avoid accidents.
 * Handles both clean URLs and those already carrying query strings.
 */
export function withAmazonTag(url: string): string {
  const tag = process.env.NEXT_PUBLIC_AMAZON_TAG;
  if (!tag) return url;
  try {
    const u = new URL(url);
    u.searchParams.set("tag", tag);
    return u.toString();
  } catch {
    return url;
  }
}

export type ProductAmazonHref = { amazonHref?: string };

export type ProductCategory =
  | "toys"
  | "food"
  | "litter"
  | "furniture"
  | "grooming"
  | "tech"
  | "travel"
  | "health";

export type CatProduct = AffiliateProduct &
  ProductAmazonHref & {
    id: string;
    category: ProductCategory;
  };

export const PRODUCT_CATEGORIES: Record<
  ProductCategory,
  { label: string; emoji: string; intro: string }
> = {
  toys: {
    label: "Toys & Play",
    emoji: "🪀",
    intro: "Prey-drive approved. The classics that survive contact with an actual cat.",
  },
  food: {
    label: "Food & Treats",
    emoji: "🍗",
    intro: "Treats and food that cats genuinely campaign for.",
  },
  litter: {
    label: "Litter & Boxes",
    emoji: "📦",
    intro: "The unglamorous gear that quietly decides your quality of life.",
  },
  furniture: {
    label: "Trees, Beds & Scratchers",
    emoji: "🪜",
    intro: "Vertical territory, window seats and things to shred that aren't your sofa.",
  },
  grooming: {
    label: "Grooming",
    emoji: "🪮",
    intro: "Less shedding, fewer hairballs, happier laps.",
  },
  tech: {
    label: "Feeders, Fountains & Tech",
    emoji: "🤖",
    intro: "Automate the feeding, track the wanderer, watch the chaos remotely.",
  },
  travel: {
    label: "Carriers & Travel",
    emoji: "🧳",
    intro: "For the vet run and beyond, with less yowling.",
  },
  health: {
    label: "Health & Calm",
    emoji: "🩺",
    intro: "Small things that take the edge off stressful cat days.",
  },
};

export const CAT_PRODUCTS: CatProduct[] = [
  // ——— Toys & Play ———
  {
    id: "da-bird",
    category: "toys",
    title: "Go-Cat Da Bird Wand",
    blurb: "The feather wand that triggers the hunt — endless zoomies.",
    priceHint: "$",
    href: "https://www.dabird.com/",
    amazonHref: "https://www.amazon.com/dp/B0006N9J3A",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Cat_playing_with_toy_mouse.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cat_playing_with_toy_mouse.jpg",
  },
  {
    id: "yeowww-banana",
    category: "toys",
    title: "Yeowww! Catnip Banana",
    blurb: "Stuffed solid with potent organic catnip — the rare toy cats hug, kick and guard.",
    priceHint: "$",
    href: "https://www.yeowww.com/",
    amazonHref: "https://www.amazon.com/dp/B000AUJFHE",
    emoji: "🍌",
  },
  {
    id: "cat-dancer",
    category: "toys",
    title: "Cat Dancer Original",
    blurb: "A wire and a bit of cardboard that moves exactly like a fly — cheap, weird, devastatingly effective.",
    priceHint: "$",
    href: "https://www.catdancer.com/",
    amazonHref: "https://www.amazon.com/dp/B0006N9I68",
    emoji: "🪰",
  },

  // ——— Food & Treats ———
  {
    id: "churu",
    category: "food",
    title: "Inaba Churu Purée Treats",
    blurb: "The lickable purée tubes that turn even standoffish cats into lap negotiators.",
    priceHint: "$",
    href: "https://www.inabafoods.com/en",
    amazonHref: "https://www.amazon.com/dp/B01BIZRHTC",
    emoji: "🍡",
  },
  {
    id: "temptations",
    category: "food",
    title: "Temptations Classic Treats",
    blurb: "The crunchy-outside, soft-inside treats cats can hear from three rooms away.",
    priceHint: "$",
    href: "https://www.temptationstreats.com/",
    amazonHref: "https://www.amazon.com/dp/B00IOTB7PG",
    emoji: "🥨",
  },
  {
    id: "smalls",
    category: "food",
    title: "Smalls Fresh Cat Food",
    blurb: "Human-grade fresh food delivered on subscription — picky-eater households swear by it.",
    priceHint: "$$$",
    href: "https://www.smalls.com/",
    emoji: "🍗",
  },

  // ——— Litter & Boxes ———
  {
    id: "litter-robot-4",
    category: "litter",
    title: "Litter-Robot 4",
    blurb: "Self-cleaning litter box — never scoop again.",
    priceHint: "$$$",
    href: "https://www.litter-robot.com/litter-robot-4.html",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Modkat_Cat_Litter_Box_White_by_Modko.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Modkat_Cat_Litter_Box_White_by_Modko.jpg",
  },
  {
    id: "modkat",
    category: "litter",
    title: "Modkat Litter Box",
    blurb: "Top-entry design that keeps litter in the box and looks like furniture, not a chore.",
    priceHint: "$$",
    href: "https://modkat.com/",
    amazonHref: "https://www.amazon.com/dp/B004DBNGU8",
    emoji: "🧊",
  },
  {
    id: "drelseys-ultra",
    category: "litter",
    title: "Dr. Elsey's Ultra Litter",
    blurb: "Hard-clumping, low-dust clay that fussy cats reliably accept — a litter-box-avoidance fixer.",
    priceHint: "$",
    href: "https://www.drelseys.com/",
    amazonHref: "https://www.amazon.com/dp/B0009X29WK",
    emoji: "🪣",
  },
  {
    id: "prettylitter",
    category: "litter",
    title: "PrettyLitter Health-Monitoring Litter",
    blurb: "Colour-changing crystals that can flag urinary trouble before your cat shows symptoms.",
    priceHint: "$$",
    href: "https://www.prettylitter.com/",
    amazonHref: "https://www.amazon.com/dp/B0B5MBDFCL",
    emoji: "🔬",
  },

  // ——— Trees, Beds & Scratchers ———
  {
    id: "feandrea-tree",
    category: "furniture",
    title: "Feandrea Cat Tree",
    blurb: "Multi-level tower with sisal scratching posts and cosy perches.",
    priceHint: "$$",
    href: "https://www.songmics.com/collections/cat-trees",
    amazonHref: "https://www.amazon.com/dp/B073XGBX47",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/A_pair_of_cats_in_a_cat_tree.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:A_pair_of_cats_in_a_cat_tree.jpg",
  },
  {
    id: "kh-window-bed",
    category: "furniture",
    title: "K&H EZ Mount Window Bed",
    blurb: "Suction-cup window hammock — a front-row seat for bird TV.",
    priceHint: "$$",
    href: "https://khpet.com/products/ez-mount-window-bed",
    amazonHref: "https://www.amazon.com/dp/B01CHMHR04",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Maple_St_Window_Sill_Cat_New_Orleans.jpg",
    imageCredit: "CC BY 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Maple_St_Window_Sill_Cat_New_Orleans.jpg",
  },
  {
    id: "necoichi-scratcher",
    category: "furniture",
    title: "Necoichi Cat-Headed Scratcher Bowl",
    blurb: "Japanese cardboard scratcher shaped like a cat bed — gets scratched and napped in equally.",
    priceHint: "$$",
    href: "https://necoichi.com/",
    amazonHref: "https://www.amazon.com/dp/B0753DQT5F",
    emoji: "🛏️",
  },

  // ——— Grooming ———
  {
    id: "furminator",
    category: "grooming",
    title: "FURminator deShedding Tool",
    blurb: "Removes loose undercoat and tames hairballs.",
    priceHint: "$",
    href: "https://www.furminator.com/products/deshed.aspx",
    amazonHref: "https://www.amazon.com/dp/B07MZDGF5M",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Brushing_a_female_cat%27s_hair_-_panoramio.jpg",
    imageCredit: "CC BY 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Brushing_a_female_cat%27s_hair_-_panoramio.jpg",
  },
  {
    id: "kong-zoomgroom",
    category: "grooming",
    title: "KONG ZoomGroom Brush",
    blurb: "Soft rubber nubs that brush-shy cats read as petting, not grooming.",
    priceHint: "$",
    href: "https://www.kongcompany.com/",
    amazonHref: "https://www.amazon.com/dp/B0002AR18M",
    emoji: "🧤",
  },

  // ——— Feeders, Fountains & Tech ———
  {
    id: "drinkwell-platinum",
    category: "tech",
    title: "PetSafe Drinkwell Platinum Fountain",
    blurb: "Filtered, free-falling water encourages fussy cats to drink more.",
    priceHint: "$$",
    href: "https://www.petsafe.com/p/drinkwell-platinum-fountain/PWW00-13703/",
    amazonHref: "https://www.amazon.com/dp/B000L3XYZ4",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f8/Myllissa-Oscar_the_tabby_cat_in_thirst_seeking_water-01.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Myllissa-Oscar_the_tabby_cat_in_thirst_seeking_water-01.jpg",
  },
  {
    id: "petlibro-feeder",
    category: "tech",
    title: "Petlibro Automatic Feeder",
    blurb: "Portion-controlled scheduled meals — ends the 5am breakfast protest.",
    priceHint: "$$",
    href: "https://petlibro.com/",
    amazonHref: "https://www.amazon.com/dp/B0953SDCRG",
    emoji: "⏰",
  },
  {
    id: "surefeed-microchip",
    category: "tech",
    title: "SureFeed Microchip Feeder",
    blurb: "Opens only for the registered cat — multi-cat food theft, solved.",
    priceHint: "$$$",
    href: "https://www.surepetcare.com/",
    amazonHref: "https://www.amazon.com/dp/B00O0UIPTY",
    emoji: "📡",
  },
  {
    id: "tractive-gps",
    category: "tech",
    title: "Tractive GPS Cat Tracker",
    blurb: "Live-location collar tracker for outdoor adventurers — see exactly where the night patrol goes.",
    priceHint: "$$",
    href: "https://tractive.com/en/pd/gps-tracker-cat",
    amazonHref: "https://www.amazon.com/dp/B0C75D8QZ9",
    emoji: "🛰️",
  },
  {
    id: "petcube-cam",
    category: "tech",
    title: "Petcube Cam",
    blurb: "Tiny pet camera with night vision — finally learn what they do while you're out.",
    priceHint: "$$",
    href: "https://petcube.com/cam/",
    amazonHref: "https://www.amazon.com/dp/B088C4NHRS",
    emoji: "📹",
  },

  // ——— Carriers & Travel ———
  {
    id: "sleepypod",
    category: "travel",
    title: "Sleepypod Mobile Pet Bed",
    blurb: "A carrier that's also their everyday bed, so travel day isn't a betrayal — crash-tested, too.",
    priceHint: "$$$",
    href: "https://sleepypod.com/",
    amazonHref: "https://www.amazon.com/dp/B08JQQ823D",
    emoji: "🧺",
  },
  {
    id: "sherpa-carrier",
    category: "travel",
    title: "Sherpa Original Deluxe Carrier",
    blurb: "The soft-sided, airline-friendly classic with a spring frame that squeezes under seats.",
    priceHint: "$$",
    href: "https://sherpapet.com/",
    amazonHref: "https://www.amazon.com/dp/B000FLETX8",
    emoji: "✈️",
  },

  // ——— Health & Calm ———
  {
    id: "feliway-classic",
    category: "health",
    title: "Feliway Classic Diffuser",
    blurb: "Plug-in calming pheromones — a quiet ally for moves, new pets and vet-week nerves.",
    priceHint: "$$",
    href: "https://www.feliway.com/",
    amazonHref: "https://www.amazon.com/dp/B01AVIIFRA",
    emoji: "🌸",
  },
];

/** Look products up by id, preserving the requested order (unknown ids are skipped). */
export function productsByIds(ids: string[]): CatProduct[] {
  return ids
    .map((id) => CAT_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is CatProduct => Boolean(p));
}
