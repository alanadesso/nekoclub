// Famous individual cats through history — politics, exploration, science,
// internet fame and pure record-breaking. Stories are paraphrased (original
// wording). Images are freely-licensed Wikimedia Commons URLs verified via the
// Commons API; entries without a free photo stay text-only.

export type FamousCat = {
  name: string;
  era: string;
  role: string;
  story: string;
  legacy?: string;
  /**
   * For internet-era cats without a free Commons photo: the cat's actual
   * famous video, from the original creator's / official channel only,
   * verified via the keyless YouTube oEmbed endpoint (uploading channel
   * recorded in a comment per id). Rendered as a click-to-load official
   * embed (LiteEmbed).
   */
  youtubeId?: string;
  image?: string;
  imageCredit?: string;
  imageHref?: string;
  source_url?: string;
};

export const FAMOUS_CATS: FamousCat[] = [
  {
    name: "Larry",
    era: "2011 – present",
    role: "Chief Mouser to the Cabinet Office, 10 Downing Street",
    story:
      "A scruffy tabby plucked from London's Battersea Dogs & Cats Home in 2011, Larry has now outlasted six British Prime Ministers in his official mousing role. He spends most of his day napping by the famous black door and is well known for sniffing visiting motorcades.",
    legacy:
      "Larry's tenure is the longest of any modern Chief Mouser and has made the post a permanent fixture of British political life.",
    source_url: "https://en.wikipedia.org/wiki/Larry_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Larry_Chief_Mouser.jpg",
    imageCredit: "OGL v1.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Larry_Chief_Mouser.jpg",
  },
  {
    name: "Palmerston",
    era: "2016 – 2020",
    role: "Chief Mouser to the Foreign & Commonwealth Office",
    story:
      "A black-and-white rescue cat who took up residence at the Foreign Office in 2016, holding his own in a famously frosty rivalry with Larry next door at Number 10. He retired to the countryside in 2020 to recover from the stresses of Whitehall life.",
    source_url: "https://en.wikipedia.org/wiki/Palmerston_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Palmerston_%2826341788971%29.jpg",
    imageCredit: "CC BY 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Palmerston_(26341788971).jpg",
  },
  {
    name: "Gladstone",
    era: "2016 – present",
    role: "Chief Mouser at HM Treasury",
    story:
      "Another Battersea graduate, the tuxedo Gladstone took up rodent duty at the British Treasury in 2016 — and has his own staff-run social media account where he files droll status updates on UK economic life from a window-ledge perch.",
    source_url: "https://en.wikipedia.org/wiki/Gladstone_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Gladstone_a_year_in_Treasury_%281%29.jpg",
    imageCredit: "OGL v3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Gladstone_a_year_in_Treasury_(1).jpg",
  },
  {
    name: "Evie",
    era: "2024 – present",
    role: "Cabinet Office cat",
    story:
      "A rescue cat introduced into the Cabinet Office in 2024 to share mousing duties around the Whitehall complex. She joined Larry's wider corridor empire and quickly built her own civil-service following.",
    source_url: "https://en.wikipedia.org/wiki/Evie_(cat)",
  },
  {
    name: "Tama",
    era: "1999 – 2015",
    role: "Stationmaster of Kishi Station, Wakayama, Japan",
    story:
      "A calico tortie who in 2007 was officially appointed stationmaster of a small, money-losing rural railway stop. She turned up to work in her own peaked cap, drew tourists by the trainload, and is credited with rescuing the entire Kishigawa Line from closure.",
    legacy:
      "When Tama died in 2015 she was given a Shinto funeral attended by thousands and posthumously elevated to 'Honourable Eternal Stationmaster'.",
    source_url: "https://en.wikipedia.org/wiki/Tama_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Stationmaster_Tama_20110715.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Stationmaster_Tama_20110715.jpg",
  },
  {
    name: "Nitama",
    era: "2010 – present",
    role: "Tama's successor at Kishi Station",
    story:
      "Trained alongside Tama from kittenhood, the calico 'Nitama' (literally 'Tama II') took over the stationmaster's office in 2015 after Tama's death. She holds court from a glass-fronted booth and still pulls crowds of cat-pilgrim commuters.",
    source_url: "https://en.wikipedia.org/wiki/Tama_(cat)#Successor",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/16/Stationmaster_NITAMA_20110105.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Stationmaster_NITAMA_20110105.jpg",
  },
  {
    name: "Choupette",
    era: "2011 – present",
    role: "Karl Lagerfeld's Birman muse",
    story:
      "A fluffy blue-eyed Birman gifted to fashion designer Karl Lagerfeld in 2011, Choupette became his constant companion, photographed model and a brand in her own right. She had two personal maids and travelled by private jet.",
    legacy:
      "When Lagerfeld died in 2019 he reportedly left Choupette a sizeable fortune; she still appears in editorial shoots and brand campaigns.",
    source_url: "https://en.wikipedia.org/wiki/Choupette",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Karl_lagerfeld_%26_Choupette.jpg/960px-Karl_lagerfeld_%26_Choupette.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Karl_lagerfeld_%26_Choupette.jpg",
  },
  {
    name: "Unsinkable Sam",
    era: "1941",
    role: "Wartime ship's cat",
    story:
      "A black-and-white cat who — by a much-told but disputed legend — survived the sinking of the German battleship Bismarck, was rescued by HMS Cossack (which was then itself torpedoed), and finally went down with HMS Ark Royal a few weeks later, only to be plucked from a floating plank again.",
    legacy:
      "He saw out the war ashore in Belfast; a chalk-pastel portrait now hangs in the National Maritime Museum.",
    source_url: "https://en.wikipedia.org/wiki/Unsinkable_Sam",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Unsinkable_Sam_portrait.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Unsinkable_Sam_portrait.jpg",
  },
  {
    name: "Trim",
    era: "1799 – 1804",
    role: "Ship's cat to explorer Matthew Flinders",
    story:
      "A black cat born aboard HMS Reliance who sailed with Captain Matthew Flinders on the first circumnavigation of Australia. Flinders wrote a tongue-in-cheek memoir of Trim's exploits and lost him to thieves on Mauritius while both were detained by the French.",
    legacy:
      "Bronze statues of Trim sit behind Flinders's own at the State Library of New South Wales in Sydney and at Donington in Lincolnshire.",
    source_url: "https://en.wikipedia.org/wiki/Trim_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Trim._Matthew_Flinders%27_boat_cat..jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Trim._Matthew_Flinders%27_boat_cat..jpg",
  },
  {
    name: "CC (Copy Cat)",
    era: "2001 – 2020",
    role: "First cloned cat",
    story:
      "Born in December 2001 at Texas A&M University, CC was the first cat (and indeed the first domestic pet of any kind) created by somatic-cell nuclear transfer. Her coat pattern didn't match her DNA donor's, an early lesson that cloning doesn't reproduce a beloved pet's looks.",
    source_url: "https://en.wikipedia.org/wiki/CC_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Ccandowner2003.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Ccandowner2003.jpg",
  },
  {
    name: "Félicette",
    era: "1963",
    role: "First cat in space",
    story:
      "A small black-and-white Parisian street cat picked by France's CERMA space agency. She rode a Véronique AGI sounding rocket above the Kármán line on 18 October 1963, with electrodes implanted in her brain to record neural activity in microgravity, and parachuted safely back to Earth.",
    legacy:
      "She was largely forgotten until a 2017 Kickstarter crowdfunded a bronze statue of her at the International Space University in Strasbourg.",
    source_url: "https://en.wikipedia.org/wiki/F%C3%A9licette",
  },
  {
    name: "Bob",
    era: "2007 – 2020",
    role: "Street cat, author's muse",
    story:
      "A ginger tom who turned up injured in a London tower-block stairwell and adopted recovering busker James Bowen. Their partnership became the bestselling memoir 'A Street Cat Named Bob' (2012) and a 2016 film of the same name, in which Bob played himself.",
    legacy:
      "A bronze statue of Bob was unveiled in Islington Green, London in 2021 and a charity for homeless animal owners carries his name.",
    source_url: "https://en.wikipedia.org/wiki/Bob_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/29/Bob_the_Street_Cat_high-fives_his_official_biographer_James_Bowen_on_the_publication_of_their_new_book._%287510771672%29.jpg",
    imageCredit: "CC BY 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Bob_the_Street_Cat_high-fives_his_official_biographer_James_Bowen_on_the_publication_of_their_new_book._(7510771672).jpg",
  },
  {
    name: "Stubbs",
    era: "1997 – 2017",
    role: "Honorary mayor of Talkeetna, Alaska",
    story:
      "A bobtailed yellow tabby kitten who in 1997 was named honorary mayor of the small Alaskan town of Talkeetna in protest at the human candidates. He held the largely ceremonial post for twenty years and drew thousands of tourists to his daily naps at the local general store.",
    source_url: "https://en.wikipedia.org/wiki/Stubbs_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Mayor_Stubbs.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Mayor_Stubbs.jpg",
  },
  {
    name: "Hamilton the Hipster Cat",
    era: "2013 – present",
    role: "Internet personality",
    story:
      "A rescue cat from Mill Valley, California whose white-moustachioed face — a fluke of his coat genetics — made him an Instagram darling in the mid-2010s. He looks permanently like he's about to recommend a single-origin pour-over.",
    source_url: "https://en.wikipedia.org/wiki/Hamilton_the_Hipster_Cat",
    youtubeId: "8I-lHN1UQUE", // "Hamilton The Hipster Cat" — oEmbed-verified channel: HamiltonHipsterCat (the creator's own channel)
  },
  {
    name: "Lil Bub",
    era: "2011 – 2019",
    role: "'Perma-kitten' internet star",
    story:
      "Born with a number of rare genetic conditions — including osteopetrosis and a shortened jaw that left her tongue lolling out — Lil Bub became a YouTube and Instagram sensation, then a children's book character. Her owner used her platform to raise over $700,000 for special-needs pets.",
    legacy:
      "A research grant funded by her fans helped sequence the first feline genome with a previously undescribed bone disorder.",
    source_url: "https://en.wikipedia.org/wiki/Lil_Bub",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Lil-Bub-2013_%28cropped%29.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Lil-Bub-2013_(cropped).jpg",
  },
  {
    name: "Grumpy Cat (Tardar Sauce)",
    era: "2012 – 2019",
    role: "Meme superstar",
    story:
      "An Arizona house cat whose feline dwarfism and an underbite gave her a permanently disappointed expression. A single Reddit photo in September 2012 launched her into one of the biggest memes of the decade, complete with films, books, advertising deals and a Madame Tussauds wax statue.",
    legacy:
      "She is widely cited as the first cat to demonstrate the full commercial scale of internet pet-celebrity branding.",
    source_url: "https://en.wikipedia.org/wiki/Grumpy_Cat",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Grumpy_Cat_%2814556024763%29_%28cropped%29.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Grumpy_Cat_(14556024763)_(cropped).jpg",
  },
  {
    name: "Maru",
    era: "2007 – present",
    role: "Japan's box-loving YouTube star",
    story:
      "A male Scottish Fold living in Japan whose obsession with squeezing himself into every cardboard box, paper bag and basket within reach has drawn hundreds of millions of YouTube views. His owner films short, dialogue-free clips that read like silent comedies.",
    source_url: "https://en.wikipedia.org/wiki/Maru_(cat)",
    youtubeId: "2XID_W4neJo", // "Many too small boxes and Maru" — oEmbed-verified channel: I am Maru.
  },
  {
    name: "Nala Cat",
    era: "2010 – present",
    role: "Most-followed cat on Instagram",
    story:
      "A blue-eyed Siamese/tabby cross adopted from a Los Angeles shelter in 2010, Nala now holds the Guinness World Record as the most-followed cat on Instagram — north of four million followers. Her own pet-food brand, Love, Nala, launched in 2020.",
    source_url: "https://en.wikipedia.org/wiki/Nala_Cat",
    youtubeId: "tjK4nnh8tD0", // "Nala cat" — oEmbed-verified channel: IAmNalaCat
  },
  {
    name: "Smoothie the Cat",
    era: "2012 – present",
    role: "'World's most photogenic cat'",
    story:
      "A British Longhair from the Netherlands whose enormous green eyes, neat colouring and perpetual catalogue-cover pose earned her the unofficial title of most photogenic cat alive. Her owner photographs her in soft natural light against minimalist backdrops.",
    source_url: "https://en.wikipedia.org/wiki/Smoothie_the_cat",
    youtubeId: "KqiWAKwnAvw", // "Smoothie the cat has a lot of patience" — oEmbed-verified channel: smoothiethecat
  },
  {
    name: "Henri, le Chat Noir",
    era: "2007 – 2021",
    role: "Existentialist video star",
    story:
      "A Seattle-based tuxedo cat whose deadpan, French-narrated short films — pitched as 'philosophical reflections' on the absurdity of indoor life — became cult hits in the early 2010s. Henri's owner won the first-ever Internet Cat Video Festival in Minneapolis with one of them.",
    source_url: "https://en.wikipedia.org/wiki/Henri,_le_Chat_Noir",
    youtubeId: "Q34z5dCmC4M", // "Henri 2, Paw de Deux" — oEmbed-verified channel: Will Braden (the creator)
  },
  {
    name: "Snoopybabe",
    era: "2011 – 2020",
    role: "Round-faced Chinese internet idol",
    story:
      "An exotic-shorthair cat from Chengdu, China, whose almost cartoonishly round face and slightly stunned expression won her millions of Weibo and Instagram followers in the early 2010s. She was a Chinese viral phenomenon before TikTok existed.",
    source_url: "https://en.wikipedia.org/wiki/Snoopybabe",
    youtubeId: "nvSVwgPU14I", // "Snoopybabe, the new feline sensation on the web" — oEmbed-verified channel: FRANCE 24 English (official broadcaster)
  },
  {
    name: "Colonel Meow",
    era: "2011 – 2014",
    role: "Record-holding longest-furred house cat",
    story:
      "A Himalayan/Persian crossbreed living in Los Angeles whose nine-inch (23 cm) fur was certified by Guinness World Records as the longest of any domestic cat. He carried his fluffy mane with a permanent expression of mild outrage.",
    source_url: "https://en.wikipedia.org/wiki/Colonel_Meow",
    youtubeId: "IPJGW_ymx5A", // "We're gonna need a bigger fan" — oEmbed-verified channel: Colonel Meow
  },
  {
    name: "Towser",
    era: "1963 – 1987",
    role: "Mouser at Glenturret Distillery, Scotland",
    story:
      "A small, formidable tortoiseshell who lived her entire life among the whisky barrels of Glenturret Distillery in Crieff. By the distillery's careful count she dispatched 28,899 mice over 24 years — a tally Guinness World Records still lists as the most by any cat.",
    legacy:
      "A bronze statue of Towser stands at the distillery; her paw prints were pressed into the labels of a commemorative bottling.",
    source_url: "https://en.wikipedia.org/wiki/Towser_(cat)",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/98/Towser_Memorial%2C_Glenturret_Distillery_Visitors_Centre_-_geograph.org.uk_-_4001.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Towser_Memorial,_Glenturret_Distillery_Visitors_Centre_-_geograph.org.uk_-_4001.jpg",
  },
  {
    name: "Creme Puff",
    era: "1967 – 2005",
    role: "Oldest cat on record",
    story:
      "A mixed-breed cat from Austin, Texas, who lived 38 years and 3 days — a record Guinness has yet to see beaten. Her owner Jake Perry famously fed his cats an unorthodox diet that included bacon, eggs, broccoli and a dash of red wine.",
    source_url: "https://en.wikipedia.org/wiki/Creme_Puff_(cat)",
  },
];
