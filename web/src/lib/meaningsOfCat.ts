// The many meanings of "CAT" — a playful reference page covering the word and the
// acronym across tech, science, finance, transport, language and pop culture.
// Images are freely-licensed Wikimedia Commons URLs, verified via the Commons API.

export type CatMeaning = {
  term: string;
  category:
    | "tech"
    | "science"
    | "engineering"
    | "finance"
    | "transport"
    | "language"
    | "culture"
    | "animal";
  blurb: string;
  isActuallyCat: boolean;
  fun_fact?: string;
  image?: string;
  imageCredit?: string;
  imageHref?: string;
};

export const CAT_MEANINGS: CatMeaning[] = [
  {
    term: "CAT scan (computed tomography)",
    category: "science",
    blurb:
      "Originally 'computerised axial tomography' — the rotating X-ray machine that builds cross-sectional images of the body slice by slice. Hounsfield and Cormack won the 1979 Nobel Prize in Medicine for the technique, now usually shortened to just 'CT'.",
    isActuallyCat: false,
    fun_fact: "The first clinical CAT scan, in 1971, took over four minutes to image a single slice; modern scanners do hundreds per second.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/CT_Scanner_%28NIH_BioArt_373_-_632561%29.png",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:CT_Scanner_(NIH_BioArt_373_-_632561).png",
  },
  {
    term: "Caterpillar Inc.",
    category: "engineering",
    blurb:
      "The Illinois-based heavy-machinery giant behind the yellow bulldozers, excavators and dump trucks of every construction site. The 'Cat' nickname (and the modern 'CAT' wordmark) ride on the company's 1925 origin as the Caterpillar Tractor Company.",
    isActuallyCat: false,
    fun_fact: "The name comes from the company's tracked tractors, which a photographer in 1904 said 'crawled like a caterpillar'.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Cat_D11_View_2.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cat_D11_View_2.jpg",
  },
  {
    term: "CAT Footwear",
    category: "culture",
    blurb:
      "A boot and work-wear brand licensed by Caterpillar Inc. since 1994. Its chunky steel-toed boots became a streetwear staple in the late 1990s, far beyond the building sites they were designed for.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Caterpillar-brand_work_boot.jpg/960px-Caterpillar-brand_work_boot.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Caterpillar-brand_work_boot.jpg",
  },
  {
    term: "cat (Unix command)",
    category: "tech",
    blurb:
      "The Unix utility that 'concatenates' files and prints them to standard output. Written by Ken Thompson in the very first edition of Unix (1969), it's so deeply ingrained that 'cat the file' is everyday programmer slang.",
    isActuallyCat: false,
    fun_fact: "Using cat just to view a single file (cat foo | grep bar) is so common — and so wasteful — there's a Perl prize called the 'Useless Use of Cat Award'.",
  },
  {
    term: "Cat 5 / Cat 6 / Cat 6a / Cat 8 cable",
    category: "tech",
    blurb:
      "Ethernet cabling categories defined by ANSI/TIA standards. Higher numbers mean tighter twists, better shielding and more bandwidth — Cat 5e tops out around 1 Gbps, Cat 6a handles 10 Gbps and Cat 8 reaches 40 Gbps over short data-centre runs.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/CAT6_twisted_pair.JPG",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:CAT6_twisted_pair.JPG",
  },
  {
    term: "CAT (computer-aided translation)",
    category: "tech",
    blurb:
      "Software that helps human translators work faster by remembering past translations, suggesting matches and managing glossaries. SDL Trados, memoQ and OmegaT are the big names; the AI revolution is rapidly reshaping the field.",
    isActuallyCat: false,
  },
  {
    term: "CAT (computer-adaptive testing)",
    category: "tech",
    blurb:
      "An exam format that picks each new question based on how you answered the last one — easier if you missed it, harder if you nailed it. The GRE and many language-proficiency tests use it to zero in on your level faster than a fixed paper.",
    isActuallyCat: false,
  },
  {
    term: "clear-air turbulence (CAT)",
    category: "science",
    blurb:
      "The bumpy, invisible air movement that jolts airliners with no warning and no cloud in sight, often near jet streams. Pilots can't see it on weather radar, which is why the seatbelt sign goes on even on cloudless days.",
    isActuallyCat: false,
    fun_fact: "Most serious in-flight injuries on commercial airliners come from CAT — usually to passengers who had unbuckled.",
  },
  {
    term: "catamaran",
    category: "transport",
    blurb:
      "A multi-hulled boat with two parallel hulls of equal size joined by a deck. The design — light, fast and very stable — is centuries old in South India and Polynesia; the name comes from the Tamil 'kattumaram' (tied logs).",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/de/Catamaran_sailboat_2008_PD_10.JPG",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Catamaran_sailboat_2008_PD_10.JPG",
  },
  {
    term: "category theory",
    category: "science",
    blurb:
      "A branch of pure mathematics that abstracts away the contents of structures and focuses on the arrows (morphisms) between them. Born from 1940s work by Eilenberg and Mac Lane, it underpins modern functional programming languages like Haskell.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Commutative_diagram_to_string_diagram.svg/960px-Commutative_diagram_to_string_diagram.svg.png",
    imageCredit: "Pintoch, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Commutative_diagram_to_string_diagram.svg",
  },
  {
    term: "catalogue",
    category: "language",
    blurb:
      "An ordered list — of library books, museum holdings or end-of-season sale items. The word reaches English via Latin 'catalogus' from Greek 'katalogos' (to count down). Nothing whiskered about it.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Schlagwortkatalog.jpg/960px-Schlagwortkatalog.jpg",
    imageCredit: "Dr. Marcus Gossler, CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Schlagwortkatalog.jpg",
  },
  {
    term: "catalyst",
    category: "science",
    blurb:
      "A substance that speeds up a chemical reaction without itself being used up. Industrial chemistry runs on them — from the platinum-rhodium in a car's catalytic converter to enzymes in your gut breaking down lunch.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Catalytic_converter_20230510.jpg/960px-Catalytic_converter_20230510.jpg",
    imageCredit: "Santeri Viinamäki, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Catalytic_converter_20230510.jpg",
  },
  {
    term: "cataract",
    category: "science",
    blurb:
      "A clouding of the eye's natural lens, the leading cause of treatable blindness worldwide. The word also means a steep waterfall — both from Greek 'katarrhaktes', something that rushes down.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Cataract_in_human_eye.png/960px-Cataract_in_human_eye.png",
    imageCredit: "Rakesh Ahuja, MD, CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cataract_in_human_eye.png",
  },
  {
    term: "catastrophe",
    category: "language",
    blurb:
      "A sudden and overwhelming disaster. In ancient Greek drama 'katastrophē' meant the decisive overturning at the end of a tragedy — the moment when everything finally falls apart.",
    isActuallyCat: false,
  },
  {
    term: "caterpillar (insect)",
    category: "animal",
    blurb:
      "The wriggly, leaf-munching larval stage of butterflies and moths. The English name comes from Old French 'chatepelose', literally 'hairy cat' — a folk-etymology born of fuzzy caterpillar coats.",
    isActuallyCat: false,
    fun_fact: "The fluffy 'fur' on many caterpillars isn't fur at all but stiff bristles called setae, sometimes loaded with irritant venom.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Spilosoma_canescens_caterpillar.jpg/960px-Spilosoma_canescens_caterpillar.jpg",
    imageCredit: "Toby Hudson, CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Spilosoma_canescens_caterpillar.jpg",
  },
  {
    term: "Schrödinger's cat",
    category: "science",
    blurb:
      "A thought experiment by Erwin Schrödinger in 1935 in which a cat sealed in a box with a randomly triggered poison vial is, in pure quantum terms, both alive and dead until someone opens the box and looks. Schrödinger meant it as a reductio ad absurdum; pop culture took it as a charming paradox.",
    isActuallyCat: true,
    fun_fact: "Schrödinger himself never owned a cat; the poor animal is purely a literary device.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Schrodingers_cat.svg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Schrodingers_cat.svg",
  },
  {
    term: "cat bond (catastrophe bond)",
    category: "finance",
    blurb:
      "A high-yield insurance-linked security. Investors get fat coupons; in return, if a defined disaster (hurricane, earthquake, pandemic) hits before the bond matures, they forfeit some or all of their principal to the issuing insurer.",
    isActuallyCat: false,
    fun_fact: "The cat-bond market quietly handles tens of billions of dollars; the World Bank issues them for developing countries facing earthquake risk.",
  },
  {
    term: "cat o' nine tails",
    category: "culture",
    blurb:
      "A whip with nine knotted leather thongs, used as ship-board punishment in the British Royal Navy. The scratches it left supposedly resembled cat claw marks — and 'no room to swing a cat' may refer to swinging this one, not a real one.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Cat-o-nine_tails%2C_United_Kingdom%2C_1700-1850_Wellcome_L0057128.jpg",
    imageCredit: "CC BY 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cat-o-nine_tails,_United_Kingdom,_1700-1850_Wellcome_L0057128.jpg",
  },
  {
    term: "cat burglar",
    category: "culture",
    blurb:
      "A thief who scales walls, balconies and rooftops with quiet, agile ease. The phrase entered British newspapers in the 1900s, comparing the climber's footwork to a house cat's silent scramble along a fence.",
    isActuallyCat: false,
  },
  {
    term: "catacombs",
    category: "culture",
    blurb:
      "Underground burial tunnels, most famously beneath Rome and Paris. The word comes from the Late Latin 'catacumbas', the name of the area near St Sebastian's tomb on the Appian Way — nothing to do with cats.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/58/Catacombs_of_Paris_%2828%29.JPG",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Catacombs_of_Paris_(28).JPG",
  },
  {
    term: "caterwaul",
    category: "language",
    blurb:
      "To make a long, harsh, wailing noise — usually a singer who can't, a baby who won't stop, or politicians on a bad day. The verb has been in English since the 1300s and really does come from the howling of cats on a fence at midnight.",
    isActuallyCat: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/The_Loud_Cat.jpg/960px-The_Loud_Cat.jpg",
    imageCredit: "Vic.sups, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:The_Loud_Cat.jpg",
  },
  {
    term: "cat-eye glasses",
    category: "culture",
    blurb:
      "Spectacles with frames that sweep upward at the outer corners, evoking a cat's upturned eyes. They became a 1950s fashion staple and have rebooted every decade since — Marilyn Monroe, Audrey Hepburn and a dozen indie revivals later.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/11/1950sGlasses_%28cropped%29.jpg",
    imageCredit: "Tom Oates, CC BY 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:1950sGlasses_(cropped).jpg",
  },
  {
    term: "cat's eye (road reflector)",
    category: "engineering",
    blurb:
      "The glass-bead reflector embedded in road surfaces, patented by Yorkshireman Percy Shaw in 1934 after a cat's eyes flashed back at him in his headlights on a misty night. They self-clean every time a tyre presses them.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Disused_cats-eye_-_geograph.org.uk_-_378509.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Disused_cats-eye_-_geograph.org.uk_-_378509.jpg",
  },
  {
    term: "cat's eye (gemstone)",
    category: "science",
    blurb:
      "A polished cabochon stone — most prized in chrysoberyl — that displays a single bright slit of light running across the dome. The optical effect, called chatoyancy (from the French chat), really does look like a cat's slit pupil.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Chrysoberyl_%28GeoDIL_number_-_38%29.jpg",
    imageCredit: "CC0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Chrysoberyl_(GeoDIL_number_-_38).jpg",
  },
  {
    term: "Jaguar (car brand)",
    category: "transport",
    blurb:
      "The British luxury sports-car maker, named after the largest cat in the Americas. The classic leaping-jaguar bonnet ornament was sculpted by Frederick Gordon Crosby in 1938 and is one of the most iconic hood ornaments in motoring history.",
    isActuallyCat: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Jaguar_E-Type_Series_1_3.8_Litre_1961.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Jaguar_E-Type_Series_1_3.8_Litre_1961.jpg",
  },
  {
    term: "Lynx (deodorant brand)",
    category: "culture",
    blurb:
      "The UK and Ireland name for the body-spray brand sold elsewhere as Axe. Both are owned by Unilever; the British 'Lynx' label dodged a 1980s trademark clash with French perfume house Axe.",
    isActuallyCat: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/UNILEVER_AXE_%28aka_LYNX%29_DEODORANT_CHINA_VERSION.jpg/960px-UNILEVER_AXE_%28aka_LYNX%29_DEODORANT_CHINA_VERSION.jpg",
    imageCredit: "Dinkun Chen, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:UNILEVER_AXE_(aka_LYNX)_DEODORANT_CHINA_VERSION.jpg",
  },
  {
    term: "Puma (animal & brand)",
    category: "culture",
    blurb:
      "Both the mountain lion (Puma concolor) — North America's largest wild cat — and the German sportswear company founded in 1948 by Rudolf Dassler, whose brother Adi founded Adidas next door. Their leaping-puma logo dates from 1968.",
    isActuallyCat: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Puma_%28Puma_concolor_concolor%29_female_Leona_Amarga_6.jpg/960px-Puma_%28Puma_concolor_concolor%29_female_Leona_Amarga_6.jpg",
    imageCredit: "Charles J. Sharp, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Puma_(Puma_concolor_concolor)_female_Leona_Amarga_6.jpg",
  },
  {
    term: "Hurricane categories (Cat 1–Cat 5)",
    category: "science",
    blurb:
      "The Saffir-Simpson Hurricane Wind Scale rates tropical cyclones from Category 1 (74–95 mph) up to Category 5 (157+ mph). 'Cat 4' and 'Cat 5' are shorthand familiar to anyone who's lived through a hurricane season.",
    isActuallyCat: false,
    fun_fact: "The original 1971 scale also factored in storm surge and pressure, but those were dropped in 2009 to keep the categories purely wind-based.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Hurricane_Mitch_with_a_central_pressure_of_906_mb_and_sustained_winds_of_195_mph_%282268-375%29.jpg/960px-Hurricane_Mitch_with_a_central_pressure_of_906_mb_and_sustained_winds_of_195_mph_%282268-375%29.jpg",
    imageCredit: "NOAA, Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Hurricane_Mitch_with_a_central_pressure_of_906_mb_and_sustained_winds_of_195_mph_(2268-375).jpg",
  },
  {
    term: "copycat",
    category: "language",
    blurb:
      "A lazy imitator — and in criminology, a 'copycat crime' is one that mimics another widely reported offence. The schoolyard insult dates to the 1880s, playing on how kittens learn by copying their mother.",
    isActuallyCat: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Two_kittens.jpg/960px-Two_kittens.jpg",
    imageCredit: "Revital Salomon, CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Two_kittens.jpg",
  },
  {
    term: "cat's cradle",
    category: "culture",
    blurb:
      "The children's string game in which a loop of yarn is passed between hands to build ever-changing geometric figures. Recorded under that name in England since the 1760s; Kurt Vonnegut borrowed it as the title of his 1963 novel.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Cats-cradle.svg/960px-Cats-cradle.svg.png",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cats-cradle.svg",
  },
  {
    term: "Sea Cat (catamaran ferry)",
    category: "transport",
    blurb:
      "The brand of high-speed wave-piercing catamaran ferries built by Australia's Incat shipyard from the 1990s. Sea Cats once raced across the English Channel and Irish Sea at over 40 knots, more than twice the speed of conventional ferries.",
    isActuallyCat: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Mersey_Cammel_Ferry_SeaCat.jpg/960px-Mersey_Cammel_Ferry_SeaCat.jpg",
    imageCredit: "Irate (Wikimedia Commons), CC BY 2.5",
    imageHref: "https://commons.wikimedia.org/wiki/File:Mersey_Cammel_Ferry_SeaCat.jpg",
  },
];
