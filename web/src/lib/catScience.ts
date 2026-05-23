// Cats in science — physiology, behaviour, genetics, physics, famous experiments
// and a couple of well-known feline diseases. Facts are paraphrased (original
// wording); source_url points to a reputable reference where the topic can be
// dug into further.

export type ScienceFact = {
  topic: string;
  category:
    | "anatomy"
    | "behaviour"
    | "genetics"
    | "physics"
    | "thought-experiment"
    | "disease";
  fact: string;
  number?: string;
  source_url?: string;
};

export const SCIENCE_FACTS: ScienceFact[] = [
  {
    topic: "Purring",
    category: "anatomy",
    fact:
      "A purr is made by rapid twitching of the laryngeal muscles, which chops the cat's airflow on both inhale and exhale into a low, continuous rumble. Domestic cats purr at frequencies that researchers have suggested overlap the range used in human bone-healing therapies.",
    number: "25–150 Hz; therapeutic bone-stimulation studies focus on 25–50 Hz",
    source_url: "https://en.wikipedia.org/wiki/Purr",
  },
  {
    topic: "Righting reflex",
    category: "behaviour",
    fact:
      "Cats almost always land feet-first thanks to a fast, coordinated movement combining the vestibular system in the inner ear, visual cues and a very flexible spine. Kittens master the reflex by about seven weeks of age.",
    number: "Reflex begins ~3 weeks, fully functional ~7 weeks",
    source_url: "https://en.wikipedia.org/wiki/Cat_righting_reflex",
  },
  {
    topic: "High-rise syndrome",
    category: "physics",
    fact:
      "A counter-intuitive 1987 study of 132 cats that fell from New York apartment buildings found that falls from above the seventh floor produced fewer injuries than mid-range falls. The cats appear to reach terminal velocity, relax, and spread out like a parachute.",
    number: "132 cases; median fall 5.5 storeys; 90% survived",
    source_url: "https://en.wikipedia.org/wiki/High-rise_syndrome",
  },
  {
    topic: "Tongue papillae",
    category: "anatomy",
    fact:
      "A cat's tongue is covered in backward-pointing keratin spines called filiform papillae. A 2018 PNAS study by Alexis Noel and David Hu at Georgia Tech showed they are hollow, scoop-shaped and act like tiny U-shaped pipettes that wick saliva deep into fur during grooming.",
    source_url: "https://www.pnas.org/doi/10.1073/pnas.1809544115",
  },
  {
    topic: "Tapetum lucidum",
    category: "anatomy",
    fact:
      "Behind a cat's retina sits a reflective layer of cells that bounces unabsorbed light back through the photoreceptors for a second chance. The result is dramatically better night vision than ours — and the eerie glow you see in headlights or camera flash.",
    number: "Eyes are ~6× more light-sensitive in low light than human eyes",
    source_url: "https://en.wikipedia.org/wiki/Tapetum_lucidum",
  },
  {
    topic: "Whiskers as proprioceptors",
    category: "anatomy",
    fact:
      "Vibrissae aren't ordinary hairs — each one sits in a follicle packed with nerve endings that report position and pressure straight to the somatosensory cortex. Cats use them as 'width gauges' to judge whether a gap is wide enough to squeeze through.",
    number: "~24 macro-vibrissae per side of the muzzle",
    source_url: "https://en.wikipedia.org/wiki/Whiskers",
  },
  {
    topic: "Hearing range",
    category: "anatomy",
    fact:
      "Cats hear far higher pitches than humans or even dogs. The upper end of their range overlaps the ultrasonic squeaks of rodents — an obvious adaptation for a small ambush predator that hunts by ear in undergrowth and barns.",
    number: "~55 Hz – 79 kHz (human range ~20 Hz – 20 kHz)",
    source_url: "https://en.wikipedia.org/wiki/Cat_anatomy#Hearing",
  },
  {
    topic: "Vision",
    category: "anatomy",
    fact:
      "Feline retinas favour rod cells over cones, trading colour sensitivity for low-light performance. Cats see blues and greens well, reds and oranges only weakly, and are mildly near-sighted: things in sharp focus for us are softer-edged for them past about six metres.",
    number: "~200° field of view; visual acuity ~20/100 to 20/200",
    source_url: "https://en.wikipedia.org/wiki/Cat_senses#Vision",
  },
  {
    topic: "Sweet blindness",
    category: "genetics",
    fact:
      "Cats can't taste sweetness. The Tas1r2 gene that codes for one half of the mammalian sweet receptor is a non-functional pseudogene in all members of the cat family Felidae — a side effect of their fully carnivorous lifestyle.",
    source_url: "https://en.wikipedia.org/wiki/Cat#Sense_of_taste",
  },
  {
    topic: "Facial pheromone marking (bunting)",
    category: "behaviour",
    fact:
      "Cats have scent glands clustered around the cheeks, lips and forehead. When a cat rubs its face on your shin, a doorframe or another cat, it is depositing F3 facial pheromones that mark the object as safe and familiar.",
    source_url: "https://en.wikipedia.org/wiki/Bunting_(behavior)",
  },
  {
    topic: "Schrödinger's cat",
    category: "thought-experiment",
    fact:
      "In a 1935 paper, physicist Erwin Schrödinger imagined a sealed box containing a cat, a radioactive atom, a Geiger counter and a vial of poison. He used it to mock the idea that, under the Copenhagen interpretation of quantum mechanics, the cat would be simultaneously alive and dead until the box was opened.",
    source_url: "https://en.wikipedia.org/wiki/Schr%C3%B6dinger%27s_cat",
  },
  {
    topic: "Toxoplasma gondii",
    category: "disease",
    fact:
      "Cats are the only definitive host of this single-celled parasite, meaning Toxoplasma can complete its sexual life cycle only inside a feline gut. Infected intermediate hosts (including rodents) lose their innate fear of cat odours, an apparent manipulation that helps the parasite reach its preferred host.",
    source_url: "https://en.wikipedia.org/wiki/Toxoplasma_gondii",
  },
  {
    topic: "Feline coronavirus (FCoV) and FIP",
    category: "disease",
    fact:
      "Most cats carry a mild enteric form of feline coronavirus and never show symptoms. In a small minority the virus mutates inside the cat into feline infectious peritonitis (FIP) — once almost always fatal, but now treatable with antiviral drugs such as GS-441524 since the late 2010s.",
    source_url: "https://en.wikipedia.org/wiki/Feline_infectious_peritonitis",
  },
  {
    topic: "Feline immunodeficiency virus (FIV)",
    category: "disease",
    fact:
      "Often called 'cat AIDS', FIV is a feline lentivirus closely related to HIV, transmitted mainly through deep bite wounds between cats. Many FIV-positive cats live near-normal lives indoors for years; the virus does not infect humans.",
    source_url: "https://en.wikipedia.org/wiki/Feline_immunodeficiency_virus",
  },
  {
    topic: "Domestication",
    category: "genetics",
    fact:
      "Genetic studies place the origin of the domestic cat in the Near East roughly 10,000 years ago, descended from the African wildcat Felis lybica. The earliest direct evidence of human-cat companionship is a 9,500-year-old grave on Cyprus in which a cat was buried beside a person.",
    source_url: "https://en.wikipedia.org/wiki/Cat#Taxonomy",
  },
  {
    topic: "Orange and calico coat genetics",
    category: "genetics",
    fact:
      "The 'orange' gene O sits on the X chromosome, controlling whether a cat produces black-based or red-based pigment. Because females have two X chromosomes and males only one, calico and tortoiseshell coats — which require one of each colour allele — are almost always female; the rare male is usually XXY and sterile.",
    number: "~1 in 3,000 calico cats is male (XXY karyotype)",
    source_url: "https://en.wikipedia.org/wiki/Tortoiseshell_cat",
  },
  {
    topic: "Boxes reduce stress (Maru's box theorem)",
    category: "behaviour",
    fact:
      "In a 2014 study published in Applied Animal Behaviour Science, Claudia Vinke and colleagues at Utrecht University found that newly arrived shelter cats given a hiding box had measurably lower stress scores and acclimatised faster than cats kept in identical pens without one.",
    source_url: "https://doi.org/10.1016/j.applanim.2014.04.002",
  },
  {
    topic: "Buttered-cat paradox",
    category: "thought-experiment",
    fact:
      "A piece of internet folklore (sometimes called the Honoré or buttered-cat paradox) joking that if a cat always lands feet-first and buttered toast always lands buttered-side-down, then strapping the toast to the cat's back ought to create a frictionless perpetual-motion engine of mid-air hovering. Physicists, sadly, disagree.",
    source_url: "https://en.wikipedia.org/wiki/Buttered_cat_paradox",
  },
  {
    topic: "Slow-blink communication",
    category: "behaviour",
    fact:
      "A 2020 study published in Scientific Reports by Tasmin Humphrey and colleagues at Sussex found that cats are significantly more likely to approach an unfamiliar human who first offers them a slow blink — empirical support for the long-held cat-owner intuition of the 'cat kiss'.",
    source_url: "https://www.nature.com/articles/s41598-020-73426-0",
  },
  {
    topic: "Slit pupils",
    category: "anatomy",
    fact:
      "Most small ambush predators that hunt across both day and night — cats, foxes, geckos — have vertically slit pupils. A 2015 University of California, Berkeley study by Banks and colleagues argued the slit shape maximises depth-of-field at close range and improves the accuracy of pounces.",
    source_url: "https://www.science.org/doi/10.1126/sciadv.1500391",
  },
];
