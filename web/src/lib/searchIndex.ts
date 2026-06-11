// Search index builder — server-safe, no browser APIs.
// Imports content libs and a hand-written route manifest; returns a flat array
// of SearchEntry objects that the /search-index.json route serialises.
//
// Convention: when you add a new content lib, add a mapping block here.

import { BREEDS } from "@/lib/breeds";
import { FOODS } from "@/lib/foods";
import { PLANTS } from "@/lib/plants";
import { BRANDS } from "@/lib/brands";
import { CAT_PRODUCTS } from "@/lib/products";
import { LEGENDS } from "@/lib/legends";
import { FAMOUS_CATS } from "@/lib/famousCats";
import { BIG_CATS } from "@/lib/bigCats";
import { IDIOMS } from "@/lib/idioms";
import { CAT_LINKS } from "@/lib/catLinks";

export type SearchEntry = {
  title: string;
  href: string;
  section: string;
  keywords: string[];
};

// ── Route manifest ─────────────────────────────────────────────────────────

const ROUTES: SearchEntry[] = [
  { title: "Photos", href: "/", section: "Feed", keywords: ["wall", "photo", "image", "cats", "feed"] },
  { title: "Videos", href: "/videos", section: "Feed", keywords: ["video", "youtube", "tiktok", "embed"] },
  { title: "News", href: "/news", section: "Feed", keywords: ["news", "worldwide", "headlines"] },
  { title: "Japan", href: "/japan", section: "Feed", keywords: ["japan", "japanese", "neko"] },
  { title: "Catdle", href: "/catdle", section: "Play", keywords: ["wordle", "game", "word", "guess", "daily"] },
  { title: "Quiz", href: "/quiz", section: "Play", keywords: ["quiz", "trivia", "question", "test"] },
  { title: "Random", href: "/random", section: "Play", keywords: ["random", "surprise"] },
  { title: "Litter Box", href: "/litterbox", section: "Play", keywords: ["easter egg", "hidden", "secrets", "achievement"] },
  { title: "Breeds", href: "/breeds", section: "Guides", keywords: ["breed", "picker", "find", "ragdoll", "siamese"] },
  { title: "Tools", href: "/tools", section: "Guides", keywords: ["calculator", "tool", "utility"] },
  { title: "Culture", href: "/culture", section: "Guides", keywords: ["culture", "history", "famous", "art"] },
  { title: "Can Cats Eat?", href: "/can-cats-eat", section: "Guides", keywords: ["food", "safe", "toxic", "eat"] },
  { title: "Plants", href: "/plants", section: "Guides", keywords: ["plant", "toxic", "safe", "houseplant"] },
  { title: "Body Language", href: "/body-language", section: "Guides", keywords: ["body", "behaviour", "tail", "ears", "purr"] },
  { title: "Cat Years", href: "/cat-years", section: "Guides", keywords: ["age", "years", "human", "calculator"] },
  { title: "Sounds", href: "/sounds", section: "Guides", keywords: ["sound", "purr", "meow", "audio"] },
  { title: "Legends", href: "/legends", section: "Guides", keywords: ["legend", "myth", "icon", "pop culture"] },
  { title: "Names", href: "/names", section: "Guides", keywords: ["name", "generator", "kitten", "ideas"] },
  { title: "Coats", href: "/coats", section: "Guides", keywords: ["coat", "fur", "colour", "pattern", "tabby"] },
  { title: "Zodiac", href: "/zodiac", section: "Guides", keywords: ["zodiac", "sign", "horoscope", "personality"] },
  { title: "Links", href: "/links", section: "Guides", keywords: ["directory", "resource", "vetted", "link"] },
  { title: "Gear", href: "/gear", section: "Shop", keywords: ["shop", "product", "buy", "gear", "toy", "litter"] },
  { title: "Brands", href: "/brands", section: "Shop", keywords: ["brand", "affiliate", "sponsor"] },
  { title: "Food Cost Calculator", href: "/tools/food-cost", section: "Tools", keywords: ["food", "cost", "budget", "calculator"] },
  { title: "Kitten Growth Tracker", href: "/tools/kitten-growth", section: "Tools", keywords: ["kitten", "growth", "weight", "age"] },
  { title: "Pregnancy Calculator", href: "/tools/pregnancy", section: "Tools", keywords: ["pregnancy", "gestation", "due date"] },
  { title: "Vaccination Schedule", href: "/tools/vaccinations", section: "Tools", keywords: ["vaccine", "shot", "schedule", "health"] },
  { title: "First Aid", href: "/tools/first-aid", section: "Tools", keywords: ["first aid", "emergency", "vet", "injury"] },
  { title: "Adoption Guide", href: "/tools/adoption", section: "Tools", keywords: ["adopt", "rescue", "shelter", "kitten"] },
  { title: "Cat Cafe Finder", href: "/tools/cat-cafe-finder", section: "Tools", keywords: ["cafe", "visit", "map", "location"] },
  { title: "Idioms", href: "/culture/idioms", section: "Culture", keywords: ["idiom", "saying", "phrase", "language"] },
  { title: "Meanings of Cat", href: "/culture/meanings", section: "Culture", keywords: ["meaning", "symbol", "represent"] },
  { title: "Famous Cats", href: "/culture/famous", section: "Culture", keywords: ["famous", "celebrity", "historic", "icon"] },
  { title: "Cat Science", href: "/culture/science", section: "Culture", keywords: ["science", "research", "biology", "fact"] },
  { title: "Cat Art", href: "/culture/art", section: "Culture", keywords: ["art", "painting", "history", "gallery"] },
  { title: "Cat Music", href: "/culture/music", section: "Culture", keywords: ["music", "song", "band", "band"] },
  { title: "Cats on Screen", href: "/culture/screen", section: "Culture", keywords: ["film", "movie", "tv", "screen"] },
  { title: "Big Cats", href: "/culture/big-cats", section: "Culture", keywords: ["lion", "tiger", "leopard", "wild", "big cat"] },
  { title: "Cat Calendar", href: "/culture/calendar", section: "Culture", keywords: ["calendar", "date", "event", "holiday"] },
  { title: "Disclosure", href: "/disclosure", section: "About", keywords: ["affiliate", "disclosure", "legal", "about"] },
];

// ── Content entries ─────────────────────────────────────────────────────────

function breedsEntries(): SearchEntry[] {
  return BREEDS.map((b) => ({
    title: `${b.emoji} ${b.name}`,
    href: `/breeds#${b.name.toLowerCase().replace(/\s+/g, "-")}`,
    section: "Breeds",
    keywords: [b.name, b.origin, b.activity, b.affection, b.grooming, b.blurb].filter(Boolean) as string[],
  }));
}

function foodsEntries(): SearchEntry[] {
  return FOODS.map((f) => ({
    title: `${f.emoji} ${f.name}`,
    href: `/can-cats-eat#${f.slug}`,
    section: "Can Cats Eat?",
    keywords: [f.name, f.safety, f.note],
  }));
}

function plantsEntries(): SearchEntry[] {
  return PLANTS.map((p) => ({
    title: `${p.emoji} ${p.name}`,
    href: `/plants#${p.slug}`,
    section: "Plants",
    keywords: [p.name, p.safety, p.category],
  }));
}

function brandsEntries(): SearchEntry[] {
  return BRANDS.map((b) => ({
    title: b.name,
    href: `/brands#${b.slug}`,
    section: "Brands",
    keywords: [b.name, b.category, b.tagline, b.region ?? ""].filter(Boolean) as string[],
  }));
}

function productsEntries(): SearchEntry[] {
  return CAT_PRODUCTS.map((p) => ({
    title: p.title,
    href: `/gear#${p.id}`,
    section: "Gear",
    keywords: [p.title, p.category, p.blurb ?? ""].filter(Boolean) as string[],
  }));
}

function legendsEntries(): SearchEntry[] {
  return LEGENDS.flatMap((cat) =>
    cat.items.map((item) => ({
      title: `${item.emoji} ${item.name}`,
      href: `/legends#${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      section: "Legends",
      keywords: [item.name, item.tag, item.blurb],
    }))
  );
}

function famousCatsEntries(): SearchEntry[] {
  return FAMOUS_CATS.map((c) => ({
    title: c.name,
    href: `/culture/famous#${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    section: "Famous Cats",
    keywords: [c.name, c.role, c.era, c.story],
  }));
}

function bigCatsEntries(): SearchEntry[] {
  return BIG_CATS.map((c) => ({
    title: c.name,
    href: `/culture/big-cats#${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    section: "Big Cats",
    keywords: [c.name, c.scientific, c.range, c.status],
  }));
}

function idiomsEntries(): SearchEntry[] {
  return IDIOMS.map((i) => ({
    title: i.phrase,
    href: `/culture/idioms#${i.phrase.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    section: "Idioms",
    keywords: [i.phrase, i.origin, i.language ?? ""].filter(Boolean) as string[],
  }));
}

function catLinksEntries(): SearchEntry[] {
  return CAT_LINKS.flatMap((section) =>
    section.links.map((link) => ({
      title: link.name,
      href: `/links#${link.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      section: "Links",
      keywords: [link.name, section.title, ...(link.tags ?? []), link.blurb],
    }))
  );
}

// ── Public API ──────────────────────────────────────────────────────────────

export function buildSearchIndex(): SearchEntry[] {
  return [
    ...ROUTES,
    ...breedsEntries(),
    ...foodsEntries(),
    ...plantsEntries(),
    ...brandsEntries(),
    ...productsEntries(),
    ...legendsEntries(),
    ...famousCatsEntries(),
    ...bigCatsEntries(),
    ...idiomsEntries(),
    ...catLinksEntries(),
  ];
}
