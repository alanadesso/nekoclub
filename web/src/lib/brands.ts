// Curated showcase of cool cat-named / cat-themed brands for the /brands page.
//
// - Original wording only. Affiliate / commission / network details are paraphrased
//   from the affiliate-marketing research in
//   docs/compass_artifact_wf-ba5d9a5f-5db2-4384-aba8-8f7edf97aeab_text_markdown.md
//   — never copied verbatim. Numbers (rates, cookie windows) come from that file
//   and may be regional or out of date; verify in the network dashboard after sign-up.
// - Outbound links to merchants are intended to carry rel="sponsored nofollow"
//   on render (set by the linking component, not by this data).
// - Images are freely-licensed Wikimedia Commons content only (PD / CC), verified
//   via the Commons API. Text-only fallback (no image) is fine — better than a
//   broken / non-free file.

export type BrandCategory =
  | "footwear-fashion"
  | "jewelry-accessories"
  | "characters-licensed"
  | "autos-aviation"
  | "tech-industrial"
  | "lifestyle-cat-parent"
  | "drinks-food"
  | "conservation-nonprofit";

export type BrandStatus =
  | "live-affiliate"
  | "no-affiliate"
  | "indirect-via-amazon-etc"
  | "donation-only";

export type Brand = {
  slug: string;
  name: string;
  category: BrandCategory;
  /** One short original line — what they make and the cat connection. */
  tagline: string;
  /** 2-3 original sentences with more detail. */
  blurb: string;
  /** Official site. */
  url: string;
  affiliate_status: BrandStatus;
  /** e.g. ["CJ Affiliate", "Awin", "Skimlinks"] */
  affiliate_networks?: string[];
  /** 1 line paraphrasing commission / cookie if known. */
  affiliate_notes?: string;
  /** e.g. "Global", "US/UK", "EU/Nordics", "UK", "Japan". */
  region?: string;
  /** Verified Wikimedia Commons URL (PD / CC). Omit if no free image exists. */
  image?: string;
  /** Licence short name, e.g. "CC BY-SA 3.0" or "Public domain". */
  imageCredit?: string;
  /** Commons file page (full attribution + licence). */
  imageHref?: string;
};

export const BRAND_CATEGORIES: Record<
  BrandCategory,
  { label: string; emoji: string; intro: string }
> = {
  "footwear-fashion": {
    label: "Footwear & fashion",
    emoji: "👟",
    intro:
      "Sneakers, boots and apparel from brands whose name or logo nods to a cat.",
  },
  "jewelry-accessories": {
    label: "Jewelry & accessories",
    emoji: "💍",
    intro: "Fine jewelry, socks and accessories with a feline streak.",
  },
  "characters-licensed": {
    label: "Characters & licensed",
    emoji: "🎀",
    intro:
      "Famous cat characters — from Hello Kitty to Pusheen to Grumpy Cat — and the brands behind them.",
  },
  "autos-aviation": {
    label: "Autos & aviation",
    emoji: "🚗",
    intro: "Cars and machines that wear a big-cat emblem with pride.",
  },
  "tech-industrial": {
    label: "Tech & industrial",
    emoji: "🚧",
    intro:
      "The serious end of the cat-name world: heavy machinery and industry icons.",
  },
  "lifestyle-cat-parent": {
    label: "Lifestyle & cat-parent gear",
    emoji: "🐾",
    intro:
      "Products and services aimed at the people who actually live with cats.",
  },
  "drinks-food": {
    label: "Drinks & food",
    emoji: "🍺",
    intro: "Beverages, food and household brands with a cat-themed name.",
  },
  "conservation-nonprofit": {
    label: "Conservation & nonprofit",
    emoji: "🌍",
    intro:
      "Organisations protecting cats — from the domestic shelter scene to the world's wild big cats.",
  },
};

export const BRANDS: Brand[] = [
  // ───────── Footwear & fashion ─────────
  {
    slug: "puma",
    name: "PUMA",
    category: "footwear-fashion",
    tagline: "Leaping-puma sportswear, footwear and lifestyle apparel.",
    blurb:
      "One of the world's biggest athletic brands — and the most accessible cat-named affiliate program by a wide margin. PUMA's own pages point publishers at CJ Affiliate, with strong global reach across the US, UK and continental Europe.",
    url: "https://us.puma.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["CJ Affiliate", "Awin (Brazil only)"],
    affiliate_notes:
      "Tiered 2-10% (≈5% base, up to 10% top tier); 30-day cookie in UK/EU, 14 days in the US.",
    region: "Global",
  },
  {
    slug: "cat-footwear",
    name: "CAT Footwear",
    category: "footwear-fashion",
    tagline: "Caterpillar-branded work boots, lifestyle sneakers and workwear.",
    blurb:
      "Run by Wolverine Worldwide under licence from Caterpillar Inc. — the rugged lifestyle side of the CAT name. Active on Adtraction (EU/Nordics) and Awin (the 'Shop Caterpillar' UK merchant); FlexOffers lists a US storefront too.",
    url: "https://www.catfootwear.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["Adtraction", "Awin", "FlexOffers"],
    affiliate_notes:
      "Legacy terms ~8-12% with a 60-day cookie; manual approval, no PPC or voucher codes.",
    region: "Global (EU + US + UK)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/7a/Applying_mink_oil_to_leather_work_boots.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Applying_mink_oil_to_leather_work_boots.jpg",
  },
  {
    slug: "cat-workwear-direct",
    name: "CAT Workwear (cat-workwear-direct.co.uk)",
    category: "footwear-fashion",
    tagline: "UK retailer carrying the Caterpillar workwear catalogue.",
    blurb:
      "Smaller UK-focused storefront for CAT-branded workwear and accessories, separate from the main CAT Footwear program. Runs its own in-house publisher program with a modest, flat commission.",
    url: "https://www.cat-workwear-direct.co.uk/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["In-house"],
    affiliate_notes: "About 5% per sale; cookie length not publicly stated.",
    region: "UK (ships EU)",
  },
  {
    slug: "tabbisocks",
    name: "Tabbisocks",
    category: "footwear-fashion",
    tagline: "Made-in-Japan novelty socks and tights including tabby-cat designs.",
    blurb:
      "Independent Japanese sock label with playful animal patterns, including the tabby-cat collection that gives them their name. Their publisher program is application-only and code-based — no traditional cookie window.",
    url: "https://www.tabbisocks.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: ["In-house (ambassador / coupon)", "Amazon Associates"],
    affiliate_notes:
      "≈10% via personal coupon code; selective approval, audience gets 20% off.",
    region: "Global",
  },
  {
    slug: "catimini",
    name: "Catimini",
    category: "footwear-fashion",
    tagline: "French heritage label for colourful children's fashion.",
    blurb:
      "Long-running Paris kidswear brand with a cat-themed name and signature graphic prints. No public affiliate program — residual commissions are only available via aggregators like ShopStyle/Rakuten cash-back.",
    url: "https://www.catimini.com/",
    affiliate_status: "no-affiliate",
    affiliate_networks: ["ShopStyle / Rakuten cash-back (indirect)"],
    affiliate_notes:
      "No direct merchant program; cash-back via ShopStyle/Rakuten only.",
    region: "EU",
  },
  {
    slug: "cougar-boots",
    name: "Cougar Boots",
    category: "footwear-fashion",
    tagline: "Canadian winter and rain boots with a big-cat name.",
    blurb:
      "Heritage Canadian footwear brand best known for waterproof winter boots and rainwear. Sold widely on Amazon and via department stores, so the realistic affiliate route is Amazon Associates rather than a direct program.",
    url: "https://www.cougarshoes.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: ["Amazon Associates"],
    affiliate_notes:
      "No public direct program; monetise via Amazon (≈3-4% Amazon Fashion, 24h cookie on whole cart).",
    region: "North America",
  },
  {
    slug: "kitten-damour",
    name: "Kitten D'Amour",
    category: "footwear-fashion",
    tagline: "Australian retro pin-up and tea-party fashion label.",
    blurb:
      "Brisbane-based vintage-inspired womenswear brand with a passionate Kittens fan community. The brand runs a customer loyalty / rewards scheme but no affiliate program for content creators.",
    url: "https://kittendamour.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "Customer loyalty / rewards only — no commission for publishers.",
    region: "Australia / Global ship",
  },

  // ───────── Jewelry & accessories ─────────
  {
    slug: "catbird",
    name: "Catbird",
    category: "jewelry-accessories",
    tagline:
      "Brooklyn fine-jewelry studio for engagement rings and stacking gold.",
    blurb:
      "Cult Brooklyn jeweller known for tiny gold rings, recycled-diamond engagement pieces and a loyal Instagram following. Hosted on Rakuten Advertising (and via Skimlinks); commission rate is publicly disputed, so test before scaling.",
    url: "https://www.catbirdnyc.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["Rakuten Advertising", "Skimlinks"],
    affiliate_notes:
      "Cited as ~1% (Rakuten/LinkClicky) to ~8% (AffTank); 30-day cookie; very high AOV.",
    region: "Global (ships internationally)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/43/Gold_and_diamond_engagement_ring.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Gold_and_diamond_engagement_ring.jpg",
  },
  {
    slug: "catawiki",
    name: "Catawiki",
    category: "jewelry-accessories",
    tagline: "European online auction marketplace named 'cat-a-wiki'.",
    blurb:
      "Amsterdam-based curated auction site for collectibles, watches, jewellery and art — every lot vetted by an in-house expert. Their publisher program runs via partner networks rather than direct sign-up.",
    url: "https://www.catawiki.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["Awin", "TradeDoubler (regional)"],
    affiliate_notes:
      "CPA-style payouts via partner networks; rates vary by territory and category.",
    region: "EU / Global",
  },

  // ───────── Characters & licensed ─────────
  {
    slug: "sanrio-hello-kitty",
    name: "Sanrio / Hello Kitty",
    category: "characters-licensed",
    tagline: "Home of Hello Kitty, My Melody, Aggretsuko, Kuromi and friends.",
    blurb:
      "The Tokyo licensing empire behind some of the most recognisable cat (and cat-adjacent) characters in the world. Sanrio.com's direct program was historically on FlexOffers but is currently inactive — best monetised via Amazon in 2026.",
    url: "https://www.sanrio.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: ["Amazon Associates", "FlexOffers (historical)"],
    affiliate_notes:
      "Direct program shown as 'not currently offering' on FlexOffers; Amazon is the reliable route.",
    region: "Global",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/8d/At_Kyoto_2024_316_-_Hello_Kitty_Haruka_at_Kyoto_Station.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:At_Kyoto_2024_316_-_Hello_Kitty_Haruka_at_Kyoto_Station.jpg",
  },
  {
    slug: "pusheen",
    name: "Pusheen",
    category: "characters-licensed",
    tagline:
      "The chubby tabby cartoon cat by Claire Belton and Andrew Duff.",
    blurb:
      "The plush, the GIFs, the Sanrio-collab stickers — Pusheen has become one of the web's most enduring cat characters. The official shop has no affiliate program, but the Pusheen Box subscription (run by licensee CultureFly) does accept publishers.",
    url: "https://pusheen.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: ["CultureFly / Pusheen Box (in-house)", "Amazon Associates"],
    affiliate_notes:
      "shop.pusheen.com has no affiliate; Pusheen Box accepts applicants; otherwise route via Amazon.",
    region: "Global (Pusheen Box US/CA primary)",
  },
  {
    slug: "grumpy-cat",
    name: "Grumpy Cat",
    category: "characters-licensed",
    tagline: "The permanently unimpressed face that became a meme empire.",
    blurb:
      "Grumpy Cat (Tardar Sauce) became one of the internet's biggest cat memes and built a substantial licensed-merch business. No central affiliate program exists — promote via Amazon, Zazzle or BoxLunch, all of which carry official Grumpy Cat goods.",
    url: "https://www.grumpycats.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: [
      "Amazon Associates",
      "Zazzle Associates",
      "Redbubble (Impact)",
      "BoxLunch (Impact)",
    ],
    affiliate_notes:
      "Zazzle pays a flat ~15% with a 45-day cookie; Redbubble up to 2%.",
    region: "Global",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/dc/Grumpy_Cat_%2814556024763%29_%28cropped%29.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Grumpy_Cat_(14556024763)_(cropped).jpg",
  },
  {
    slug: "sanrio-puroland",
    name: "Sanrio Puroland",
    category: "characters-licensed",
    tagline: "The Hello Kitty indoor theme park in Tama, Tokyo.",
    blurb:
      "An entire indoor park devoted to Sanrio's cat characters and friends — shows, parades, themed restaurants and rideable attractions. Tourism only: no affiliate program, but a destination tab makes the /brands page feel less commerce-only.",
    url: "https://en.puroland.jp/",
    affiliate_status: "no-affiliate",
    affiliate_notes: "Tourism / experience — no publisher commission scheme.",
    region: "Japan",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/e/ee/2024_Sanrio_Puroland_%281%29.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:2024_Sanrio_Puroland_(1).jpg",
  },

  // ───────── Autos & aviation ─────────
  {
    slug: "jaguar",
    name: "Jaguar",
    category: "autos-aviation",
    tagline: "British luxury carmaker with a leaping big-cat mascot.",
    blurb:
      "From the original XK and E-Type to the modern XF and electric I-PACE, the Jaguar leaper is one of the most iconic cat emblems in industrial design. No consumer affiliate program — dealer-led sales only.",
    url: "https://www.jaguar.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes: "Automotive dealer-led; no consumer publisher program.",
    region: "Global",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b9/Jaguar_XJ-S_%2836526072550%29.jpg",
    imageCredit: "CC BY 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Jaguar_XJ-S_(36526072550).jpg",
  },
  {
    slug: "mercury-cougar",
    name: "Mercury Cougar",
    category: "autos-aviation",
    tagline:
      "Discontinued American muscle / personal-luxury car with a leaping-cougar badge.",
    blurb:
      "Produced by Ford's now-shuttered Mercury division from 1967 to 2002 in coupé, convertible and sedan guises — the early Cougars are bona fide muscle-car icons. Of historical interest only: no affiliate, no current dealer network.",
    url: "https://en.wikipedia.org/wiki/Mercury_Cougar",
    affiliate_status: "no-affiliate",
    affiliate_notes: "Discontinued model — collector market only.",
    region: "Historical (USA)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Mercury_Cougar_1969_%2815187899973%29.jpg",
    imageCredit: "CC BY 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Mercury_Cougar_1969_(15187899973).jpg",
  },

  // ───────── Tech & industrial ─────────
  {
    slug: "caterpillar-inc",
    name: "Caterpillar Inc.",
    category: "tech-industrial",
    tagline:
      "The yellow-and-black heavy-machinery giant whose CAT logo is everywhere on construction sites.",
    blurb:
      "The original 'Cat' — bulldozers, excavators, mining trucks and diesel engines used worldwide. There's no consumer affiliate program for the industrial side of Caterpillar; the publisher opportunity lives entirely on the licensed CAT Footwear / Workwear catalogues.",
    url: "https://www.caterpillar.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "Industrial B2B only; publisher revenue is via the licensed CAT Footwear program.",
    region: "Global",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/d8/Caterpillar_330_excavator_on_a_pile_of_dirt.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Caterpillar_330_excavator_on_a_pile_of_dirt.jpg",
  },

  // ───────── Lifestyle & cat-parent gear ─────────
  {
    slug: "litter-robot",
    name: "Litter-Robot (Whisker)",
    category: "lifestyle-cat-parent",
    tagline:
      "Self-cleaning robotic litter boxes — never scoop again.",
    blurb:
      "Made by Whisker (formerly AutoPets), the Litter-Robot is the category-defining automated litter box, plus connected feeders and water fountains. They run their own affiliate program via Impact, which historically pays a solid rate on a high-AOV product.",
    url: "https://www.litter-robot.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["Impact"],
    affiliate_notes:
      "Confirm rate + cookie in the Impact dashboard after sign-up; high AOV (>$500 units).",
    region: "US / CA / EU",
  },
  {
    slug: "chewy",
    name: "Chewy",
    category: "lifestyle-cat-parent",
    tagline: "Big US online pet retailer — food, litter, meds, toys.",
    blurb:
      "One of the largest online pet stores in the US, with very high customer retention through autoship. Hosted on Partnerize / Impact-style enterprise tracking — competitive rates, but US traffic only.",
    url: "https://www.chewy.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["Partnerize"],
    affiliate_notes:
      "Best on first-order conversions; verify exact commission in Partnerize after approval.",
    region: "US",
  },
  {
    slug: "petsmart",
    name: "PetSmart",
    category: "lifestyle-cat-parent",
    tagline: "US/Canada big-box pet retailer with online + in-store stock.",
    blurb:
      "Multi-channel pet retailer with grooming, vet services and a huge consumables business. Hosted on CJ Affiliate, with broad publisher acceptance.",
    url: "https://www.petsmart.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["CJ Affiliate"],
    affiliate_notes:
      "Standard CJ Affiliate retailer terms; check the dashboard for current % after approval.",
    region: "US / Canada",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Petsmart.png/960px-Petsmart.png",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Petsmart.png",
  },
  {
    slug: "catit",
    name: "Catit (Hagen)",
    category: "lifestyle-cat-parent",
    tagline:
      "Cat fountains, food puzzles, grooming and toys from the Hagen group.",
    blurb:
      "Owned by Rolf C. Hagen Inc. — one of the most widely stocked cat-accessory brands at pet retailers worldwide. No public direct affiliate program; promote via Chewy/PetSmart links or Amazon Associates.",
    url: "https://www.catit.com/",
    affiliate_status: "indirect-via-amazon-etc",
    affiliate_networks: ["Amazon Associates", "Chewy (Partnerize)"],
    affiliate_notes:
      "No public direct program; revenue via retailer affiliates that stock the brand.",
    region: "Global",
  },
  {
    slug: "catio-spaces",
    name: "Catio Spaces",
    category: "lifestyle-cat-parent",
    tagline: "DIY catio (cat-patio) building plans and prefab enclosures.",
    blurb:
      "Sells downloadable plans and prefab kits so cat owners can build a safe outdoor enclosure. Runs an in-house affiliate program with a flat percentage and a customer discount.",
    url: "https://catiospaces.com/",
    affiliate_status: "live-affiliate",
    affiliate_networks: ["In-house"],
    affiliate_notes:
      "≈10% per sale (customer also gets 10% off); digital downloads ship worldwide.",
    region: "Global (US-focused)",
  },
  {
    slug: "meowingtons",
    name: "Meowingtons",
    category: "lifestyle-cat-parent",
    tagline: "Cat-themed apparel, accessories and home goods.",
    blurb:
      "Heavy on cat-illustrated tops, mugs, jewellery and bedding — squarely aimed at the proud cat-parent audience. Only runs a brand-ambassador / gifting program, not a commission-paying affiliate.",
    url: "https://meowingtons.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "Brand-ambassador / gifting only — no commission structure for general publishers.",
    region: "US / Global ship",
  },

  // ───────── Drinks & food ─────────
  {
    slug: "felix-cat-food",
    name: "Felix",
    category: "drinks-food",
    tagline: "Purina's mischievous black-and-white cat-food character.",
    blurb:
      "One of Nestlé Purina's biggest cat-food brands across Europe, featuring the iconic line-art Felix. Purina does not run a consumer affiliate program — for cat-food content, route to Amazon, Chewy or Zooplus instead.",
    url: "https://www.purina.co.uk/articles/cats/health/general-care/cat-food-purchase-guide",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "No Purina consumer publisher program; route via Amazon / Chewy / Zooplus.",
    region: "EU / Global",
  },
  {
    slug: "le-chat",
    name: "Le Chat",
    category: "drinks-food",
    tagline: "Henkel's classic French laundry-detergent brand.",
    blurb:
      "A household-cleaning staple in France and Belgium, with the elegant cat silhouette dating back over a century. Sold via supermarkets; Henkel uses a 'Where to Buy' link-out only and runs no affiliate program.",
    url: "https://www.lechat.fr/",
    affiliate_status: "no-affiliate",
    affiliate_notes: "No publisher program — supermarket distribution only.",
    region: "France / Benelux",
  },
  {
    slug: "tiger-beer",
    name: "Tiger Beer",
    category: "drinks-food",
    tagline: "Heineken Asia Pacific's Singapore-born big-cat lager.",
    blurb:
      "Brewed since 1932 in Singapore, Tiger is one of South-East Asia's flagship lagers and now exports worldwide. No consumer affiliate program — beverage marketing is regulated and dealer-led in most countries.",
    url: "https://www.tigerbeer.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "Alcohol marketing is regulated; no publisher program offered.",
    region: "Global (Asia-led)",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b8/Singapore_Tiger_Beer_for_me-1%2B_%286634207081%29.jpg",
    imageCredit: "CC BY 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Singapore_Tiger_Beer_for_me-1%2B_(6634207081).jpg",
  },
  {
    slug: "lynx-axe",
    name: "Lynx / Axe (Unilever)",
    category: "drinks-food",
    tagline:
      "Unilever's big-cat-named men's grooming range (Lynx in UK/AU, Axe in US/EU).",
    blurb:
      "Body sprays, shower gels and deodorants under the Lynx name in the UK, Ireland, Australia and New Zealand, and as Axe elsewhere. No direct publisher program — promote via supermarket retailers or Amazon.",
    url: "https://www.lynxformen.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "No Unilever publisher program; route via Amazon or supermarket retailers.",
    region: "Global (UK Lynx / US Axe)",
  },
  {
    slug: "cheshire-cat-brewing",
    name: "Cheshire Cat Brewing",
    category: "drinks-food",
    tagline: "UK craft brewery named for the grinning Wonderland feline.",
    blurb:
      "Independent Cheshire micro-brewery taking its name (and a winking logo) from Lewis Carroll's most famous cat. A purely local trade brand — no affiliate program and limited e-commerce.",
    url: "https://www.cheshirecatbrewery.co.uk/",
    affiliate_status: "no-affiliate",
    affiliate_notes: "Local trade only — no publisher program.",
    region: "UK",
  },
  {
    slug: "black-cat-fireworks",
    name: "Black Cat Fireworks",
    category: "drinks-food",
    tagline: "Iconic US/UK consumer-fireworks brand under the black-cat label.",
    blurb:
      "Long-established fireworks brand under Standard Fireworks / Winco lineage, with the silhouetted black cat across firecrackers and assortments. Their 'Partner Program' is a dealer / distributor scheme — not for content creators — and fireworks marketing is restricted in many jurisdictions.",
    url: "https://www.blackcatfireworks.com/",
    affiliate_status: "no-affiliate",
    affiliate_notes:
      "Dealer-only program; consumer-fireworks affiliate marketing is restricted in EU/CH.",
    region: "US / UK",
  },

  // ───────── Conservation & nonprofit ─────────
  {
    slug: "best-friends-animal-society",
    name: "Best Friends Animal Society",
    category: "conservation-nonprofit",
    tagline:
      "US nonprofit working to end the killing of dogs and cats in shelters.",
    blurb:
      "Runs the country's largest no-kill sanctuary in Kanab, Utah, plus regional lifesaving centres and a network of partner shelters. Donation- and adoption-driven — no commercial affiliate program.",
    url: "https://bestfriends.org/",
    affiliate_status: "donation-only",
    affiliate_notes:
      "501(c)(3) nonprofit — link as a donate / adopt CTA, not for commission.",
    region: "USA",
  },
  {
    slug: "international-cat-care",
    name: "International Cat Care (iCatCare)",
    category: "conservation-nonprofit",
    tagline:
      "UK charity focused on cat welfare science, veterinary education and Cat Friendly schemes.",
    blurb:
      "The home of the ISFM (International Society of Feline Medicine) and the original Cat Friendly Clinic accreditation. Funded by membership and donations — best linked as an authority source, not for affiliate revenue.",
    url: "https://icatcare.org/",
    affiliate_status: "donation-only",
    affiliate_notes:
      "Membership / donation model — strong citation source for cat health content.",
    region: "UK / Global",
  },
  {
    slug: "panthera",
    name: "Panthera",
    category: "conservation-nonprofit",
    tagline:
      "International conservation nonprofit dedicated to the world's 40 wild cat species.",
    blurb:
      "Founded in 2006, Panthera focuses on lions, tigers, jaguars, leopards, snow leopards, cheetahs and pumas plus all the smaller wild cats. Donation- and grant-driven, with serious credibility in the conservation-science community.",
    url: "https://panthera.org/",
    affiliate_status: "donation-only",
    affiliate_notes:
      "501(c)(3); link as a donate / advocacy CTA.",
    region: "Global",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9e/Lion_%28Panthera_leo%29_male_6y.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo)_male_6y.jpg",
  },
  {
    slug: "cats-protection",
    name: "Cats Protection",
    category: "conservation-nonprofit",
    tagline: "The UK's largest cat-welfare charity.",
    blurb:
      "Helps thousands of cats and kittens find new homes each year through a network of UK adoption centres and volunteer fosterers, plus neutering campaigns and education. Donation- and adoption-driven, with no publisher commission.",
    url: "https://www.cats.org.uk/",
    affiliate_status: "donation-only",
    affiliate_notes:
      "Charity registration 203644 (England & Wales); donate / adopt CTA only.",
    region: "UK",
  },
];

// Hand-picked hero strip — keep this short and curated, mixing live-affiliate
// flagships with strong cultural icons so the /brands hero looks balanced.
export const FEATURED_BRANDS: Brand[] = [
  BRANDS.find((b) => b.slug === "puma")!,
  BRANDS.find((b) => b.slug === "cat-footwear")!,
  BRANDS.find((b) => b.slug === "catbird")!,
  BRANDS.find((b) => b.slug === "sanrio-hello-kitty")!,
  BRANDS.find((b) => b.slug === "jaguar")!,
  BRANDS.find((b) => b.slug === "panthera")!,
];
