// Cat legends & culture. Original/paraphrased blurbs (from cats.md + general
// knowledge). Text only — no copyrighted images. Emoji for flavour.

export type Legend = { name: string; emoji: string; tag: string; blurb: string };
export type LegendCategory = { title: string; emoji: string; items: Legend[] };

export const LEGENDS: LegendCategory[] = [
  {
    title: "Myth & history",
    emoji: "🏛️",
    items: [
      { name: "Bastet", emoji: "🐈‍⬛", tag: "Ancient Egypt", blurb: "Goddess of home, fertility and protection, pictured as a cat — cats were sacred and mummified in her honour." },
      { name: "Maneki-neko", emoji: "🪙", tag: "Japan", blurb: "The 'beckoning cat' charm that waves in good fortune; you'll spot it by shop doorways everywhere." },
      { name: "Freyja's cats", emoji: "⚔️", tag: "Norse myth", blurb: "The goddess Freyja was said to ride a chariot pulled by two large cats." },
      { name: "Ship's cats", emoji: "⛵", tag: "Seafaring", blurb: "For centuries sailors kept cats aboard for luck — and to keep rats out of the stores." },
    ],
  },
  {
    title: "Internet famous",
    emoji: "🌐",
    items: [
      { name: "Maru", emoji: "📦", tag: "YouTube", blurb: "Japan's box-obsessed Scottish Fold whose squeeze-into-anything videos drew hundreds of millions of views." },
      { name: "Grumpy Cat", emoji: "😾", tag: "Meme", blurb: "A permanently unimpressed face (from feline dwarfism) that became one of the web's biggest memes." },
      { name: "Lil Bub", emoji: "👁️", tag: "Meme", blurb: "A wide-eyed 'perma-kitten' with a singular look and a charity-raising fanbase." },
      { name: "Nyan Cat", emoji: "🌈", tag: "Meme", blurb: "A pixel-art cat with a Pop-Tart body trailing a rainbow — a meme and an earworm in one." },
    ],
  },
  {
    title: "Record breakers",
    emoji: "🏆",
    items: [
      { name: "Creme Puff", emoji: "🎂", tag: "Oldest ever", blurb: "Lived 38 years and 3 days (1967–2005) in Texas — the oldest cat on record." },
      { name: "Stewie", emoji: "📏", tag: "Longest", blurb: "A Maine Coon once recognised as the longest domestic cat — the breed routinely tops a metre." },
      { name: "Creme of the crop", emoji: "⚖️", tag: "Heavy hitters", blurb: "Maine Coons can exceed 10 kg, dwarfing the average 4 kg house cat." },
    ],
  },
  {
    title: "On stage & screen",
    emoji: "🎭",
    items: [
      { name: "Cats (the musical)", emoji: "🎶", tag: "West End / Broadway", blurb: "Andrew Lloyd Webber's record-breaking show, built from T. S. Eliot's playful cat poems." },
      { name: "'Memory'", emoji: "🎤", tag: "Showstopper", blurb: "The soaring ballad sung by Grizabella — the song everyone remembers from Cats." },
      { name: "Cats (2019 film)", emoji: "🎬", tag: "Infamous", blurb: "The big-screen adaptation became a famously divisive cultural moment." },
    ],
  },
  {
    title: "Fictional & cartoon cats",
    emoji: "🎨",
    items: [
      { name: "Garfield", emoji: "🍝", tag: "Comics", blurb: "Jim Davis's lasagna-loving, Monday-hating tabby, in newspapers since 1978." },
      { name: "Tom", emoji: "🐭", tag: "Tom & Jerry", blurb: "The hapless cat in an eternal, slapstick chase with Jerry the mouse since 1940." },
      { name: "Hello Kitty", emoji: "🎀", tag: "Sanrio", blurb: "Sanrio's globally beloved bow-wearing icon — a worldwide merchandising phenomenon." },
      { name: "Puss in Boots", emoji: "🥾", tag: "Fairy tale / film", blurb: "The swashbuckling, boot-wearing charmer of folklore and the Shrek films." },
      { name: "Cheshire Cat", emoji: "😺", tag: "Wonderland", blurb: "The grinning cat from Alice in Wonderland that fades away tail-first, leaving only a smile." },
      { name: "Felix the Cat", emoji: "🎩", tag: "Classic", blurb: "One of the very first cartoon stars, born in the silent-film era." },
      { name: "Sylvester", emoji: "🐤", tag: "Looney Tunes", blurb: "The lisping tuxedo cat forever (and unsuccessfully) after Tweety." },
      { name: "Doraemon", emoji: "🔵", tag: "Anime", blurb: "The earless robotic cat from the future, pulling gadgets from his four-dimensional pocket." },
    ],
  },
];
