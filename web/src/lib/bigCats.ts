// Big cats & wild felids: the Pantherinae, plus key Felinae species. Conservation
// statuses follow the IUCN Red List. Images are verified Wikimedia Commons URLs
// (CC / PD); blurbs are original wording.

export type BigCat = {
  name: string;
  scientific: string;
  status:
    | "Least Concern"
    | "Vulnerable"
    | "Near Threatened"
    | "Endangered"
    | "Critically Endangered";
  weightKg: string;
  range: string;
  blurb: string;
  threats: string[];
  cool_fact: string;
  image?: string;
  imageCredit?: string;
  imageHref?: string;
};

export const BIG_CATS: BigCat[] = [
  {
    name: "Lion",
    scientific: "Panthera leo",
    status: "Vulnerable",
    weightKg: "120–250 kg",
    range: "Sub-Saharan Africa; one tiny population in India's Gir Forest",
    blurb:
      "The only truly social cat — lions live in prides built around related females, with males rotating through. Their roar can be heard up to about 8 km away on a still night.",
    threats: ["Habitat loss", "Human–wildlife conflict", "Prey decline", "Poaching"],
    cool_fact:
      "Only the males of one African subspecies and the Asiatic lion regularly grow full manes — and Tsavo lions are famously mane-less.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9e/Lion_%28Panthera_leo%29_male_6y.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo)_male_6y.jpg",
  },
  {
    name: "Tiger",
    scientific: "Panthera tigris",
    status: "Endangered",
    weightKg: "90–300 kg",
    range: "Fragmented patches across India, Russian Far East and Southeast Asia",
    blurb:
      "The largest living cat — a Siberian male can outweigh a small motorcycle. Tigers are solitary, water-loving ambush hunters with stripes unique to every individual (the pattern even continues onto their skin).",
    threats: ["Poaching for traditional medicine", "Habitat loss", "Prey depletion"],
    cool_fact:
      "Wild tigers fell to roughly 3,200 in 2010; a coordinated push by the 'tiger range' countries has slowly nudged that back above 5,000.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/97/Bengal_tiger_%28Panthera_tigris_tigris%29_female_3.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female_3.jpg",
  },
  {
    name: "Jaguar",
    scientific: "Panthera onca",
    status: "Near Threatened",
    weightKg: "55–100 kg",
    range: "From northern Mexico to northern Argentina; strongest in the Amazon",
    blurb:
      "Built like a tank with the strongest bite of any cat relative to size, jaguars can puncture a caiman's skull or a turtle's shell. They swim, climb, and ambush at twilight.",
    threats: ["Deforestation", "Cattle-ranch conflict", "Poaching for fangs"],
    cool_fact:
      "Their rosettes have small dots inside — that is the easiest way to tell a jaguar from a leopard at a glance.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Jaguar_head_shot-edit2.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Jaguar_head_shot-edit2.jpg",
  },
  {
    name: "Leopard",
    scientific: "Panthera pardus",
    status: "Vulnerable",
    weightKg: "30–70 kg",
    range: "Sub-Saharan Africa, the Caucasus, the Middle East, South & East Asia",
    blurb:
      "The most adaptable of the big cats — leopards thrive from rainforest to Himalayan foothills to the edges of Indian megacities. They are the strongest climbers of the Pantherinae and routinely hoist prey heavier than themselves into trees.",
    threats: ["Habitat loss", "Trophy and skin trade", "Retaliatory killing"],
    cool_fact:
      "A 'black panther' is just a leopard (or jaguar) with melanism — the rosettes are still there under the dark coat.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/56/Leopard_%28Panthera_pardus_pardus%29_Kruger.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Leopard_(Panthera_pardus_pardus)_Kruger.jpg",
  },
  {
    name: "Snow Leopard",
    scientific: "Panthera uncia",
    status: "Vulnerable",
    weightKg: "25–55 kg",
    range: "High mountains of Central and South Asia, 3,000–4,500 m",
    blurb:
      "The 'ghost of the mountains' — a smoky-coated cat with a tail almost as long as its body, used both as a balance pole on cliffs and as a face-wrap against the cold.",
    threats: ["Climate change", "Mining", "Livestock conflict", "Poaching"],
    cool_fact:
      "Unlike the other Panthera, snow leopards cannot roar — their hyoid bone is structured differently. They chirp and chuff instead.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Snow_leopard_portrait-2010-07-09.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Snow_leopard_portrait-2010-07-09.jpg",
  },
  {
    name: "Clouded Leopard",
    scientific: "Neofelis nebulosa",
    status: "Vulnerable",
    weightKg: "12–25 kg",
    range: "Forests of mainland Southeast Asia and the eastern Himalayas",
    blurb:
      "The 'modern sabretooth' — clouded leopards have proportionally the largest canine teeth of any living cat. Their ankle joints rotate so far they can climb head-first down a tree like a squirrel.",
    threats: ["Deforestation", "Poaching for skins and bones"],
    cool_fact:
      "Their cloud-shaped rosettes give the species its name; cubs are born almost solid-coloured and develop the pattern over the first months of life.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b2/Borneo_clouded_leopard.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Borneo_clouded_leopard.jpg",
  },
  {
    name: "Sunda Clouded Leopard",
    scientific: "Neofelis diardi",
    status: "Vulnerable",
    weightKg: "12–25 kg",
    range: "Borneo and Sumatra only",
    blurb:
      "Split from the mainland clouded leopard as a separate species in 2006. Slightly darker, with smaller cloud-marks and a longer tail; Borneo and Sumatra hold the world's only populations.",
    threats: ["Palm-oil deforestation", "Hunting", "Habitat fragmentation"],
    cool_fact:
      "It was one of the last big cat 'splits' confirmed by genetic work — for over a century the two species were treated as one.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/60/RER_Sunda_clouded_leopard_%28Neofelis_diardi%29.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:RER_Sunda_clouded_leopard_(Neofelis_diardi).jpg",
  },
  {
    name: "Cheetah",
    scientific: "Acinonyx jubatus",
    status: "Vulnerable",
    weightKg: "21–72 kg",
    range: "Africa (mainly southern and eastern) plus ~50 critically endangered in Iran",
    blurb:
      "The fastest land animal — over 100 km/h in short bursts. Cheetahs are built like sprinting machines, with semi-retractable claws (almost dog-like grip), a flexible spine and an enormous heart.",
    threats: [
      "Habitat fragmentation",
      "Illegal pet trade (especially the cub trade)",
      "Genetic bottleneck",
    ],
    cool_fact:
      "All living cheetahs are descended from a tiny population that bottlenecked roughly 10,000 years ago — they are genetically more uniform than most lab mice.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/36/Cheetah_%28Acinonyx_jubatus%29_female_2.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Cheetah_(Acinonyx_jubatus)_female_2.jpg",
  },
  {
    name: "Cougar (Puma / Mountain Lion)",
    scientific: "Puma concolor",
    status: "Least Concern",
    weightKg: "29–80 kg",
    range: "Canada to the southern Andes — the widest range of any wild cat in the Americas",
    blurb:
      "The cougar wears more names than perhaps any other animal — puma, mountain lion, catamount, panther, painter. Despite the size, it's not a Pantherinae and cannot roar; it purrs and screams.",
    threats: ["Vehicle collisions", "Habitat fragmentation", "Hunting"],
    cool_fact:
      "Cougars can leap roughly 5.5 m vertically from a standing start — about the height of a two-storey window.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/68/Puma_concolor_at_Jungle_World_zoo_within_Ayub_Park.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Puma_concolor_at_Jungle_World_zoo_within_Ayub_Park.jpg",
  },
  {
    name: "Eurasian Lynx",
    scientific: "Lynx lynx",
    status: "Least Concern",
    weightKg: "18–30 kg",
    range: "Boreal forests from Scandinavia to Siberia and the Tibetan Plateau",
    blurb:
      "The largest of the four lynx species — tufted ears, a stub of a tail, and oversized paws that work like snowshoes. Reintroductions are slowly returning it to parts of Western Europe.",
    threats: ["Habitat fragmentation", "Illegal hunting", "Road accidents"],
    cool_fact:
      "The ear tufts are not purely decoration — they help the cat triangulate the rustles of small prey under snow.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Lynx_lynx-4.JPG",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Lynx_lynx-4.JPG",
  },
  {
    name: "Iberian Lynx",
    scientific: "Lynx pardinus",
    status: "Vulnerable",
    weightKg: "9–13 kg",
    range: "Southern Spain and Portugal, in scattered scrub-and-cork-oak landscapes",
    blurb:
      "A conservation success story still in progress — fewer than 100 individuals remained in 2002, but a long ex-situ breeding programme has pushed the wild population back over 2,000. The cat lives on rabbits, almost exclusively.",
    threats: ["Rabbit-population crashes", "Vehicle collisions", "Habitat loss"],
    cool_fact:
      "It was downgraded from 'Critically Endangered' to 'Vulnerable' in 2024 — one of the few felids ever to be moved in that direction.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/72/Iberian_Lynx_stretching.jpg",
    imageCredit: "CC BY 3.0 es",
    imageHref: "https://commons.wikimedia.org/wiki/File:Iberian_Lynx_stretching.jpg",
  },
  {
    name: "Canada Lynx",
    scientific: "Lynx canadensis",
    status: "Least Concern",
    weightKg: "8–14 kg",
    range: "Boreal forests across Canada and the northern United States",
    blurb:
      "A smaller, snowshoe-pawed cousin whose fortunes rise and fall with the snowshoe hare — the two species' populations cycle together on roughly a ten-year clock.",
    threats: ["Logging", "Climate change shifting hare populations northward"],
    cool_fact:
      "Their paws can spread to almost the size of a side-plate, distributing weight so well that lynx barely sink into deep snow.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/52/Canada_lynx_by_Michael_Zahra.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Canada_lynx_by_Michael_Zahra.jpg",
  },
  {
    name: "Bobcat",
    scientific: "Lynx rufus",
    status: "Least Concern",
    weightKg: "6–14 kg",
    range: "Southern Canada through the continental United States to central Mexico",
    blurb:
      "Twice the size of a house cat, with the short 'bobbed' tail that gives the species its name. Bobcats are remarkably adaptable, occasionally hunting at the edges of suburbs.",
    threats: ["Vehicle collisions", "Rodenticide poisoning", "Trapping for fur"],
    cool_fact:
      "Bobcats are good swimmers when they have to be and can take down adult deer despite weighing under 15 kg.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b5/Bobcat._Lynx_rufus_-_Flickr_-_gailhampshire.jpg",
    imageCredit: "CC BY 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Bobcat._Lynx_rufus_-_Flickr_-_gailhampshire.jpg",
  },
  {
    name: "Caracal",
    scientific: "Caracal caracal",
    status: "Least Concern",
    weightKg: "8–19 kg",
    range: "Africa, Arabian Peninsula, Central and South-West Asia",
    blurb:
      "A slender, copper-red desert cat with absurdly long, tasselled black ear-tufts. Caracals are famous high-jumpers — they will pluck a bird out of the air mid-flight.",
    threats: ["Habitat loss", "Persecution by livestock farmers"],
    cool_fact:
      "Persian and Indian nobles once trained caracals for sport hunting — the phrase 'putting a cat among the pigeons' may originate in caracal contests.",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Caracal_Caracal-001.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Caracal_Caracal-001.jpg",
  },
  {
    name: "Serval",
    scientific: "Leptailurus serval",
    status: "Least Concern",
    weightKg: "9–18 kg",
    range: "Sub-Saharan African savannahs and wetlands",
    blurb:
      "The cat with the longest legs relative to body size — built for stalking through tall grass and pouncing down onto unsuspecting rodents. About half its prey is caught by sound alone.",
    threats: ["Wetland drainage", "Skin trade in some regions"],
    cool_fact:
      "Servals can leap roughly 2 m straight up to snatch flushed birds out of the air.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/62/Leptailurus_serval_ssp._serval.jpg",
    imageCredit: "CC BY 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Leptailurus_serval_ssp._serval.jpg",
  },
  {
    name: "Ocelot",
    scientific: "Leopardus pardalis",
    status: "Least Concern",
    weightKg: "8–15 kg",
    range: "South and Central America, with a tiny remnant population in South Texas",
    blurb:
      "A small, spotted forest cat with a coat so striking it was nearly poached to oblivion in the mid-20th-century fur trade. Salvador Dalí famously kept one as a pet.",
    threats: ["Habitat fragmentation", "Road kill (especially in Texas)"],
    cool_fact:
      "Every ocelot's spot pattern is unique — like a fingerprint, used by researchers to identify individuals on camera traps.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/91/016_Ocelot_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:016_Ocelot_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg",
  },
  {
    name: "Margay",
    scientific: "Leopardus wiedii",
    status: "Near Threatened",
    weightKg: "2.6–4 kg",
    range: "Central and South American forests, mostly arboreal",
    blurb:
      "An ocelot-sized cat that lives almost entirely in trees. Its ankle joints can rotate 180°, so it can run head-first down a trunk like a squirrel — the only Felidae apart from clouded leopards that can.",
    threats: ["Deforestation", "Pet trade", "Road accidents"],
    cool_fact:
      "Margays have been recorded mimicking the calls of pied-tamarin monkeys to lure them within striking distance — a rare and very cat-like trick.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/32/Margaykat_Leopardus_wiedii.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Margaykat_Leopardus_wiedii.jpg",
  },
  {
    name: "Pallas's Cat",
    scientific: "Otocolobus manul",
    status: "Least Concern",
    weightKg: "2.5–5 kg",
    range: "Steppe and rocky mountains of Central Asia",
    blurb:
      "The internet's favourite cat after the house cat — round-faced, low-set, perpetually unimpressed. The look is the densest fur of any cat (an adaptation to brutal Central Asian winters) and uniquely circular pupils.",
    threats: ["Habitat loss", "Mistaken poisoning targeting marmots", "Trapping"],
    cool_fact:
      "Captive Pallas's cats are notorious for dying of infections that wouldn't trouble a house cat — they evolved with almost no exposure to common feline pathogens.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/0a/Pallas%27s_cat_%28Otocolobus_manul%29_in_Zooparc_de_Tr%C3%A9gomeur%2C_2025.jpg",
    imageCredit: "CC BY 4.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Pallas%27s_cat_(Otocolobus_manul)_in_Zooparc_de_Tr%C3%A9gomeur,_2025.jpg",
  },
  {
    name: "Fishing Cat",
    scientific: "Prionailurus viverrinus",
    status: "Vulnerable",
    weightKg: "5–16 kg",
    range: "Wetlands, mangroves and marshes of South and Southeast Asia",
    blurb:
      "A stocky, slightly webbed-pawed cat that hunts in water — diving for fish, scooping them out with a paw, and occasionally swimming after waterfowl.",
    threats: [
      "Wetland destruction",
      "Aquaculture conflict",
      "Pollution of estuaries",
    ],
    cool_fact:
      "Unlike most cats, fishing cats actively enjoy water — captive individuals will dive for live fish from the side of a pool.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/88/Fishing_Cat_%28Prionailurus_viverrinus%29_3.jpg",
    imageCredit: "CC BY 2.0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Fishing_Cat_(Prionailurus_viverrinus)_3.jpg",
  },
  {
    name: "Sand Cat",
    scientific: "Felis margarita",
    status: "Least Concern",
    weightKg: "1.5–3.5 kg",
    range: "Deserts of North Africa, the Middle East and Central Asia",
    blurb:
      "A tiny, pale, fur-soled cat that has fully solved the problem of living on hot sand. They can go for weeks without drinking, getting all their water from prey.",
    threats: ["Habitat degradation", "Pet trade", "Vehicle collisions"],
    cool_fact:
      "The soles of their paws are covered in dense fur — insulation against burning daytime sand and, in cooler months, freezing desert nights.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/af/Felis_margarita_10.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Felis_margarita_10.jpg",
  },
];

export type Charity = { name: string; focus: string; url: string; region: string };

export const CONSERVATION_ORGS: Charity[] = [
  {
    name: "Panthera",
    focus: "Wild-cat science and protection, all 40 species",
    url: "https://panthera.org",
    region: "Global",
  },
  {
    name: "WWF — Big Cats programme",
    focus: "Tigers, snow leopards, jaguars and lions",
    url: "https://www.worldwildlife.org/initiatives/wildlife-conservation",
    region: "Global",
  },
  {
    name: "Snow Leopard Trust",
    focus: "Snow leopard research and community programmes in 5 range countries",
    url: "https://snowleopard.org",
    region: "Central Asia",
  },
  {
    name: "Cheetah Conservation Fund",
    focus: "Cheetah research, captive breeding, livestock-guard dog programmes",
    url: "https://cheetah.org",
    region: "Africa & Iran",
  },
  {
    name: "Wildlife SOS",
    focus: "Rescue and rehabilitation of leopards, bears and other Indian wildlife",
    url: "https://wildlifesos.org",
    region: "India",
  },
  {
    name: "Born Free Foundation",
    focus: "Ending captive-wildlife exploitation; sanctuary for rescued lions and tigers",
    url: "https://www.bornfree.org.uk",
    region: "Global (UK-based)",
  },
  {
    name: "Big Cat Rescue",
    focus: "Sanctuary for rescued exotic cats; legislative advocacy in the US",
    url: "https://bigcatrescue.org",
    region: "Tampa, Florida",
  },
  {
    name: "International Society for Endangered Cats (ISEC Canada)",
    focus: "Public education and research grants for small wild-cat species",
    url: "https://wildcatconservation.org",
    region: "Canada / Global",
  },
  {
    name: "Save China's Tigers",
    focus: "Re-wilding South China tigers from captive stock",
    url: "https://savechinastigers.org",
    region: "China & South Africa",
  },
  {
    name: "Iberian Lynx Ex-situ Conservation Programme (LIFE LynxConnect)",
    focus: "Coordinated EU breeding-and-release programme for the Iberian lynx",
    url: "https://lifelynxconnect.eu",
    region: "Spain & Portugal",
  },
  {
    name: "Lion Recovery Fund",
    focus: "Pooled grants to double Africa's wild-lion population by 2050",
    url: "https://www.lionrecoveryfund.org",
    region: "Africa",
  },
  {
    name: "WildCats Conservation Alliance",
    focus: "Joint Zoological Society of London / Dreamworld Wildlife Foundation grants for tigers and Amur leopards",
    url: "https://wildcatsconservation.org",
    region: "Asia",
  },
];
