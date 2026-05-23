// Curated cat-web directory — link-out only, NekoClub never republishes from
// these sites. Blurbs are original wording.

export type LinkCategory =
  | "health-authorities"
  | "adoption-rescue"
  | "communities"
  | "charities-conservation"
  | "shelter-livecams"
  | "creators"
  | "reference-encyclopedia"
  | "breed-registries"
  | "news-magazines"
  | "vet-tools";

export type CatLink = {
  name: string;
  url: string; // canonical URL, https
  blurb: string; // 1-2 original sentences in plain English describing what's there
  region?: string; // "US", "UK", "EU", "Global", etc. — default Global
  tags?: string[]; // 0-3 short tags
  trust: "official" | "reputable-nonprofit" | "reputable-community" | "creator";
};

export type LinkSection = {
  category: LinkCategory;
  title: string; // human-readable header
  emoji: string;
  intro: string; // 1 sentence intro
  links: CatLink[]; // 5-10 per section
};

export const CAT_LINKS: LinkSection[] = [
  {
    category: "health-authorities",
    title: "Health authorities",
    emoji: "🩺",
    intro:
      "University clinics, vet bodies and feline-medicine charities — the places to start when you need trustworthy answers.",
    links: [
      {
        name: "Cornell Feline Health Center",
        url: "https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center",
        blurb:
          "Cornell University's dedicated feline-medicine centre, with deep, plain-English articles and printable owner guides covering everything from kittenhood to senior care.",
        region: "US",
        tags: ["university", "evidence-based"],
        trust: "official",
      },
      {
        name: "International Cat Care (iCatCare)",
        url: "https://icatcare.org/",
        blurb:
          "A long-running UK charity that turns peer-reviewed feline research into readable advice for owners, fosters and vets.",
        region: "UK",
        tags: ["charity", "evidence-based"],
        trust: "reputable-nonprofit",
      },
      {
        name: "ASPCA — Cat Care",
        url: "https://www.aspca.org/pet-care/cat-care",
        blurb:
          "Practical owner guides from the American Society for the Prevention of Cruelty to Animals, covering nutrition, behaviour, grooming and common worries.",
        region: "US",
        tags: ["welfare", "owner-guides"],
        trust: "reputable-nonprofit",
      },
      {
        name: "AVMA — Pet Owner Resources",
        url: "https://www.avma.org/resources-tools/pet-owners/petcare",
        blurb:
          "The American Veterinary Medical Association's owner-facing hub — short articles on common health questions, vetted by the body that represents US vets.",
        region: "US",
        tags: ["veterinary", "official"],
        trust: "official",
      },
      {
        name: "VCA Hospitals — Cat Library",
        url: "https://vcahospitals.com/know-your-pet/cat",
        blurb:
          "A big, browsable library of vet-written articles on feline diseases, behaviour and routine care, from a major North American clinic chain.",
        region: "US",
        tags: ["veterinary", "library"],
        trust: "reputable-nonprofit",
      },
      {
        name: "WSAVA — Vaccination Guidelines",
        url: "https://wsava.org/",
        blurb:
          "The World Small Animal Veterinary Association publishes the international cat-and-dog vaccination guidelines your vet likely follows.",
        region: "Global",
        tags: ["vaccines", "guidelines"],
        trust: "official",
      },
      {
        name: "AAFP — Cat Friendly",
        url: "https://catfriendly.com/",
        blurb:
          "Owner-facing site from the American Association of Feline Practitioners with stress-free vet-visit tips and a directory of cat-friendly clinics.",
        region: "US",
        tags: ["veterinary", "vet-finder"],
        trust: "official",
      },
    ],
  },
  {
    category: "adoption-rescue",
    title: "Adoption & rescue",
    emoji: "🏡",
    intro:
      "Big, reputable networks for finding a cat to adopt — or supporting the rescues that take them in.",
    links: [
      {
        name: "Petfinder",
        url: "https://www.petfinder.com/",
        blurb:
          "The biggest adoptable-pet search in North America — filter by breed, age, location and special needs across thousands of shelters and rescues.",
        region: "US/CA/MX",
        tags: ["search", "shelters"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Adopt-a-Pet",
        url: "https://www.adoptapet.com/",
        blurb:
          "A free adoption search covering shelters and rescues across the US and Canada, with email alerts when a matching cat is listed.",
        region: "US/CA",
        tags: ["search", "shelters"],
        trust: "reputable-nonprofit",
      },
      {
        name: "RescueGroups.org",
        url: "https://rescuegroups.org/",
        blurb:
          "Adoption listings plus the back-office software many small rescues use to manage their cats — a useful place to find lesser-known groups near you.",
        region: "US",
        tags: ["search", "rescues"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Best Friends Animal Society",
        url: "https://bestfriends.org/",
        blurb:
          "A US no-kill movement with a giant Utah sanctuary, city adoption centres and a national campaign to end shelter euthanasia.",
        region: "US",
        tags: ["no-kill", "sanctuary"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Battersea",
        url: "https://www.battersea.org.uk/",
        blurb:
          "London's historic dogs-and-cats home — adoption, behaviour advice and a friendly rehoming service across England.",
        region: "UK",
        tags: ["rehoming", "advice"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Cats Protection",
        url: "https://www.cats.org.uk/",
        blurb:
          "The UK's largest cat-only charity, with hundreds of volunteer-run branches that take in, neuter and rehome cats nationwide.",
        region: "UK",
        tags: ["charity", "rehoming"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Blue Cross",
        url: "https://www.bluecross.org.uk/",
        blurb:
          "A UK pet charity offering rehoming, pet bereavement support and free behaviour and welfare advice for cat owners.",
        region: "UK",
        tags: ["charity", "rehoming"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Alley Cat Allies",
        url: "https://www.alleycat.org/",
        blurb:
          "A US advocacy group focused on community cats and trap-neuter-return, with practical guides for caretakers of outdoor colonies.",
        region: "US",
        tags: ["TNR", "community-cats"],
        trust: "reputable-nonprofit",
      },
    ],
  },
  {
    category: "communities",
    title: "Communities",
    emoji: "💬",
    intro:
      "Forums and subreddits where cat people swap advice, photos and the occasional very specific cat genre.",
    links: [
      {
        name: "TheCatSite",
        url: "https://thecatsite.com/",
        blurb:
          "One of the web's oldest cat-only forums — active threads on health, behaviour, breeds and a long-running 'show us your cat' culture.",
        region: "Global",
        tags: ["forum", "advice"],
        trust: "reputable-community",
      },
      {
        name: "r/cats",
        url: "https://www.reddit.com/r/cats/",
        blurb:
          "Reddit's flagship cat community — millions of subscribers posting daily snapshots, stories and the occasional 'is this normal?' question.",
        region: "Global",
        tags: ["reddit", "photos"],
        trust: "reputable-community",
      },
      {
        name: "r/CatsStandingUpStraight",
        url: "https://www.reddit.com/r/CatsStandingUpStraight/",
        blurb:
          "A single-purpose subreddit dedicated to photos of cats caught in their best meerkat impression.",
        region: "Global",
        tags: ["reddit", "niche"],
        trust: "reputable-community",
      },
      {
        name: "r/IllegallySmolCats",
        url: "https://www.reddit.com/r/IllegallySmolCats/",
        blurb:
          "Kittens and pocket-sized adults so unreasonably tiny the sub had to add 'illegal' to its name.",
        region: "Global",
        tags: ["reddit", "kittens"],
        trust: "reputable-community",
      },
      {
        name: "r/SupermodelCats",
        url: "https://www.reddit.com/r/SupermodelCats/",
        blurb:
          "Studio-quality cat portraits and impossibly photogenic candids — the runway of the cat internet.",
        region: "Global",
        tags: ["reddit", "photos"],
        trust: "reputable-community",
      },
      {
        name: "r/AnimalsBeingDerps",
        url: "https://www.reddit.com/r/AnimalsBeingDerps/",
        blurb:
          "Not cat-only, but cats supply most of the front page — a steady drip of brain-empty animal antics.",
        region: "Global",
        tags: ["reddit", "humour"],
        trust: "reputable-community",
      },
      {
        name: "Modern Cat Community",
        url: "https://moderncat.com/",
        blurb:
          "The Modern Cat magazine site doubles as a community hub, with comments, contests and reader photo galleries.",
        region: "Global",
        tags: ["magazine", "community"],
        trust: "reputable-community",
      },
    ],
  },
  {
    category: "charities-conservation",
    title: "Charities & wild-cat conservation",
    emoji: "🐅",
    intro:
      "Groups protecting wild cats and improving life for domestic ones — worth a follow, a share, or a donation.",
    links: [
      {
        name: "Panthera",
        url: "https://panthera.org/",
        blurb:
          "The global conservation organisation focused entirely on the world's 40 wild cat species — from snow leopards to tiny rusty-spotted cats.",
        region: "Global",
        tags: ["wild-cats", "conservation"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Snow Leopard Trust",
        url: "https://snowleopard.org/",
        blurb:
          "Long-running field organisation working with herder communities across Central Asia to protect snow leopards and their high-mountain habitat.",
        region: "Asia",
        tags: ["snow-leopard", "conservation"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Cheetah Conservation Fund",
        url: "https://cheetah.org/",
        blurb:
          "Namibia-based research and field charity dedicated to saving cheetahs from extinction in the wild, with livestock-guarding-dog programmes and education.",
        region: "Africa",
        tags: ["cheetah", "conservation"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Big Cat Rescue",
        url: "https://bigcatrescue.org/",
        blurb:
          "Florida sanctuary for tigers, lions and smaller exotic cats rescued from the pet and entertainment trades — also campaigns against private big-cat ownership in the US.",
        region: "US",
        tags: ["sanctuary", "advocacy"],
        trust: "reputable-nonprofit",
      },
      {
        name: "IFAW — Cats",
        url: "https://www.ifaw.org/animals/cats",
        blurb:
          "The International Fund for Animal Welfare's cat hub, covering both domestic-cat welfare and wild-cat conservation projects around the world.",
        region: "Global",
        tags: ["welfare", "wild-cats"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Wildlife SOS",
        url: "https://wildlifesos.org/",
        blurb:
          "Indian conservation charity best known for its bear and elephant work but also rescues leopards and supports human-leopard coexistence around cities.",
        region: "India",
        tags: ["leopard", "rescue"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Born Free Foundation",
        url: "https://www.bornfree.org.uk/",
        blurb:
          "UK-based charity opposing the keeping of wild cats in captivity and supporting in-situ projects for lions, tigers and leopards.",
        region: "UK",
        tags: ["wild-cats", "anti-captivity"],
        trust: "reputable-nonprofit",
      },
    ],
  },
  {
    category: "shelter-livecams",
    title: "Shelter livecams",
    emoji: "📹",
    intro:
      "Round-the-clock streams from foster homes and kitten nurseries — productivity destroyers, in the best way.",
    links: [
      {
        name: "TinyKittens",
        url: "https://www.tinykittens.com/",
        blurb:
          "A Vancouver-Island rescue famous for its 24/7 foster-room livestreams of neonatal kittens and feral mums — narrated by a deeply invested chat community.",
        region: "Canada",
        tags: ["foster", "kittens"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Kitten Academy",
        url: "https://www.youtube.com/@KittenAcademy",
        blurb:
          "A long-running YouTube live channel from a New Hampshire foster home, streaming a fresh litter of adoptable kittens almost continuously.",
        region: "US",
        tags: ["youtube-live", "foster"],
        trust: "creator",
      },
      {
        name: "TinyKittens — YouTube",
        url: "https://www.youtube.com/@TinyKittens",
        blurb:
          "TinyKittens' YouTube home with archived live broadcasts, intake stories and kitten growth montages.",
        region: "Canada",
        tags: ["youtube-live", "foster"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Cat Town (Oakland)",
        url: "https://www.cattownoakland.org/",
        blurb:
          "The pioneering US cat café and adoption space for shy and senior shelter cats, with regular video updates of its resident felines.",
        region: "US",
        tags: ["adoption", "shy-cats"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Cat Town — YouTube",
        url: "https://www.youtube.com/@cattownoakland",
        blurb:
          "Cat Town's video channel — slice-of-life clips from the Oakland café and tips for socialising under-the-radar shelter cats.",
        region: "US",
        tags: ["youtube", "rescue"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Foster Kittens",
        url: "https://www.youtube.com/@FosterKittens",
        blurb:
          "Compilation channel of nursery-cam highlights from various US fosters — a low-stakes way to watch kittens grow up at 2x speed.",
        region: "US",
        tags: ["youtube", "kittens"],
        trust: "creator",
      },
    ],
  },
  {
    category: "creators",
    title: "Creators & personalities",
    emoji: "🎙️",
    intro:
      "Behaviourists, foster carers and cat-content veterans whose work is consistently worth your time.",
    links: [
      {
        name: "Cole & Marmalade",
        url: "https://coleandmarmalade.com/",
        blurb:
          "A black cat and an orange cat with a giant following — their site mixes lighthearted videos with welfare campaigns and adoption-themed merch.",
        region: "US",
        tags: ["youtube", "welfare"],
        trust: "creator",
      },
      {
        name: "Jackson Galaxy",
        url: "https://www.jacksongalaxy.com/",
        blurb:
          "The 'My Cat from Hell' host's home base for behaviour videos, his Cat Mojo philosophy and products designed around natural feline instincts.",
        region: "US",
        tags: ["behaviour", "training"],
        trust: "creator",
      },
      {
        name: "Kitten Lady (Hannah Shaw)",
        url: "https://www.kittenlady.org/",
        blurb:
          "A neonatal-kitten rescuer and educator whose tutorials are the de-facto reference for bottle-feeding and fostering tiny kittens.",
        region: "US",
        tags: ["neonatal", "fostering"],
        trust: "creator",
      },
      {
        name: "The Tiniest Tiger",
        url: "https://conservationcubclub.com/",
        blurb:
          "Joanne McGonagle's long-running blog connecting house-cat life to big-cat conservation — now under the Conservation Cub Club umbrella.",
        region: "US",
        tags: ["blog", "conservation"],
        trust: "creator",
      },
      {
        name: "Modern Cat magazine",
        url: "https://moderncat.com/",
        blurb:
          "A glossy lifestyle magazine for cat owners, with breed profiles, product reviews and pieces on welfare and design.",
        region: "Global",
        tags: ["magazine", "lifestyle"],
        trust: "creator",
      },
      {
        name: "Catster",
        url: "https://www.catster.com/",
        blurb:
          "A long-running general-interest cat magazine site covering breeds, health, behaviour and human-interest stories.",
        region: "Global",
        tags: ["magazine", "general"],
        trust: "creator",
      },
      {
        name: "Two Crazy Cat Ladies",
        url: "https://twocrazycatladies.com/",
        blurb:
          "Two US holistic cat-care advocates whose site mixes natural-health articles with a curated shop and a podcast.",
        region: "US",
        tags: ["holistic", "podcast"],
        trust: "creator",
      },
    ],
  },
  {
    category: "reference-encyclopedia",
    title: "Reference & encyclopedia",
    emoji: "📚",
    intro:
      "The places to start when you want sourced facts, free photos or a deep rabbit-hole on a specific cat topic.",
    links: [
      {
        name: "Wikipedia — Cat",
        url: "https://en.wikipedia.org/wiki/Cat",
        blurb:
          "The cornerstone Wikipedia article on the domestic cat, with hundreds of cited references — a useful jumping-off point for almost any cat question.",
        region: "Global",
        tags: ["encyclopedia", "domestic-cat"],
        trust: "reputable-community",
      },
      {
        name: "Wikipedia — List of cat breeds",
        url: "https://en.wikipedia.org/wiki/List_of_cat_breeds",
        blurb:
          "A maintained, sourced index of recognised and historic breeds with origin notes and links to each breed's own article.",
        region: "Global",
        tags: ["breeds", "list"],
        trust: "reputable-community",
      },
      {
        name: "Wikipedia — Felidae",
        url: "https://en.wikipedia.org/wiki/Felidae",
        blurb:
          "The big-picture article on the cat family — every species from house cats to tigers, with phylogeny and evolutionary background.",
        region: "Global",
        tags: ["wild-cats", "taxonomy"],
        trust: "reputable-community",
      },
      {
        name: "Wikimedia Commons — Cats",
        url: "https://commons.wikimedia.org/wiki/Category:Cats",
        blurb:
          "Tens of thousands of freely-licensed cat photos, illustrations and videos you can reuse with attribution.",
        region: "Global",
        tags: ["photos", "creative-commons"],
        trust: "reputable-community",
      },
      {
        name: "Encyclopaedia Britannica — Cat",
        url: "https://www.britannica.com/animal/cat",
        blurb:
          "Britannica's editor-reviewed overview of the domestic cat — shorter than Wikipedia but with the editorial guardrails of a traditional encyclopaedia.",
        region: "Global",
        tags: ["encyclopedia", "edited"],
        trust: "official",
      },
      {
        name: "Smithsonian's National Zoo — Animals",
        url: "https://nationalzoo.si.edu/animals",
        blurb:
          "Species profiles from the Smithsonian's National Zoo and Conservation Biology Institute, including lions, tigers, cheetahs and small wild cats.",
        region: "US",
        tags: ["wild-cats", "zoo"],
        trust: "official",
      },
      {
        name: "IUCN Red List",
        url: "https://www.iucnredlist.org/",
        blurb:
          "The global authority on species conservation status — search any wild cat (lion, snow leopard, fishing cat) for the latest threat assessment.",
        region: "Global",
        tags: ["conservation", "wild-cats"],
        trust: "official",
      },
    ],
  },
  {
    category: "breed-registries",
    title: "Breed registries",
    emoji: "📜",
    intro:
      "The bodies that set breed standards and register pedigrees — the right places to verify what an ethical breeder is claiming.",
    links: [
      {
        name: "CFA",
        url: "https://cfa.org/",
        blurb:
          "The Cat Fanciers' Association — the largest pedigreed-cat registry in North America, with breed standards, show schedules and an ethics policy for breeders.",
        region: "US",
        tags: ["registry", "shows"],
        trust: "official",
      },
      {
        name: "TICA",
        url: "https://tica.org/",
        blurb:
          "The International Cat Association — a global registry that recognises a broader set of breeds (including hybrids like the Bengal) than CFA.",
        region: "Global",
        tags: ["registry", "international"],
        trust: "official",
      },
      {
        name: "FIFe",
        url: "https://fifeweb.org/",
        blurb:
          "Fédération Internationale Féline — the European umbrella that brings together national cat clubs across more than forty countries.",
        region: "EU",
        tags: ["registry", "europe"],
        trust: "official",
      },
      {
        name: "GCCF",
        url: "https://www.gccfcats.org/",
        blurb:
          "The Governing Council of the Cat Fancy — the UK's main pedigree registry and show body, founded in 1910.",
        region: "UK",
        tags: ["registry", "uk"],
        trust: "official",
      },
      {
        name: "World Cat Federation",
        url: "https://wcf.de/",
        blurb:
          "Germany-based international federation that registers pedigrees and licenses shows across dozens of member clubs worldwide.",
        region: "Global",
        tags: ["registry", "international"],
        trust: "official",
      },
      {
        name: "ACFA",
        url: "https://acfacat.com/",
        blurb:
          "The American Cat Fanciers Association — a smaller but long-established US registry that recognises both pedigreed and household-pet cats at shows.",
        region: "US",
        tags: ["registry", "shows"],
        trust: "official",
      },
    ],
  },
  {
    category: "news-magazines",
    title: "News & magazines",
    emoji: "📰",
    intro:
      "Where to read the latest cat features, viral stories and breed-and-care advice — with a quick honesty note on tone.",
    links: [
      {
        name: "Catster",
        url: "https://www.catster.com/",
        blurb:
          "Long-running general-interest cat magazine site with breed profiles, behaviour pieces and reader stories.",
        region: "Global",
        tags: ["magazine", "general"],
        trust: "reputable-community",
      },
      {
        name: "Modern Cat",
        url: "https://moderncat.com/",
        blurb:
          "A glossy lifestyle title for cat owners — design-led, with feature-length pieces on welfare, breeds and product picks.",
        region: "Global",
        tags: ["magazine", "lifestyle"],
        trust: "reputable-community",
      },
      {
        name: "Your Cat",
        url: "https://www.yourcat.co.uk/",
        blurb:
          "The UK's best-known consumer cat magazine, with vet-written health columns and reader Q&As.",
        region: "UK",
        tags: ["magazine", "uk"],
        trust: "reputable-community",
      },
      {
        name: "I Heart Cats",
        url: "https://iheartcats.com/",
        blurb:
          "A high-volume cat-news and lifestyle site — more entertainment than journalism, but a good pulse of what's going viral in the cat world.",
        region: "Global",
        tags: ["viral", "entertainment"],
        trust: "reputable-community",
      },
      {
        name: "The Dodo",
        url: "https://www.thedodo.com/",
        blurb:
          "A pet-focused storytelling site whose cat videos and rescue features regularly go viral; lean into it for feel-good rather than hard news.",
        region: "Global",
        tags: ["viral", "rescue"],
        trust: "reputable-community",
      },
      {
        name: "Animal Planet",
        url: "https://www.animalplanet.com/",
        blurb:
          "Discovery's cable-network site, with show clips and articles spanning house cats, big cats and the inevitable 'My Cat from Hell' archive.",
        region: "US",
        tags: ["tv", "general"],
        trust: "reputable-community",
      },
    ],
  },
  {
    category: "vet-tools",
    title: "Vet tools & emergency",
    emoji: "⚕️",
    intro:
      "Practical tools — clinic finders, poison-control lines and insurance comparisons — for the moments you actually need them.",
    links: [
      {
        name: "AAFP Cat Friendly Practice finder",
        url: "https://catfriendly.com/",
        blurb:
          "Search the American Association of Feline Practitioners' directory for clinics certified to handle cats with low-stress, feline-specific protocols.",
        region: "US",
        tags: ["vet-finder", "low-stress"],
        trust: "official",
      },
      {
        name: "ASPCA Animal Poison Control",
        url: "https://www.aspca.org/pet-care/aspca-poison-control",
        blurb:
          "24/7 US poison hotline at 1-888-426-4435 (a per-case fee may apply) — plus searchable lists of toxic plants, foods and household chemicals.",
        region: "US",
        tags: ["emergency", "poison"],
        trust: "official",
      },
      {
        name: "Banfield Pet Hospital",
        url: "https://www.banfield.com/",
        blurb:
          "A large US clinic network with locations inside many PetSmart stores; their site has owner-facing health articles and an appointment finder.",
        region: "US",
        tags: ["clinics", "chain"],
        trust: "reputable-nonprofit",
      },
      {
        name: "The Cat Hospital",
        url: "https://www.thecathospital.com/",
        blurb:
          "A long-established cats-only practice whose public-facing site doubles as a feline-medicine library, written by vets who only see cats.",
        region: "US",
        tags: ["clinic", "library"],
        trust: "reputable-nonprofit",
      },
      {
        name: "Pet Insurance Review",
        url: "https://www.petinsurancereview.com/",
        blurb:
          "An independent comparison and reviews site for pet insurance — useful for sanity-checking what real policyholders actually claimed.",
        region: "US",
        tags: ["insurance", "comparison"],
        trust: "reputable-community",
      },
      {
        name: "ASPCApro",
        url: "https://www.aspcapro.org/",
        blurb:
          "The ASPCA's resource hub for veterinary and shelter professionals — surprisingly useful for owners who want to read the same guidance vets do.",
        region: "US",
        tags: ["professional", "shelter-medicine"],
        trust: "reputable-nonprofit",
      },
    ],
  },
];
