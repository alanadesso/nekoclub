// Cats on screen — films, TV shows, animation, documentaries. Original blurbs;
// no copy-pasted plot summaries. Images only when a free Wikimedia Commons URL
// has been verified for that entry; most cinema posters are copyrighted, so
// most entries here stay text-only.

export type Screen = {
  title: string;
  year: string;
  format: "film" | "tv-series" | "animation" | "documentary" | "short";
  blurb: string;
  notable_cat: string;
  source_url?: string;
  /**
   * Official YouTube trailer/clip (studio, network or rights-holder channel
   * only), verified via the keyless YouTube oEmbed endpoint — the uploading
   * channel is recorded in a comment next to each id. Rendered as a
   * click-to-load official embed (LiteEmbed); entries without a verified
   * official upload stay text-only.
   */
  youtubeId?: string;
  image?: string;
  imageCredit?: string;
  imageHref?: string;
};

export const SCREEN: Screen[] = [
  {
    title: "The Aristocats",
    year: "1970",
    format: "animation",
    blurb:
      "Disney's last animated feature greenlit by Walt himself — a 1910 Paris caper in which a butler kidnaps a Duchess's pampered cats and an alley-cat called Thomas O'Malley brings them home. The score is the most jazz-leaning Disney ever attempted.",
    notable_cat: "Duchess, Thomas O'Malley, Marie, Toulouse, Berlioz",
    source_url: "https://en.wikipedia.org/wiki/The_Aristocats",
  },
  {
    title: "The Cat Returns",
    year: "2002",
    format: "animation",
    blurb:
      "A Studio Ghibli spin-off in which a schoolgirl saves a cat from traffic and is rewarded by being kidnapped to the Cat Kingdom to marry the prince. The Baron — a tuxedoed cat-statue who comes to life — is the secret hero.",
    notable_cat: "Baron Humbert von Gikkingen, Muta",
    source_url: "https://en.wikipedia.org/wiki/The_Cat_Returns",
    youtubeId: "25aQLIj6jPM", // oEmbed-verified channel: GKIDS Films
  },
  {
    title: "Whisper of the Heart",
    year: "1995",
    format: "animation",
    blurb:
      "A quiet Ghibli coming-of-age film about a teenage writer who follows a stray cat onto a train and ends up at an antique shop holding the Baron statue. The cat sequences inspired the Baron's own spin-off film seven years later.",
    notable_cat: "Moon (also known as Muta), the Baron",
    source_url: "https://en.wikipedia.org/wiki/Whisper_of_the_Heart",
    youtubeId: "J4lXUZTPAXg", // oEmbed-verified channel: GKIDS Films
  },
  {
    title: "Kiki's Delivery Service",
    year: "1989",
    format: "animation",
    blurb:
      "A young witch leaves home with her black cat companion to find her independence in a seaside town. Jiji, with his dry one-liners, became one of Ghibli's most-loved sidekicks.",
    notable_cat: "Jiji",
    source_url: "https://en.wikipedia.org/wiki/Kiki%27s_Delivery_Service",
    youtubeId: "t6-fT0hjTvc", // oEmbed-verified channel: GKIDS Films
  },
  {
    title: "Cat's Eye",
    year: "1983–1985",
    format: "animation",
    blurb:
      "Tsukasa Hojo's classic anime about three sisters who run a Tokyo café by day and a cat-burglar trio by night — stealing only artworks once owned by their missing father.",
    notable_cat: "The Kisugi sisters (the cat-burglars)",
    source_url: "https://en.wikipedia.org/wiki/Cat%27s_Eye_(manga)",
  },
  {
    title: "Puss in Boots",
    year: "2011",
    format: "animation",
    blurb:
      "A Shrek spin-off that finally gives Antonio Banderas's swashbuckling tabby his own origin story — milk, eggs, Humpty Dumpty and all.",
    notable_cat: "Puss in Boots",
    source_url: "https://en.wikipedia.org/wiki/Puss_in_Boots_(2011_film)",
    youtubeId: "Znuq-daWfLE", // oEmbed-verified channel: Universal Kids
  },
  {
    title: "Puss in Boots: The Last Wish",
    year: "2022",
    format: "animation",
    blurb:
      "An unexpectedly thoughtful sequel about mortality — Puss has burned through eight of his nine lives and finds himself running from Death (a literal wolf with sickle-eyes). One of the best-reviewed animated films of its decade.",
    notable_cat: "Puss, Perrito, Death",
    source_url: "https://en.wikipedia.org/wiki/Puss_in_Boots:_The_Last_Wish",
    youtubeId: "RqrXhwS33yc", // oEmbed-verified channel: Universal Pictures
  },
  {
    title: "The Lion King",
    year: "1994",
    format: "animation",
    blurb:
      "Disney's coming-of-age epic in a fictional African savannah — Simba, exile, Hamlet, and the most-played opening note in cinema. Big cats, but cats nonetheless.",
    notable_cat: "Simba, Mufasa, Scar, Nala",
    source_url: "https://en.wikipedia.org/wiki/The_Lion_King",
    youtubeId: "lFzVJEksoDY", // oEmbed-verified channel: Disney Plus
  },
  {
    title: "The Lion King (2019)",
    year: "2019",
    format: "film",
    blurb:
      "The photo-real CGI remake, technically dazzling and emotionally a touch chilly — turns out cats with realistic faces struggle to perform Broadway-sized emotions.",
    notable_cat: "Simba (Donald Glover voice)",
    source_url: "https://en.wikipedia.org/wiki/The_Lion_King_(2019_film)",
    youtubeId: "7TavVZMewpY", // oEmbed-verified channel: Disney
  },
  {
    title: "A Street Cat Named Bob",
    year: "2016",
    format: "film",
    blurb:
      "The true story of James Bowen, a busker recovering from heroin addiction in London, and the ginger stray who turned up at his flat and refused to leave. Bob played himself in much of the film.",
    notable_cat: "Bob (the real cat)",
    source_url: "https://en.wikipedia.org/wiki/A_Street_Cat_Named_Bob_(film)",
    youtubeId: "ai3hleBXRpo", // oEmbed-verified channel: Sony Pictures Releasing UK
  },
  {
    title: "Cats",
    year: "2019",
    format: "film",
    blurb:
      "Tom Hooper's CGI-fur adaptation of the Lloyd Webber musical — the kind of cinematic event whose Wikipedia 'Reception' section is longer than its 'Plot'. A genuine cultural curiosity.",
    notable_cat: "Grizabella, Macavity, Mr Mistoffelees, Old Deuteronomy",
    source_url: "https://en.wikipedia.org/wiki/Cats_(2019_film)",
    youtubeId: "FtSd844cI7U", // oEmbed-verified channel: Universal Pictures
  },
  {
    title: "Cats Don't Dance",
    year: "1997",
    format: "animation",
    blurb:
      "A small-studio musical about a tap-dancing cat who moves to 1930s Hollywood. Famously buried by its distributor and rediscovered decades later by a generation that loved it on VHS.",
    notable_cat: "Danny",
    source_url: "https://en.wikipedia.org/wiki/Cats_Don%27t_Dance",
    youtubeId: "B7KpF7BF0ew", // "Cats Don't Dance (1997) Official Trailer" — oEmbed-verified channel: Rotten Tomatoes Classic Trailers
  },
  {
    title: "The Cat in the Hat",
    year: "2003",
    format: "film",
    blurb:
      "Mike Myers's prosthetic-heavy live-action take on the Dr Seuss book. It is, depending on the viewer, either a cursed object or a beloved childhood touchstone.",
    notable_cat: "The Cat",
    source_url: "https://en.wikipedia.org/wiki/The_Cat_in_the_Hat_(film)",
    youtubeId: "oIPq9Kp-9A0", // oEmbed-verified channel: Amblin Entertainment
  },
  {
    title: "That Darn Cat!",
    year: "1965",
    format: "film",
    blurb:
      "A Disney live-action comedy in which a Siamese named D.C. (Darn Cat) accidentally helps the FBI crack a kidnapping case. The 1997 remake starring Christina Ricci is fondly half-remembered.",
    notable_cat: "D.C. the Siamese",
    source_url: "https://en.wikipedia.org/wiki/That_Darn_Cat!",
  },
  {
    title: "Garfield: The Movie",
    year: "2004",
    format: "film",
    blurb:
      "Bill Murray voices the lasagna-loving tabby in a half-live-action, half-CGI adaptation that everyone involved seems to remember as an accident. There is a 2024 sequel and a 2024 reboot besides.",
    notable_cat: "Garfield",
    source_url: "https://en.wikipedia.org/wiki/Garfield_(film)",
    youtubeId: "GV5y4yTDtBI", // "Garfield (2004) Official Trailer # 1" — oEmbed-verified channel: Rotten Tomatoes Classic Trailers
  },
  {
    title: "Tom and Jerry",
    year: "1940–present",
    format: "animation",
    blurb:
      "Hanna-Barbera's almost-silent slapstick chase between Tom the bumbling cat and Jerry the smug mouse. Seven Oscars for Best Animated Short — more than any other character series in history.",
    notable_cat: "Tom",
    source_url: "https://en.wikipedia.org/wiki/Tom_and_Jerry",
    youtubeId: "w3Wluvzoggg", // oEmbed-verified channel: WB Kids
  },
  {
    title: "Top Cat",
    year: "1961–1962",
    format: "animation",
    blurb:
      "Hanna-Barbera's Sgt-Bilko-as-an-alley-cat sitcom, with Top Cat (TC) running scams from a New York rubbish bin alongside his gang. Adored in the UK and Latin America in particular.",
    notable_cat: "Top Cat, Benny the Ball, Choo-Choo, Brain",
    source_url: "https://en.wikipedia.org/wiki/Top_Cat",
    youtubeId: "6fvhLrBrPQI", // oEmbed-verified channel: Warner Bros. Rewind
  },
  {
    title: "Felix the Cat",
    year: "1919–present",
    format: "animation",
    blurb:
      "One of the very first animated stars — older than Mickey Mouse — whose grin, white eyes and bag of magical tricks predate sound film. Felix was the first character ever broadcast on television, in a 1928 RCA test.",
    notable_cat: "Felix",
    source_url: "https://en.wikipedia.org/wiki/Felix_the_Cat",
    youtubeId: "7HskWL82GeQ", // "Felix The Cat - Feline Follies (1919) First Felix Film" — PD film (1919) — oEmbed-verified channel: silentfilmhouse
  },
  {
    title: "Looney Tunes (Sylvester shorts)",
    year: "1945–present",
    format: "animation",
    blurb:
      "Sylvester J. Pussycat, Senior — the lisping, perpetually defeated tuxedo cat — chases Tweety, Speedy Gonzales and Hippety Hopper across hundreds of theatrical shorts. 'Sufferin' succotash.'",
    notable_cat: "Sylvester",
    source_url: "https://en.wikipedia.org/wiki/Sylvester_(Looney_Tunes)",
    youtubeId: "qgs8nN2F0g0", // oEmbed-verified channel: WB Kids
  },
  {
    title: "Hello Kitty animated series",
    year: "1987–present",
    format: "animation",
    blurb:
      "Sanrio's bow-wearing mascot has fronted dozens of shorts, OVAs and Netflix specials. (Officially, she is a British girl named Kitty White — not a cat — though almost no one accepts this.)",
    notable_cat: "Kitty White",
    source_url: "https://en.wikipedia.org/wiki/Hello_Kitty",
    youtubeId: "eC_5OwDYUVs", // oEmbed-verified channel: Hello Kitty and Friends
  },
  {
    title: "Pusheen shorts",
    year: "2010–present",
    format: "animation",
    blurb:
      "Claire Belton's roly-poly grey tabby began as a webcomic and has since starred in a long-running series of GIFs, stickers and short animations. Pusheen has more Facebook followers than most TV shows.",
    notable_cat: "Pusheen",
    source_url: "https://en.wikipedia.org/wiki/Pusheen",
    youtubeId: "LBkVqEvctkg", // oEmbed-verified channel: Pusheen the Cat
  },
  {
    title: "Stuart Little",
    year: "1999",
    format: "film",
    blurb:
      "The Little family adopt a talking mouse, to the disgust of their existing cat Snowbell — voiced by Nathan Lane as a cynical, scheming Persian. Snowbell almost steals the film.",
    notable_cat: "Snowbell",
    source_url: "https://en.wikipedia.org/wiki/Stuart_Little_(film)",
    youtubeId: "Wlo-sYrADlw", // "Stuart Little (1999) Official Trailer 1" — oEmbed-verified channel: Rotten Tomatoes Classic Trailers
  },
  {
    title: "Inside Llewyn Davis",
    year: "2013",
    format: "film",
    blurb:
      "The Coen brothers' bleak folk-music odyssey, in which a ginger tabby named Ulysses keeps escaping from his owners' apartment and accompanying Llewyn around Greenwich Village. The cat is the moral compass of the film.",
    notable_cat: "Ulysses",
    source_url: "https://en.wikipedia.org/wiki/Inside_Llewyn_Davis",
    youtubeId: "VuQ8pz-5WLY", // oEmbed-verified channel: CBS Films
  },
  {
    title: "Keanu",
    year: "2016",
    format: "film",
    blurb:
      "Key & Peele's action-comedy in which two suburban friends infiltrate a gang to get their stolen kitten back. Keanu the kitten was played by seven different cats, all astonishingly photogenic.",
    notable_cat: "Keanu",
    source_url: "https://en.wikipedia.org/wiki/Keanu_(film)",
    youtubeId: "K9zy27apgI8", // oEmbed-verified channel: Warner Bros.
  },
  {
    title: "Kedi",
    year: "2016",
    format: "documentary",
    blurb:
      "Ceyda Torun's gentle documentary follows seven of Istanbul's hundreds of thousands of street cats — each with its own neighbourhood, personality and human entourage. Probably the most beautiful cat film ever made.",
    notable_cat: "Sari, Bengü, Aslan Parçası, Psikopat, Deniz, Gamsız, Duman",
    source_url: "https://en.wikipedia.org/wiki/Kedi_(film)",
    youtubeId: "lKq7UqplcL8", // oEmbed-verified channel: Oscilloscope Laboratories
  },
  {
    title: "Tiger King",
    year: "2020",
    format: "documentary",
    blurb:
      "Netflix's lockdown-era true-crime documentary about Joe Exotic, Carole Baskin and the United States' bizarre private big-cat trade. Less about cats than about people — but the cats are the unwilling stars.",
    notable_cat: "the tigers of Greater Wynnewood Exotic Animal Park",
    source_url: "https://en.wikipedia.org/wiki/Tiger_King",
    youtubeId: "acTdxsoa428", // oEmbed-verified channel: Netflix
  },
  {
    title: "Lil Bub & Friendz",
    year: "2013",
    format: "documentary",
    blurb:
      "A Vice-produced documentary, premiering at Tribeca, that follows internet-famous cats Lil Bub, Grumpy Cat and Keyboard Cat to a meet-and-greet at the height of the meme-cat era.",
    notable_cat: "Lil Bub, Grumpy Cat, Keyboard Cat",
    source_url: "https://en.wikipedia.org/wiki/Lil_Bub_%26_Friendz",
    youtubeId: "aSpldua2rec", // oEmbed-verified channel: VICE Japan
  },
  {
    title: "Big Cat Diary",
    year: "1996–2008",
    format: "documentary",
    blurb:
      "Long-running BBC series filmed almost entirely in Kenya's Masai Mara, following individual lions, leopards and cheetahs across the seasons. It made stars of presenters Jonathan Scott and Saba Douglas-Hamilton.",
    notable_cat: "the Marsh Pride lions; Bella the leopard; Half-Tail",
    source_url: "https://en.wikipedia.org/wiki/Big_Cat_Diary",
    youtubeId: "R16ZL-E5OO0", // oEmbed-verified channel: BBC Earth
  },
  {
    title: "Born Free",
    year: "1966",
    format: "film",
    blurb:
      "The true story of Joy and George Adamson rearing Elsa the orphaned lioness in Kenya, and the wrenching choice to release her back to the wild. The title song won the Oscar for Best Original Song.",
    notable_cat: "Elsa the lioness",
    source_url: "https://en.wikipedia.org/wiki/Born_Free",
    youtubeId: "77C6wRRfzgA", // oEmbed-verified channel: Eurekaentertainment
  },
  {
    title: "The Cat from Outer Space",
    year: "1978",
    format: "film",
    blurb:
      "A Disney live-action sci-fi comedy about a stranded alien cat called Jake, who arrives in California in a flying saucer and recruits some local scientists to fix it. Pure 1970s family-matinee delight.",
    notable_cat: "Jake (Zunar-J-5/9 Doric-4-7)",
    source_url: "https://en.wikipedia.org/wiki/The_Cat_from_Outer_Space",
    youtubeId: "iv3yDQ83Jcc", // oEmbed-verified channel: Disney Plus
  },
  {
    title: "Bell, Book and Candle",
    year: "1958",
    format: "film",
    blurb:
      "A romantic comedy in which Kim Novak plays a Manhattan witch with a Siamese familiar named Pyewacket. The cat won the Patsy Award (the animal Oscar) for his performance.",
    notable_cat: "Pyewacket",
    source_url: "https://en.wikipedia.org/wiki/Bell,_Book_and_Candle",
    youtubeId: "BvqoO8Zj9GU", // oEmbed-verified channel: Turner Classic Movies
  },
  {
    title: "Breakfast at Tiffany's",
    year: "1961",
    format: "film",
    blurb:
      "Holly Golightly refuses to name her ginger cat — he is just 'Cat' — until the famous final scene in the rain. The cat actor, Orangey, also won the Patsy Award and was reputedly a nightmare to work with.",
    notable_cat: "Cat (played by Orangey)",
    source_url: "https://en.wikipedia.org/wiki/Breakfast_at_Tiffany%27s_(film)",
    youtubeId: "KlZ4fYqjGJI", // oEmbed-verified channel: Paramount Movies
  },
];
