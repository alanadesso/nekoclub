// Catdle answers — 5-letter, cat-flavoured words. No DB; the daily word is
// derived from the date so everyone gets the same puzzle each day.
export const WORDS = [
  "TABBY",
  "KITTY",
  "PAWED",
  "CLAWS",
  "PURRS",
  "MEOWS",
  "WHISK",
  "FERAL",
  "MOUSE",
  "PRIDE",
  "TIGER",
  "FLUFF",
  "CATCH",
  "CREAM",
  "PERCH",
  "GROOM",
  "YARNS",
  "TREAT",
  "CHIRP",
  "TRILL",
  "FURRY",
  "FUZZY",
  "KNEAD",
  "CHASE",
  "PLUSH",
] as const;

const EPOCH = Date.UTC(2025, 0, 1);

/** Whole days since the epoch, in local date terms. */
export function dayNumber(d: Date = new Date()): number {
  const today = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.floor((today - EPOCH) / 86_400_000);
}

export function wordOfTheDay(d: Date = new Date()): string {
  const n = dayNumber(d);
  return WORDS[((n % WORDS.length) + WORDS.length) % WORDS.length];
}
