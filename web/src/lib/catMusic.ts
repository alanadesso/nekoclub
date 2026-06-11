// The cat music jukebox. Tracks that actually mention cats, are by cat-named
// artists, or are cat-themed. Per NekoClub guardrails: no raw iframe HTML in
// the data file — just official YouTube watch URLs plus, where verified, the
// bare video id of an OFFICIAL upload (VEVO / artist / label / rights-holder
// channel), checked via the keyless YouTube oEmbed endpoint. The page renders
// those ids as click-to-load official embeds (LiteEmbed); unverified tracks
// stay link-only.

export type Track = {
  title: string;
  artist: string;
  year?: string;
  category: "cat-in-title" | "cat-artist" | "cat-themed";
  blurb: string;
  watch_url?: string;
  spotify_url?: string;
  /** oEmbed-verified official upload (channel recorded in a comment per id). */
  youtubeId?: string;
};

export const TRACKS: Track[] = [
  {
    title: "The Lovecats",
    artist: "The Cure",
    year: "1983",
    category: "cat-in-title",
    blurb:
      "Robert Smith at his most playful — a double-bass-driven jangle pop song about two cats curled up together against the world.",
    watch_url: "https://www.youtube.com/watch?v=mcUza_wWCfA",
    youtubeId: "mcUza_wWCfA", // oEmbed-verified channel: TheCureVEVO
  },
  {
    title: "Year of the Cat",
    artist: "Al Stewart",
    year: "1976",
    category: "cat-in-title",
    blurb:
      "A soft-rock travelogue named after the Vietnamese zodiac year that replaces the rabbit with a cat. The saxophone solo became its calling card.",
    watch_url: "https://www.youtube.com/watch?v=Ak_MTXQALa0",
    youtubeId: "Ak_MTXQALa0", // oEmbed-verified channel: RHINO
  },
  {
    title: "Honky Cat",
    artist: "Elton John",
    year: "1972",
    category: "cat-in-title",
    blurb:
      "The opening track of Honky Château, a rolling barrelhouse-piano ode to swapping the country for the city. The 'honky cat' is Elton himself.",
    watch_url: "https://www.youtube.com/watch?v=FfGhQOBJHFE",
    youtubeId: "FfGhQOBJHFE", // oEmbed-verified channel: EltonJohnVEVO
  },
  {
    title: "Cat Scratch Fever",
    artist: "Ted Nugent",
    year: "1977",
    category: "cat-in-title",
    blurb:
      "A double-entendre stadium-rock anthem built around one of the most recognisable guitar riffs of the 1970s. (The real cat-scratch disease is bacterial — Bartonella henselae.)",
    watch_url: "https://www.youtube.com/watch?v=I47floRRAFs",
    youtubeId: "I47floRRAFs", // oEmbed-verified channel: TedNugentVEVO
  },
  {
    title: "Cat's in the Cradle",
    artist: "Harry Chapin",
    year: "1974",
    category: "cat-in-title",
    blurb:
      "A father-son ballad whose title comes from the Cat's Cradle string game. There is no real cat in the song, but generations of listeners have cried over it anyway.",
    watch_url: "https://www.youtube.com/watch?v=5u-KWa3tL-0",
    youtubeId: "5u-KWa3tL-0", // oEmbed-verified channel: RHINO
  },
  {
    title: "What's New Pussycat?",
    artist: "Tom Jones",
    year: "1965",
    category: "cat-in-title",
    blurb:
      "Burt Bacharach and Hal David wrote the title song for the Peter Sellers film of the same name, and Tom Jones gave it that unmistakable, brassy belt.",
    watch_url: "https://www.youtube.com/watch?v=qQvIAs-nPSo",
    youtubeId: "qQvIAs-nPSo", // oEmbed-verified channel: Tom Jones - Topic
  },
  {
    title: "Stray Cat Strut",
    artist: "Stray Cats",
    year: "1981",
    category: "cat-artist",
    blurb:
      "Brian Setzer purrs and stalks his way through a rockabilly tale of an alley cat with no fixed address. The minor-key swing made it an MTV-era classic.",
    watch_url: "https://www.youtube.com/watch?v=mbAyj1h9vI0",
    youtubeId: "mbAyj1h9vI0", // oEmbed-verified channel: StrayCatsVEVO
  },
  {
    title: "Rock This Town",
    artist: "Stray Cats",
    year: "1981",
    category: "cat-artist",
    blurb:
      "The band's first big hit — pure twang-and-slap-bass rockabilly that arrived just as everyone else was buying synthesizers.",
    watch_url: "https://www.youtube.com/watch?v=pbYwxmr7tfM",
    youtubeId: "pbYwxmr7tfM", // oEmbed-verified channel: StrayCatsVEVO
  },
  {
    title: "Memory",
    artist: "Cast of Cats (Andrew Lloyd Webber)",
    year: "1981",
    category: "cat-themed",
    blurb:
      "Grizabella's showstopper from Cats, with a lyric Trevor Nunn stitched together from T. S. Eliot's unpublished fragments. Probably the most-performed musical-theatre song of the late 20th century.",
    watch_url: "https://www.youtube.com/watch?v=mdBVJbzkoqo",
    youtubeId: "mdBVJbzkoqo", // oEmbed-verified channel: The Shows Must Go On!
  },
  {
    title: "Mr. Mistoffelees",
    artist: "Cast of Cats (Andrew Lloyd Webber)",
    year: "1981",
    category: "cat-themed",
    blurb:
      "The 'original conjuring cat' gets a sparkling, vaudeville-style introduction number with high kicks and a tail flick at every beat.",
    watch_url: "https://www.youtube.com/watch?v=9Cou1WoNe0Y",
    youtubeId: "9Cou1WoNe0Y", // oEmbed-verified channel: The Shows Must Go On!
  },
  {
    title: "Macavity: The Mystery Cat",
    artist: "Cast of Cats (Andrew Lloyd Webber)",
    year: "1981",
    category: "cat-themed",
    blurb:
      "A jazzy, sinuous duet about a master criminal cat — 'Macavity's not there!' — taken almost verbatim from T. S. Eliot's poem.",
    watch_url: "https://www.youtube.com/watch?v=hhQqcLOmMvQ",
    youtubeId: "hhQqcLOmMvQ", // oEmbed-verified channel: The Shows Must Go On!
  },
  {
    title: "Eye of the Tiger",
    artist: "Survivor",
    year: "1982",
    category: "cat-themed",
    blurb:
      "Sylvester Stallone reportedly couldn't get the rights to Queen's 'Another One Bites the Dust' for Rocky III, so Survivor wrote this instead. The tiger is implied, not seen — but the song is pure feline focus.",
    watch_url: "https://www.youtube.com/watch?v=btPJPFnesV4",
    youtubeId: "btPJPFnesV4", // oEmbed-verified channel: SurvivorVEVO
  },
  {
    title: "Tiger Feet",
    artist: "Mud",
    year: "1974",
    category: "cat-themed",
    blurb:
      "A glam-rock stomper that was the biggest-selling UK single of 1974. The 'tiger feet' are a strutting dance, not a literal big cat — but the line landed in a generation's heads.",
    watch_url: "https://www.youtube.com/watch?v=2rrtXCFyMII",
    youtubeId: "2rrtXCFyMII", // oEmbed-verified channel: MUD - Topic
  },
  {
    title: "Smelly Cat",
    artist: "Phoebe Buffay (Lisa Kudrow)",
    year: "1995",
    category: "cat-in-title",
    blurb:
      "Sung by Phoebe in Central Perk on Friends. It is structurally a real song — three verses, a refrain about a cat with hygiene problems, and a guitar riff anyone can play in two minutes.",
    watch_url: "https://www.youtube.com/watch?v=BV-qirVPmtc",
    youtubeId: "BV-qirVPmtc", // oEmbed-verified channel: Friends
  },
  {
    title: "Everybody Wants to Be a Cat",
    artist: "Phil Harris & Scatman Crothers (from The Aristocats)",
    year: "1970",
    category: "cat-themed",
    blurb:
      "Scat Cat's jazz band rips through the centrepiece of the Aristocats soundtrack — Disney's most overtly hip-cat number, dixieland meets Broadway.",
    watch_url: "https://www.youtube.com/watch?v=qvvM9EdueZQ",
    youtubeId: "qvvM9EdueZQ", // oEmbed-verified channel: Phil Harris - Topic
  },
  {
    title: "Thomas O'Malley Cat",
    artist: "Phil Harris (from The Aristocats)",
    year: "1970",
    category: "cat-themed",
    blurb:
      "The streetwise alley-cat's swaggering theme tune — Phil Harris (also the voice of Baloo) playing exactly the kind of cat he was born to play.",
    watch_url: "https://www.youtube.com/watch?v=T7EV9UEsUTs",
    youtubeId: "T7EV9UEsUTs", // oEmbed-verified channel: Phil Harris - Topic
  },
  {
    title: "The Siamese Cat Song",
    artist: "Peggy Lee (from Lady and the Tramp)",
    year: "1955",
    category: "cat-themed",
    blurb:
      "Sung by Si and Am, the chaos-causing Siamese duo. Peggy Lee co-wrote it and voiced both cats; the cultural reading of the song has not aged especially well, but the melody is unforgettable.",
    watch_url: "https://www.youtube.com/watch?v=KRx9nEMntYs",
    youtubeId: "KRx9nEMntYs", // oEmbed-verified channel: Si and Am - Topic
  },
  {
    title: "The Pink Panther Theme",
    artist: "Henry Mancini",
    year: "1963",
    category: "cat-themed",
    blurb:
      "Mancini's slinking, finger-snapping saxophone line — the platonic ideal of a cat sneaking across a Hollywood soundstage.",
    watch_url: "https://www.youtube.com/watch?v=wDoDYEFIMas",
    youtubeId: "wDoDYEFIMas", // oEmbed-verified channel: HenryManciniVEVO
  },
  {
    title: "Don't Cha",
    artist: "The Pussycat Dolls feat. Busta Rhymes",
    year: "2005",
    category: "cat-artist",
    blurb:
      "The breakthrough single from a burlesque-troupe-turned-pop-group, with one of the catchiest pre-choruses of the 2000s. The 'cat' is in the band's name; the song earned them their first Grammy nomination.",
    watch_url: "https://www.youtube.com/watch?v=YNSxNsr4wmA",
    youtubeId: "YNSxNsr4wmA", // oEmbed-verified channel: ThePussycatDollsVEVO
  },
  {
    title: "Moonshadow",
    artist: "Cat Stevens",
    year: "1971",
    category: "cat-artist",
    blurb:
      "Stevens — now Yusuf Islam — wrote his career-defining song in Spain after watching his own shadow shift in the moonlight. The 'cat' is just his stage name, but it stuck to the music forever.",
    watch_url: "https://www.youtube.com/watch?v=AopGsKIKMp8",
    youtubeId: "AopGsKIKMp8", // oEmbed-verified channel: Yusuf / Cat Stevens
  },
  {
    title: "The Greatest",
    artist: "Cat Power",
    year: "2006",
    category: "cat-artist",
    blurb:
      "Chan Marshall released this title track from her Memphis-soul album as Cat Power; her stage name nods to a Caterpillar-tractor cap she used to wear, but the cat-in-the-name lineage is solid.",
    watch_url: "https://www.youtube.com/watch?v=gMU9m13ZTek",
    youtubeId: "gMU9m13ZTek", // oEmbed-verified channel: Cat Power - Topic
  },
  {
    title: "Say So",
    artist: "Doja Cat",
    year: "2019",
    category: "cat-artist",
    blurb:
      "A disco-pop earworm that went stratospheric on TikTok before becoming her first US number one (the remix with Nicki Minaj). The 'Doja' part is a strain of weed; the 'Cat' is just because she likes cats.",
    watch_url: "https://www.youtube.com/watch?v=pok8H_KF1FA",
    youtubeId: "pok8H_KF1FA", // oEmbed-verified channel: dojacatVEVO
  },
  {
    title: "Whole Again",
    artist: "Atomic Kitten",
    year: "2000",
    category: "cat-artist",
    blurb:
      "The Liverpool girl group's biggest hit — a slow-burning, almost a cappella love song that spent a month at number one in the UK.",
    watch_url: "https://www.youtube.com/watch?v=1V0xQkk9kbc",
    youtubeId: "1V0xQkk9kbc", // oEmbed-verified channel: AtomicKittenVEVO
  },
  {
    title: "My Cat from Hell (theme)",
    artist: "Animal Planet",
    year: "2011",
    category: "cat-themed",
    blurb:
      "The brief, percussive, slightly menacing theme that introduces every episode of Jackson Galaxy's long-running cat-behaviour show. It is impossible to hear it without picturing a guitar-case-toting cat whisperer.",
  },
];

export type Artist = { name: string; blurb: string; era: string; site?: string };

export const CAT_ARTISTS: Artist[] = [
  {
    name: "Cat Stevens (Yusuf)",
    blurb:
      "Stage-named after a girlfriend once told him he had cat-like eyes. Two complete careers — 1970s folk-rock superstar, then a long second life under his Muslim name Yusuf.",
    era: "1966–present",
    site: "https://yusufcatstevens.com",
  },
  {
    name: "Cat Power",
    blurb:
      "Chan Marshall's solo project, slow-burning indie folk and Memphis soul. Picked the name from a Caterpillar tractor hat — she has said she'd choose differently today.",
    era: "1992–present",
    site: "https://catpowermusic.com",
  },
  {
    name: "Stray Cats",
    blurb:
      "Long Island rockabilly trio who took 1950s Sun Records sound to MTV. Brian Setzer's hollow-body twang is the band's signature.",
    era: "1979–present",
  },
  {
    name: "The Pussycat Dolls",
    blurb:
      "Began as a Los Angeles burlesque revue in 1995 before reinventing themselves as a chart-topping pop group fronted by Nicole Scherzinger.",
    era: "1995–present",
  },
  {
    name: "Doja Cat",
    blurb:
      "Amala Dlamini, the South-African-American rapper and pop polymath who turned 'Mooo!' from a SoundCloud novelty into one of the late 2010s' biggest careers.",
    era: "2014–present",
    site: "https://www.dojacat.com",
  },
  {
    name: "Atomic Kitten",
    blurb:
      "Liverpool-born girl group, originally written for by Andy McCluskey of OMD. Best known for 'Whole Again' and 'Eternal Flame'.",
    era: "1998–present",
  },
  {
    name: "Kitten",
    blurb:
      "Los Angeles new-wave rock band led by Chloe Chaidez, who started writing the songs at 14. Touring credits include Paramore and Garbage.",
    era: "2009–present",
  },
  {
    name: "Pussy Riot",
    blurb:
      "Russian feminist punk-protest collective best known for their 2012 Moscow cathedral performance and the imprisonment that followed. Their balaclavas are iconic; the name is part provocation, part Riot Grrrl tribute.",
    era: "2011–present",
  },
];
