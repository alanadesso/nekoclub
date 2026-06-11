// Cats in art & literature. Original/paraphrased blurbs — never copy reference text.
// Images are freely-licensed Wikimedia Commons URLs (PD / CC), verified via the
// Commons API. Entries without a verified free image stay text-only (no `image`).

export type ArtWork = {
  title: string;
  artist: string;
  year?: string;
  blurb: string;
  medium:
    | "painting"
    | "woodblock"
    | "poster"
    | "literature"
    | "poem"
    | "drawing"
    | "sculpture"
    | "comic";
  image?: string;
  imageCredit?: string;
  imageHref?: string;
  source_url?: string;
};

export const ART_WORKS: ArtWork[] = [
  {
    title: "Tournée du Chat Noir",
    artist: "Théophile Steinlen",
    year: "1896",
    blurb:
      "An advertising poster for the touring Chat Noir cabaret of Paris, dominated by a single silhouetted black tom with a glowing yellow eye. It became one of the most recognisable cat images ever printed.",
    medium: "poster",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/99/Th%C3%A9ophile-Alexandre_Steinlen_-_Tourn%C3%A9e_du_Chat_Noir_de_Rodolphe_Salis_%28Tour_of_Rodolphe_Salis%27_Chat_Noir%29_-_Google_Art_Project.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Th%C3%A9ophile-Alexandre_Steinlen_-_Tourn%C3%A9e_du_Chat_Noir_de_Rodolphe_Salis_(Tour_of_Rodolphe_Salis%27_Chat_Noir)_-_Google_Art_Project.jpg",
    source_url: "https://en.wikipedia.org/wiki/Le_Chat_Noir",
  },
  {
    title: "Cats at the Play",
    artist: "Louis Wain",
    year: "c. 1900",
    blurb:
      "Wain spent decades drawing anthropomorphic cats in Edwardian society — theatregoers, footballers, cricketers. His later, psychedelic kaleidoscope-cats are often (incorrectly) attributed to his schizophrenia, but they remain one of the strangest, most joyful corners of cat art.",
    medium: "drawing",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/48/Louis_Wain_Cats_at_the_play.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Louis_Wain_Cats_at_the_play.jpg",
    source_url: "https://en.wikipedia.org/wiki/Louis_Wain",
  },
  {
    title: "My Wife's Lovers",
    artist: "Carl Kahler",
    year: "1891",
    blurb:
      "A vast, almost two-metre-wide oil painting featuring 42 of Kate Birdsall Johnson's pampered cats. Commissioned for $5,000 in 1891, it remains the most famous cat painting in the world — and one of the most expensive ever auctioned.",
    medium: "painting",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/31/Carl_Kahler_-_My_Wife%27s_Lovers.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Carl_Kahler_-_My_Wife%27s_Lovers.jpg",
    source_url: "https://en.wikipedia.org/wiki/My_Wife%27s_Lovers",
  },
  {
    title: "The Cats' Rendezvous (Le Rendez-vous des chats)",
    artist: "Édouard Manet",
    year: "1868",
    blurb:
      "Two cats — one white, one black — meeting on a Parisian rooftop. Manet drew the original as a poster for Champfleury's book on cats, and the bold, almost cartoonish line work was startling for its day.",
    medium: "drawing",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/20/Manet_-_The_Cats%27_Rendezvous%2C_32.472.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Manet_-_The_Cats%27_Rendezvous,_32.472.jpg",
    source_url: "https://en.wikipedia.org/wiki/%C3%89douard_Manet",
  },
  {
    title: "Cats Suggested as the Fifty-Three Stations of the Tōkaidō",
    artist: "Utagawa Kuniyoshi",
    year: "1850",
    blurb:
      "A delightful triptych in which each post-station of the Tōkaidō road is represented by a cat doing something punning or pictorial. Kuniyoshi was famously cat-obsessed and kept several in his studio at all times.",
    medium: "woodblock",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/2f/Cats_suggested_as_the_fifty-three_stations_of_the_Tokaido.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Cats_suggested_as_the_fifty-three_stations_of_the_Tokaido.jpg",
    source_url: "https://en.wikipedia.org/wiki/Utagawa_Kuniyoshi",
  },
  {
    title: "Cats Forming the Characters for Catfish (Namazu)",
    artist: "Utagawa Kuniyoshi",
    year: "c. 1842",
    blurb:
      "A famous ukiyo-e print in which a group of cats curl, stretch and tangle their bodies into the kanji for 'catfish'. It is one of the earliest examples of a cat picture that is also a visual pun.",
    medium: "woodblock",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Cats_forming_the_caracters_for_catfish.jpg/960px-Cats_forming_the_caracters_for_catfish.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Cats_forming_the_caracters_for_catfish.jpg",
    source_url: "https://en.wikipedia.org/wiki/Utagawa_Kuniyoshi",
  },
  {
    title: "Woman with a Cat",
    artist: "Pierre-Auguste Renoir",
    year: "c. 1875",
    blurb:
      "A young woman drowses with a tabby curled against her chest, her cheek pressed into its fur. Renoir painted cats often — they were the perfect excuse for the soft, blurred warmth that makes his portraits so tender.",
    medium: "painting",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/a5/Auguste_Renoir%2C_Woman_with_a_Cat%2C_c._1875%2C_NGA_37637.jpg",
    imageCredit: "CC0",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Auguste_Renoir,_Woman_with_a_Cat,_c._1875,_NGA_37637.jpg",
    source_url: "https://en.wikipedia.org/wiki/Pierre-Auguste_Renoir",
  },
  {
    title: "Interior scenes with the family cat",
    artist: "Édouard Vuillard",
    year: "1890s–1910s",
    blurb:
      "The Nabi painter Vuillard tucked cats into many of his intimate domestic scenes — a striped tail on a patterned sofa, a loaf-shaped silhouette by a window. The cat was, for him, part of the wallpaper of Parisian bourgeois life.",
    medium: "painting",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/fd/Edouard_Vuillard_-_La_causette_%28The_Chat%29_-_GMA_2934_-_National_Galleries_of_Scotland.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Edouard_Vuillard_-_La_causette_(The_Chat)_-_GMA_2934_-_National_Galleries_of_Scotland.jpg",
    source_url: "https://en.wikipedia.org/wiki/%C3%89douard_Vuillard",
  },
  {
    title: "The Cat Nap",
    artist: "Henriette Ronner-Knip",
    year: "c. 1880s",
    blurb:
      "A Dutch-Belgian painter who built an entire career on the cat as subject. Her plump, plush kittens spilling out of baskets defined the Victorian cat-genre painting and made her independently wealthy.",
    medium: "painting",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/76/Henriette_ronner-knip_cat_nap.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Henriette_ronner-knip_cat_nap.jpg",
    source_url: "https://en.wikipedia.org/wiki/Henri%C3%ABtte_Ronner-Knip",
  },
  {
    title: "Cat Catching a Bird",
    artist: "Pablo Picasso",
    year: "1939",
    blurb:
      "A snarling, splay-toed cat with a thrashing bird in its jaws — painted on the eve of the Second World War. Picasso saw the cat as a symbol of brute appetite, and the painting hits you in the chest.",
    medium: "painting",
    source_url: "https://en.wikipedia.org/wiki/Pablo_Picasso",
  },
  {
    title: "The Cheshire Cat",
    artist: "John Tenniel (after Lewis Carroll)",
    year: "1865",
    blurb:
      "Tenniel's original illustration of the grinning cat in the tree, drawn for the first edition of Alice's Adventures in Wonderland. Generations later, the disembodied smile is still shorthand for cat-shaped mischief.",
    medium: "drawing",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/1e/Cheshire_Cat_Tenniel.png",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cheshire_Cat_Tenniel.png",
    source_url: "https://en.wikipedia.org/wiki/Cheshire_Cat",
  },
  {
    title: "The Tale of Tom Kitten",
    artist: "Beatrix Potter",
    year: "1907",
    blurb:
      "Potter's third cat-led picture book follows Tom and his sisters as they ruin their party clothes within minutes of being dressed. The watercolours are still some of the gentlest, most observant cat drawings in children's literature.",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/48/The_Tale_of_Tom_Kitten_cover.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:The_Tale_of_Tom_Kitten_cover.jpg",
    source_url: "https://en.wikipedia.org/wiki/The_Tale_of_Tom_Kitten",
  },
  {
    title: "Old Possum's Book of Practical Cats",
    artist: "T. S. Eliot",
    year: "1939",
    blurb:
      "Eliot wrote these whimsical cat poems — Macavity, Mr Mistoffelees, Bustopher Jones — as letters to his godchildren. Decades later they became the bones of Andrew Lloyd Webber's musical Cats.",
    medium: "poem",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/T.S._Eliot%2C_1923.JPG/960px-T.S._Eliot%2C_1923.JPG",
    imageCredit: "Lady Ottoline Morrell, Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:T.S._Eliot,_1923.JPG",
    source_url: "https://en.wikipedia.org/wiki/Old_Possum%27s_Book_of_Practical_Cats",
  },
  {
    title: "The illustrated cats of Edward Gorey",
    artist: "Edward Gorey",
    year: "1960s–1990s",
    blurb:
      "Gorey lived with up to six cats and drew them constantly — perched on Edwardian furniture, judging Victorian children, lurking in cross-hatched corners. His cats are simultaneously affectionate, sinister and very, very still.",
    medium: "drawing",
    source_url: "https://en.wikipedia.org/wiki/Edward_Gorey",
  },
  {
    title: "Hemingway's polydactyl cats",
    artist: "Ernest Hemingway (and descendants)",
    year: "1930s–present",
    blurb:
      "Hemingway was gifted a six-toed white tom named Snow White by a ship's captain in the 1930s. Roughly fifty of Snow White's descendants still roam the writer's house and gardens in Key West — many of them still polydactyl.",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/86/Cat_relaxing_in_front_of_the_Hemingway_House-_Key_West%2C_Florida_%287294386514%29.jpg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Cat_relaxing_in_front_of_the_Hemingway_House-_Key_West,_Florida_(7294386514).jpg",
    source_url: "https://en.wikipedia.org/wiki/Ernest_Hemingway_House",
  },
  {
    title: "Jeoffry, from Jubilate Agno",
    artist: "Christopher Smart",
    year: "1759–1763",
    blurb:
      "Written in an asylum, Smart's long religious poem includes a sublime tribute to his cat Jeoffry: 'For I will consider my Cat Jeoffry…'. It is probably the most loving cat passage in the English language.",
    medium: "poem",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Christopher_Smart_from_NPG_retouched.jpeg/960px-Christopher_Smart_from_NPG_retouched.jpeg",
    imageCredit: "Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Christopher_Smart_from_NPG_retouched.jpeg",
    source_url: "https://en.wikipedia.org/wiki/Jubilate_Agno",
  },
  {
    title: "Le Chat (from Les Fleurs du mal)",
    artist: "Charles Baudelaire",
    year: "1857",
    blurb:
      "Baudelaire wrote three cat poems for Les Fleurs du mal, treating the cat as a small, household sphinx — equal parts sensuality, mystery and disdain. He famously believed all great Parisian apartments needed one.",
    medium: "poem",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Fleurs_du_mal.jpg/960px-Fleurs_du_mal.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Fleurs_du_mal.jpg",
    source_url: "https://en.wikipedia.org/wiki/Les_Fleurs_du_mal",
  },
  {
    title: "The Cat that Walked by Himself",
    artist: "Rudyard Kipling",
    year: "1902",
    blurb:
      "A Just So Story explaining why the cat — alone of all the wild animals — would never quite submit to humans. 'I am the Cat who walks by himself, and all places are alike to me.'",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Illustration_to_The_Cat_that_Walked_by_Himself_%28Doubleday_ed.%29.jpg/960px-Illustration_to_The_Cat_that_Walked_by_Himself_%28Doubleday_ed.%29.jpg",
    imageCredit: "Joseph M. Gleeson, Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Illustration_to_The_Cat_that_Walked_by_Himself_(Doubleday_ed.).jpg",
    source_url:
      "https://en.wikipedia.org/wiki/Just_So_Stories#The_Cat_that_Walked_by_Himself",
  },
  {
    title: "Alice's Adventures in Wonderland",
    artist: "Lewis Carroll",
    year: "1865",
    blurb:
      "Home to two of literature's most famous cats — Alice's bewildered tabby Dinah and the cryptic, grinning Cheshire Cat who can vanish at will. The Cheshire Cat alone has shaped every grinning cartoon cat since.",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/be/Alice_in_Wonderland_with_Cheshire_Cat.png",
    imageCredit: "John Tenniel, Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Alice_in_Wonderland_with_Cheshire_Cat.png",
    source_url: "https://en.wikipedia.org/wiki/Alice%27s_Adventures_in_Wonderland",
  },
  {
    title: "I Am a Cat (Wagahai wa neko de aru)",
    artist: "Natsume Sōseki",
    year: "1905–1906",
    blurb:
      "A nameless house cat narrates this Meiji-era satire of Japanese intellectuals, observing his hapless human family with bottomless condescension. It made Sōseki famous and remains one of Japan's best-loved novels.",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/ad/Illustration_of_%22I_Am_a_Cat%22_by_Asai_Ch%C5%AB.jpg",
    imageCredit: "Asai Chū, Public domain",
    imageHref:
      "https://commons.wikimedia.org/wiki/File:Illustration_of_%22I_Am_a_Cat%22_by_Asai_Ch%C5%AB.jpg",
    source_url: "https://en.wikipedia.org/wiki/I_Am_a_Cat",
  },
  {
    title: "La Chatte",
    artist: "Colette",
    year: "1933",
    blurb:
      "A short novel about a young husband who loves his Russian Blue, Saha, more than his bride — with predictable, jealous consequences. Colette herself adored cats and wrote about them all her life.",
    medium: "literature",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Colette_1932_%283%29.jpg/960px-Colette_1932_%283%29.jpg",
    imageCredit: "Public domain",
    imageHref: "https://commons.wikimedia.org/wiki/File:Colette_1932_(3).jpg",
    source_url: "https://en.wikipedia.org/wiki/Colette",
  },
  {
    title: "Kafka on the Shore",
    artist: "Haruki Murakami",
    year: "2002",
    blurb:
      "Cats appear throughout Murakami's fiction, but Kafka on the Shore puts them at the centre: an old man named Nakata can speak with them, and the strays of suburban Tokyo know more about the plot than anyone else.",
    medium: "literature",
    source_url: "https://en.wikipedia.org/wiki/Kafka_on_the_Shore",
  },
  {
    title: "Henry, the Crime Cat",
    artist: "Edward Gorey",
    year: "1981",
    blurb:
      "A small, hand-bound Gorey booklet starring a thoroughly criminal black cat called Henry. It is, like most of Gorey's cat work, simultaneously droll, macabre and inexplicably tender.",
    medium: "drawing",
    source_url: "https://en.wikipedia.org/wiki/Edward_Gorey",
  },
];
