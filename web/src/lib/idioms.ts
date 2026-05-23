// Cat idioms from around the world. Original/paraphrased blurbs explaining each
// phrase, its likely origin and a short example sentence. Non-English idioms
// include a literal_translation. Text-only by design (no images).

export type Idiom = {
  phrase: string;
  origin: string;
  example: string;
  language?: string;
  literal_translation?: string;
};

export const IDIOMS: Idiom[] = [
  {
    phrase: "copycat",
    origin:
      "An imitator who lazily mimics someone else. Schoolyards in 1880s New England popularised it (Sarah Orne Jewett uses the phrase in print in 1887), playing on the way young cats copy their mother's every move.",
    example: "Stop being such a copycat and pick your own Halloween costume.",
  },
  {
    phrase: "cool cat",
    origin:
      "A stylish, unflappable person. Born in 1940s African-American jazz slang, where 'cat' meant a hip musician and 'cool' meant calmly in command.",
    example: "He showed up in shades and a suede jacket like a real cool cat.",
  },
  {
    phrase: "fat cat",
    origin:
      "A rich, powerful and usually self-satisfied person. Coined by journalist Frank Kent in 1928 to mock big-money political donors fattened on influence.",
    example: "The reform bill aims squarely at fat cats dodging their taxes.",
  },
  {
    phrase: "cat nap",
    origin:
      "A short, light snooze taken sitting up or curled in a chair. The image is borrowed straight from house cats, who doze in dozens of brief bursts rather than one long sleep.",
    example: "I'll just grab a quick cat nap before the meeting.",
  },
  {
    phrase: "cat burglar",
    origin:
      "A thief who climbs walls and balconies with silent, agile ease — like a cat picking its way along a fence. The term spread in early-20th-century crime reporting.",
    example: "A cat burglar slipped in through a sixth-floor window and out again with the necklace.",
  },
  {
    phrase: "cat's cradle",
    origin:
      "A children's string game in which a loop of thread is passed between two pairs of hands to make ever more elaborate patterns. The 'cradle' name dates to at least the 1760s; the cat connection is folk-etymological, possibly a corruption of 'cratch-cradle' (a manger).",
    example: "We spent the whole rainy afternoon doing cat's cradle on the rug.",
  },
  {
    phrase: "cat's eye (gemstone)",
    origin:
      "A polished stone — usually chrysoberyl — that shows a single bright slit of light shimmering down the middle, mimicking a cat's slit pupil. The optical effect is called chatoyancy (from the French chat).",
    example: "She wore a honey-coloured cat's eye ring that flashed in the sun.",
  },
  {
    phrase: "cat's eye (road reflector)",
    origin:
      "The little glass-bead reflector embedded in road surfaces. Yorkshireman Percy Shaw invented and patented them in 1934 after a literal cat's reflective eyes flashed at him in his headlights on a foggy night.",
    example: "The cat's eyes down the middle of the lane kept us on the road in the fog.",
  },
  {
    phrase: "catwalk",
    origin:
      "Originally a narrow walkway on a ship or bridge — so narrow you had to step lightly, like a cat. Since the 1880s the word has been borrowed for the fashion runway.",
    example: "She strutted down the catwalk in a flowing emerald gown.",
  },
  {
    phrase: "herding cats",
    origin:
      "Trying to coordinate a roomful of independent-minded people, each going their own way. The phrase took off in the 1980s in American tech and management circles; an EDS Super Bowl advert in 2000 made it famous.",
    example: "Getting the whole family in one photo is like herding cats.",
  },
  {
    phrase: "curiosity killed the cat",
    origin:
      "A gentle warning that prying into things can land you in trouble. An older version, 'care killed the cat' (where 'care' meant worry), appears in Ben Jonson and Shakespeare around 1600; the snappier 'curiosity' form took hold by the early 1900s.",
    example: "Don't open that drawer — curiosity killed the cat.",
  },
  {
    phrase: "raining cats and dogs",
    origin:
      "Pouring rain. Used since at least 1738 (Jonathan Swift's 'Polite Conversation'). The most likely roots are Old English 'catadupe' (a waterfall) and a vivid mental image of stormy chaos, not actual falling pets.",
    example: "Bring an umbrella — it's raining cats and dogs out there.",
  },
  {
    phrase: "let the cat out of the bag",
    origin:
      "Accidentally reveal a secret. The classic story is the medieval market scam in which a cheap cat was swapped for the piglet a buyer thought they were getting; lifting the sack flap exposed the trick.",
    example: "Don't tell Mum about the party — try not to let the cat out of the bag.",
  },
  {
    phrase: "the cat's pajamas",
    origin:
      "An excellent thing, the height of style. Pure 1920s American flapper slang, alongside 'the bee's knees' — silly, alliterative compliments invented just for fun.",
    example: "That new diner is the cat's pajamas.",
  },
  {
    phrase: "the cat's whiskers",
    origin:
      "Same era and meaning as 'the cat's pajamas' — something wonderful. Whiskers got the nod partly thanks to early crystal-set radios, whose fine probing wire was called a 'cat's whisker'.",
    example: "Have you tried that bakery's brown-butter croissant? It's the cat's whiskers.",
  },
  {
    phrase: "a cat has nine lives",
    origin:
      "A jokey nod to how often cats survive falls, scrapes and adventures that would finish off most animals. The figure of nine has been quoted in English at least since the 1500s, with seven lives in Arabic and Turkish folklore and six in some Hispanic countries.",
    example: "After that scrape with the dog, Mochi has used up maybe three of his nine lives.",
  },
  {
    phrase: "cat got your tongue?",
    origin:
      "A teasing question put to someone who has gone unexpectedly silent. The phrase shows up in print from the mid-19th century; its real origin is murky, with much-repeated 'royal navy' and 'ancient Egypt' stories being more folklore than fact.",
    example: "You've barely said a word all evening — cat got your tongue?",
  },
  {
    phrase: "cat among the pigeons",
    origin:
      "Something or someone whose arrival causes sudden uproar. The image is straightforward: drop a hunting cat into a coop and watch the feathers fly. Common in British English since the 18th century.",
    example: "Telling them the project was cancelled really put the cat among the pigeons.",
  },
  {
    phrase: "look what the cat dragged in",
    origin:
      "A mock-disgusted greeting for someone who arrives looking rough — or simply unexpected. The picture is of a house cat proudly hauling a dishevelled trophy across the doormat.",
    example: "Well, well — look what the cat dragged in at 2 a.m.",
  },
  {
    phrase: "no room to swing a cat",
    origin:
      "A space so cramped you can barely turn around. The 'cat' here is most plausibly the cat-o'-nine-tails whip once used aboard British navy ships; the cramped quarters below decks really did make swinging it difficult.",
    example: "Our first flat in Tokyo had no room to swing a cat.",
  },
  {
    phrase: "like a cat on a hot tin roof",
    origin:
      "Jumpy, restless, unable to settle. An older English form was 'like a cat on hot bricks' (1880s); Tennessee Williams's 1955 play 'Cat on a Hot Tin Roof' fixed the modern American version in everyone's head.",
    example: "He paced the waiting room like a cat on a hot tin roof.",
  },
  {
    phrase: "like the cat that got the cream",
    origin:
      "Smugly, deeply pleased — usually after a stroke of luck. The picture is of a cat licking its chops after raiding the milk jug; the phrase has been common in British English since the 19th century.",
    example: "She walked out of the interview grinning like the cat that got the cream.",
  },
  {
    phrase: "fight like cats and dogs",
    origin:
      "Squabble bitterly and constantly. The image is the classic mutual loathing of house cats and dogs; it has been an English saying since at least Shakespeare's time.",
    example: "Those two have fought like cats and dogs since they were kids.",
  },
  {
    phrase: "while the cat's away, the mice will play",
    origin:
      "When the person in charge isn't watching, everyone underneath gets up to mischief. The proverb is recorded in English from the 1600s and has near-identical versions in French, Italian and many other languages.",
    example: "The boss is on holiday all week — while the cat's away, the mice will play.",
  },
  {
    phrase: "more than one way to skin a cat",
    origin:
      "There are many ways to solve the same problem — pick whichever works. The 'cat' here is most often explained as catfish (which fishermen 'skin' before cooking), not a house cat; the idiom is figurative either way.",
    example: "If the recipe calls for buttermilk, just add lemon to milk — there's more than one way to skin a cat.",
  },
  {
    phrase: "play cat and mouse",
    origin:
      "Toy cruelly or teasingly with someone you have the upper hand over, the way a cat bats a captured mouse before finishing the chase. The phrase is widespread from the 1800s onward.",
    example: "The detective played cat and mouse with the suspect for hours before charging him.",
  },
  {
    phrase: "grin like a Cheshire cat",
    origin:
      "Smile broadly and a bit mysteriously, the way Lewis Carroll's Cheshire Cat does in 'Alice in Wonderland' (1865). The expression actually predates Carroll, possibly from cheese moulds in the English county of Cheshire that were shaped like grinning cats.",
    example: "He came out of the exam grinning like a Cheshire cat.",
  },
  {
    phrase: "a fraidy-cat / scaredy-cat",
    origin:
      "A timid person, especially a child afraid of something silly. American playground slang from the early 1900s, leaning on the cliché of cats spooking easily.",
    example: "Don't be a scaredy-cat — the rollercoaster is barely a hill.",
  },
  {
    phrase: "the cat's mother",
    origin:
      "A British scolding aimed at a child who refers to a woman as 'she' instead of by name: 'Who's she — the cat's mother?' It's a polite reminder of manners that goes back at least to the early 1900s.",
    example: "Don't say 'she' about your aunt — who's she, the cat's mother?",
  },
  {
    phrase: "to bell the cat",
    origin:
      "To volunteer for a dangerous, thankless job for the common good. From the fable of the mice who all agreed a bell on the cat would warn them — until they realised no one wanted to be the one to fit it.",
    example: "Someone has to tell the boss the project is doomed — who'll bell the cat?",
  },
  {
    phrase: "cool for cats",
    origin:
      "Excellent, the height of fashion. A British twist on 'cool cat', stamped into pop memory by the 1979 Squeeze song of the same name.",
    example: "Those vintage trainers are cool for cats.",
  },
  {
    phrase: "Die Katze im Sack kaufen",
    origin:
      "The German equivalent of 'buy a pig in a poke': to pay for something sight-unseen and get cheated. Same medieval market scam as the English 'cat in a bag' — just told from the buyer's side.",
    example: "Wir lassen den Wagen erst prüfen — ich kaufe nicht die Katze im Sack.",
    language: "German",
    literal_translation: "to buy the cat in the sack",
  },
  {
    phrase: "tanto va la gatta al lardo che ci lascia lo zampino",
    origin:
      "An Italian proverb: keep helping yourself to forbidden goodies and sooner or later you'll get caught. The cat sneaks back to the larded meat once too often and leaves a paw print behind.",
    example: "Lui copiava i compiti da mesi — tanto va la gatta al lardo che ci lascia lo zampino.",
    language: "Italian",
    literal_translation: "the cat goes to the lard so often she leaves her little paw behind",
  },
  {
    phrase: "appeler un chat un chat",
    origin:
      "A French call for plain speaking: name things bluntly, with no euphemism. Boileau used it in 1666 ('J'appelle un chat un chat'); the English equivalent is 'call a spade a spade'.",
    example: "Arrêtons les détours — il faut appeler un chat un chat.",
    language: "French",
    literal_translation: "to call a cat a cat",
  },
  {
    phrase: "avoir d'autres chats à fouetter",
    origin:
      "French for 'I've got better things to do'. Vivid and a little gruesome: literally, 'I have other cats to whip'. In use since at least the 17th century.",
    example: "Je ne vais pas me disputer avec lui — j'ai d'autres chats à fouetter.",
    language: "French",
    literal_translation: "to have other cats to whip",
  },
  {
    phrase: "buscarle tres pies al gato",
    origin:
      "A Spanish idiom for picking pointless arguments or splitting hairs — looking for a third foot on an animal that obviously has four. Cervantes uses a five-footed version in Don Quixote.",
    example: "Déjalo ya, le estás buscando tres pies al gato.",
    language: "Spanish",
    literal_translation: "to look for three feet on the cat",
  },
  {
    phrase: "dar gato por liebre",
    origin:
      "A Spanish phrase for being swindled — sold a cheap cat in place of the more expensive hare you ordered. Same old market trick that gave English 'a pig in a poke'.",
    example: "Ese restaurante te da gato por liebre con el atún.",
    language: "Spanish",
    literal_translation: "to give cat instead of hare",
  },
  {
    phrase: "猫の手も借りたい",
    origin:
      "A Japanese way of saying you're so swamped you'd accept help from anyone — even a cat, an animal not exactly known for chipping in with the housework.",
    example: "年末で忙しすぎて、猫の手も借りたい。",
    language: "Japanese",
    literal_translation: "I'd even like to borrow a cat's paw",
  },
  {
    phrase: "猫に小判",
    origin:
      "The Japanese equivalent of 'pearls before swine': giving something precious to someone who can't appreciate it. A koban was a gold coin in the Edo period — wasted on a house cat.",
    example: "彼にワインの講釈をしても猫に小判だよ。",
    language: "Japanese",
    literal_translation: "gold coins to a cat",
  },
  {
    phrase: "猫をかぶる",
    origin:
      "A Japanese phrase for putting on a sweet, demure act to hide your real personality — literally, to 'wear a cat' over your true self.",
    example: "初対面の時はみんな猫をかぶるものだ。",
    language: "Japanese",
    literal_translation: "to put on a cat",
  },
];
