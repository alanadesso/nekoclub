// Cat holidays & observances calendar — international cat day, black cat days,
// wild-cat awareness days, and a handful of fun informal ones. Original wording,
// paraphrased from general public knowledge.

export type CatHoliday = {
  date: string;
  name: string;
  emoji: string;
  blurb: string;
  origin?: string;
  founded_by?: string;
  source_url?: string;
};

export const CAT_HOLIDAYS: CatHoliday[] = [
  {
    date: "January 22",
    name: "Answer Your Cat's Questions Day",
    emoji: "❓",
    blurb:
      "An entirely silly observance asking owners to pause and reply — out loud — to whatever it is the cat seems to be asking about. Strongly recommended even if you feel ridiculous.",
    origin: "An informal internet holiday, popularised on early 2000s pet blogs.",
  },
  {
    date: "Last Tuesday in February",
    name: "World Spay Day",
    emoji: "🩺",
    blurb:
      "A campaign day reminding owners and policymakers that low-cost neutering is the single most effective tool for reducing stray populations and feline suffering worldwide.",
    origin: "Launched in 1995 by the Doris Day Animal League; now run by the Humane Society International.",
    founded_by: "Doris Day Animal League",
    source_url: "https://www.humanesociety.org/events/world-spay-day",
  },
  {
    date: "First Saturday in March",
    name: "International Open Day of Veterinary Medicine",
    emoji: "🐾",
    blurb:
      "Practices around the world open their doors to invite owners in for tours, free check-ins and Q&A. A good day to introduce a nervous cat to a clinic outside of an emergency.",
  },
  {
    date: "April 30",
    name: "National Tabby Day (USA)",
    emoji: "😺",
    blurb:
      "A day to celebrate the M-foreheaded everycat — the tabby pattern is the wild type that all domestic cats descend from, even the ones that no longer show it.",
    origin: "Promoted by US shelter networks since the mid-2010s.",
  },
  {
    date: "Last Friday in April",
    name: "Hairball Awareness Day",
    emoji: "🤮",
    blurb:
      "A vet-led awareness day reminding owners that the occasional 3 a.m. fur sausage is normal — but frequent hairballs, or hairballs paired with weight loss, are not. Brush long-haired cats more often.",
    founded_by: "Veterinary Pet Insurance / Nationwide Pet",
  },
  {
    date: "June",
    name: "Adopt-a-Cat Month",
    emoji: "🏠",
    blurb:
      "American Humane's annual nudge to visit shelters in late spring, when 'kitten season' fills cages well beyond capacity. Adult cats — easier to assess, easier to bond with — go disproportionately overlooked.",
    founded_by: "American Humane (since 1974)",
    source_url: "https://www.americanhumane.org",
  },
  {
    date: "June 4",
    name: "Hug Your Cat Day",
    emoji: "🤗",
    blurb:
      "Permission to squeeze your cat, although the cat may have other opinions. Honour the spirit by giving slow blinks and chin scratches if the actual hug is declined.",
  },
  {
    date: "July",
    name: "Lost Pet Prevention Month",
    emoji: "🧷",
    blurb:
      "A summer-long awareness campaign timed to the fireworks-and-open-doors months. Update microchip details, check collars, and photograph each pet from multiple angles in case the worst happens.",
    founded_by: "PetHub",
  },
  {
    date: "July 15",
    name: "Pet Fire Safety Day",
    emoji: "🔥",
    blurb:
      "Reminders to keep cats away from candles and stove-top tea lights, to fit pet alert stickers on front windows so first responders know how many animals are inside, and to plan a quick-grab carrier route.",
    founded_by: "American Kennel Club & ADT",
  },
  {
    date: "July 29",
    name: "International Tiger Day",
    emoji: "🐅",
    blurb:
      "Established at the 2010 Saint Petersburg Tiger Summit, where the 13 tiger range countries pledged to double the wild tiger population by 2022. Progress has been real but uneven.",
    origin: "Saint Petersburg Tiger Summit, 2010.",
    source_url: "https://en.wikipedia.org/wiki/International_Tiger_Day",
  },
  {
    date: "August 8",
    name: "International Cat Day",
    emoji: "🐈",
    blurb:
      "The biggest cat day on the calendar — used by shelters and welfare groups around the world to push adoption drives and raise money. Originally founded by IFAW in 2002.",
    founded_by: "International Fund for Animal Welfare (IFAW)",
    source_url: "https://en.wikipedia.org/wiki/International_Cat_Day",
  },
  {
    date: "August 10",
    name: "World Lion Day",
    emoji: "🦁",
    blurb:
      "Co-founded by the Big Cat Rescue and a husband-and-wife conservation team in 2013. Lion populations have fallen roughly 50% in three generations; this is the day to do something about it.",
    founded_by: "Big Cat Rescue & the Big Cat Initiative",
    origin: "Launched in 2013.",
  },
  {
    date: "August 17",
    name: "Black Cat Appreciation Day (USA)",
    emoji: "🐈‍⬛",
    blurb:
      "Black cats stay in shelters longer than any other coat colour — partly superstition, partly because they photograph poorly in dim cage light. Wayne H. Morris founded the day in memory of his sister, who loved her black cat Sinbad.",
    founded_by: "Wayne H. Morris",
    source_url: "https://en.wikipedia.org/wiki/Black_Cat_Appreciation_Day",
  },
  {
    date: "August 22",
    name: "Take Your Cat to the Vet Day",
    emoji: "🏥",
    blurb:
      "Cats are notoriously under-seen by vets — they hide pain well and resist car journeys. This day exists to nudge owners into booking the annual wellness check they keep meaning to.",
    founded_by: "Greater Good Charities & American Association of Feline Practitioners",
  },
  {
    date: "August 27",
    name: "Just Because Day",
    emoji: "🎁",
    blurb:
      "Not strictly a cat day — but a great excuse to give your cat treats, a new toy or an extra round of brushing for no occasion whatsoever. Cats approve of unsolicited gifts.",
  },
  {
    date: "September (third week)",
    name: "Adopt a Less-Adoptable Pet Week",
    emoji: "💛",
    blurb:
      "A Petfinder-led campaign focused on the animals shelters know are hardest to rehome — black cats, older cats, FIV-positive cats, three-legged cats and shy cats. They make some of the most rewarding companions.",
    founded_by: "Petfinder Foundation",
  },
  {
    date: "October 16",
    name: "Global Cat Day",
    emoji: "🌍",
    blurb:
      "Alley Cat Allies' annual day of action focused on community cats — the millions of unowned cats living outdoors. The day promotes Trap-Neuter-Return programmes over culling and re-homing.",
    founded_by: "Alley Cat Allies",
    source_url: "https://www.alleycat.org",
  },
  {
    date: "October 17",
    name: "Maine Coon Day",
    emoji: "🐯",
    blurb:
      "A breed-specific celebration of the long-haired, raccoon-tailed gentle giant of the cat world. Maine Coons can take four years to finish growing and routinely tip the scales above 7 kg.",
  },
  {
    date: "October 23",
    name: "World Snow Leopard Day",
    emoji: "🏔️",
    blurb:
      "Marks the 2013 Bishkek Declaration, in which 12 snow leopard range countries committed to securing 20 high-altitude landscapes by 2020. Awareness drives and fundraising spike each year on this date.",
    origin: "Bishkek Declaration, 2013.",
    source_url: "https://en.wikipedia.org/wiki/International_Snow_Leopard_Day",
  },
  {
    date: "October 27",
    name: "National Black Cat Day (UK)",
    emoji: "🐈‍⬛",
    blurb:
      "Cats Protection's UK counterpart to the US August date — created in 2011 after the charity noticed black cats waiting two-thirds longer for adoption than other colours. Same problem, two days.",
    founded_by: "Cats Protection (UK)",
    source_url: "https://www.cats.org.uk",
  },
  {
    date: "October 29",
    name: "National Cat Day (USA)",
    emoji: "🐾",
    blurb:
      "Pet lifestyle expert Colleen Paige founded it in 2005 to highlight the number of cats euthanised in US shelters each year. It has since become one of the most popular cat days on social media.",
    founded_by: "Colleen Paige",
    origin: "Founded in 2005.",
    source_url: "https://nationalcatday.com",
  },
  {
    date: "December 15",
    name: "Cat Herders Day",
    emoji: "🐈",
    blurb:
      "A tongue-in-cheek tribute to anyone whose job, parenting role or volunteer work resembles the famously impossible task of herding cats. Coined by the husband-and-wife team behind Wellcat.com.",
    founded_by: "Thomas & Ruth Roy (Wellcat Holidays)",
  },
  {
    date: "Every Saturday",
    name: "Caturday",
    emoji: "📸",
    blurb:
      "An informal internet observance — every Saturday, share a cat picture. The tradition predates Instagram and continues, undefeated, on every platform that has come and gone since.",
    origin: "4chan / early-2000s image boards.",
  },
];
