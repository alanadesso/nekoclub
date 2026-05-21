// Cat legends & culture. Original/paraphrased blurbs (from cats.md + general
// knowledge). Emoji for flavour.

// Images are used ONLY where a freely-licensed (PD / CC-BY / CC-BY-SA) photo
// exists on Wikimedia Commons — the historical/mythological entries. The
// internet-famous, on-screen and cartoon cats are copyrighted, so they stay
// emoji-only (per the project's "embeds + licensed only" guardrail). `image`
// is the hot-linkable file URL; `imageCredit`/`imageHref` give CC attribution
// (linking the Commons file page, which carries full author + licence terms).
//
// `source_url` links out to a real reference (Wikipedia where available) for
// what the card quotes. All image/source fields are optional so a card without
// them still renders cleanly.
export type Legend = {
  name: string;
  emoji: string;
  tag: string;
  blurb: string;
  source_url?: string;
  image?: string;
  imageCredit?: string; // e.g. "CC BY-SA 3.0"
  imageHref?: string; // Commons file page (full attribution + licence)
};
export type LegendCategory = { title: string; emoji: string; items: Legend[] };

export const LEGENDS: LegendCategory[] = [
  {
    title: "Myth & history",
    emoji: "🏛️",
    items: [
      { name: "Bastet", emoji: "🐈‍⬛", tag: "Ancient Egypt", blurb: "Goddess of home, fertility and protection, pictured as a cat — cats were sacred and mummified in her honour.", source_url: "https://en.wikipedia.org/wiki/Bastet", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Gayer-Anderson_Cat_01-black.jpg", imageCredit: "CC BY 2.5", imageHref: "https://commons.wikimedia.org/wiki/File:Gayer-Anderson_Cat_01-black.jpg" },
      { name: "Maneki-neko", emoji: "🪙", tag: "Japan", blurb: "The 'beckoning cat' charm that waves in good fortune; you'll spot it by shop doorways everywhere.", source_url: "https://en.wikipedia.org/wiki/Maneki-neko", image: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Maneki-neko-ja.jpg", imageCredit: "CC BY-SA 3.0", imageHref: "https://commons.wikimedia.org/wiki/File:Maneki-neko-ja.jpg" },
      { name: "Freyja's cats", emoji: "⚔️", tag: "Norse myth", blurb: "The goddess Freyja was said to ride a chariot pulled by two large cats.", source_url: "https://en.wikipedia.org/wiki/Freyja", image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Freyja_by_Emil_Doepler.JPG", imageCredit: "Public domain", imageHref: "https://commons.wikimedia.org/wiki/File:Freyja_by_Emil_Doepler.JPG" },
      { name: "Ship's cats", emoji: "⛵", tag: "Seafaring", blurb: "For centuries sailors kept cats aboard for luck — and to keep rats out of the stores.", source_url: "https://en.wikipedia.org/wiki/Ship%27s_cat", image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Gourock_pier%2C_Ali_Cat_and_Lara_1_crane_ship%2C_HMS_Spey_%28P234%29.jpg", imageCredit: "CC BY-SA 4.0", imageHref: "https://commons.wikimedia.org/wiki/File:Gourock_pier,_Ali_Cat_and_Lara_1_crane_ship,_HMS_Spey_(P234).jpg" },
    ],
  },
  {
    title: "Internet famous",
    emoji: "🌐",
    items: [
      { name: "Maru", emoji: "📦", tag: "YouTube", blurb: "Japan's box-obsessed Scottish Fold whose squeeze-into-anything videos drew hundreds of millions of views.", source_url: "https://en.wikipedia.org/wiki/Maru_(cat)" },
      { name: "Grumpy Cat", emoji: "😾", tag: "Meme", blurb: "A permanently unimpressed face (from feline dwarfism) that became one of the web's biggest memes.", source_url: "https://en.wikipedia.org/wiki/Grumpy_Cat" },
      { name: "Lil Bub", emoji: "👁️", tag: "Meme", blurb: "A wide-eyed 'perma-kitten' with a singular look and a charity-raising fanbase.", source_url: "https://en.wikipedia.org/wiki/Lil_Bub" },
      { name: "Nyan Cat", emoji: "🌈", tag: "Meme", blurb: "A pixel-art cat with a Pop-Tart body trailing a rainbow — a meme and an earworm in one.", source_url: "https://en.wikipedia.org/wiki/Nyan_Cat" },
    ],
  },
  {
    title: "Record breakers",
    emoji: "🏆",
    items: [
      { name: "Creme Puff", emoji: "🎂", tag: "Oldest ever", blurb: "Lived 38 years and 3 days (1967–2005) in Texas — the oldest cat on record.", source_url: "https://en.wikipedia.org/wiki/Creme_Puff_(cat)" },
      { name: "Stewie", emoji: "📏", tag: "Longest", blurb: "A Maine Coon once recognised as the longest domestic cat — the breed routinely tops a metre.", source_url: "https://en.wikipedia.org/wiki/Maine_Coon", image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Maine_Coon_female.jpg", imageCredit: "CC BY-SA 3.0", imageHref: "https://commons.wikimedia.org/wiki/File:Maine_Coon_female.jpg" },
      { name: "Creme of the crop", emoji: "⚖️", tag: "Heavy hitters", blurb: "Maine Coons can exceed 10 kg, dwarfing the average 4 kg house cat.", source_url: "https://en.wikipedia.org/wiki/Maine_Coon" },
    ],
  },
  {
    title: "On stage & screen",
    emoji: "🎭",
    items: [
      { name: "Cats (the musical)", emoji: "🎶", tag: "West End / Broadway", blurb: "Andrew Lloyd Webber's record-breaking show, built from T. S. Eliot's playful cat poems.", source_url: "https://en.wikipedia.org/wiki/Cats_(musical)" },
      { name: "'Memory'", emoji: "🎤", tag: "Showstopper", blurb: "The soaring ballad sung by Grizabella — the song everyone remembers from Cats.", source_url: "https://en.wikipedia.org/wiki/Memory_(Cats_song)" },
      { name: "Cats (2019 film)", emoji: "🎬", tag: "Infamous", blurb: "The big-screen adaptation became a famously divisive cultural moment.", source_url: "https://en.wikipedia.org/wiki/Cats_(2019_film)" },
    ],
  },
  {
    title: "Fictional & cartoon cats",
    emoji: "🎨",
    items: [
      { name: "Garfield", emoji: "🍝", tag: "Comics", blurb: "Jim Davis's lasagna-loving, Monday-hating tabby, in newspapers since 1978.", source_url: "https://en.wikipedia.org/wiki/Garfield" },
      { name: "Tom", emoji: "🐭", tag: "Tom & Jerry", blurb: "The hapless cat in an eternal, slapstick chase with Jerry the mouse since 1940.", source_url: "https://en.wikipedia.org/wiki/Tom_Cat" },
      { name: "Hello Kitty", emoji: "🎀", tag: "Sanrio", blurb: "Sanrio's globally beloved bow-wearing icon — a worldwide merchandising phenomenon.", source_url: "https://en.wikipedia.org/wiki/Hello_Kitty" },
      { name: "Puss in Boots", emoji: "🥾", tag: "Fairy tale / film", blurb: "The swashbuckling, boot-wearing charmer of folklore and the Shrek films.", source_url: "https://en.wikipedia.org/wiki/Puss_in_Boots" },
      { name: "Cheshire Cat", emoji: "😺", tag: "Wonderland", blurb: "The grinning cat from Alice in Wonderland that fades away tail-first, leaving only a smile.", source_url: "https://en.wikipedia.org/wiki/Cheshire_Cat" },
      { name: "Felix the Cat", emoji: "🎩", tag: "Classic", blurb: "One of the very first cartoon stars, born in the silent-film era.", source_url: "https://en.wikipedia.org/wiki/Felix_the_Cat" },
      { name: "Sylvester", emoji: "🐤", tag: "Looney Tunes", blurb: "The lisping tuxedo cat forever (and unsuccessfully) after Tweety.", source_url: "https://en.wikipedia.org/wiki/Sylvester_(Looney_Tunes)" },
      { name: "Doraemon", emoji: "🔵", tag: "Anime", blurb: "The earless robotic cat from the future, pulling gadgets from his four-dimensional pocket.", source_url: "https://en.wikipedia.org/wiki/Doraemon" },
    ],
  },
];
