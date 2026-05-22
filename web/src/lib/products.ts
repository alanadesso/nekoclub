import type { AffiliateProduct } from "@/components/AffiliateCard";

// Real, well-reviewed cat products with their official product pages (no affiliate
// tag yet — add an Amazon Associates / retailer tag to `href` to monetise). Card
// images are freely-licensed *representative* category photos from Wikimedia
// Commons (we don't hotlink retailers' product images — ToS).
export const CAT_PRODUCTS: AffiliateProduct[] = [
  {
    title: "Litter-Robot 4",
    blurb: "Self-cleaning litter box — never scoop again.",
    priceHint: "$$$",
    href: "https://www.litter-robot.com/litter-robot-4.html",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Modkat_Cat_Litter_Box_White_by_Modko.jpg",
    imageCredit: "CC BY-SA 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Modkat_Cat_Litter_Box_White_by_Modko.jpg",
  },
  {
    title: "Feandrea Cat Tree",
    blurb: "Multi-level tower with sisal scratching posts and cosy perches.",
    priceHint: "$$",
    href: "https://www.songmics.com/collections/cat-trees",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/A_pair_of_cats_in_a_cat_tree.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:A_pair_of_cats_in_a_cat_tree.jpg",
  },
  {
    title: "PetSafe Drinkwell Platinum Fountain",
    blurb: "Filtered, free-falling water encourages fussy cats to drink more.",
    priceHint: "$$",
    href: "https://www.petsafe.com/p/drinkwell-platinum-fountain/PWW00-13703/",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f8/Myllissa-Oscar_the_tabby_cat_in_thirst_seeking_water-01.jpg",
    imageCredit: "CC BY-SA 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Myllissa-Oscar_the_tabby_cat_in_thirst_seeking_water-01.jpg",
  },
  {
    title: "Go-Cat Da Bird Wand",
    blurb: "The feather wand that triggers the hunt — endless zoomies.",
    priceHint: "$",
    href: "https://www.dabird.com/",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Cat_playing_with_toy_mouse.jpg",
    imageCredit: "CC BY-SA 4.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Cat_playing_with_toy_mouse.jpg",
  },
  {
    title: "FURminator deShedding Tool",
    blurb: "Removes loose undercoat and tames hairballs.",
    priceHint: "$",
    href: "https://www.furminator.com/products/deshed.aspx",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Brushing_a_female_cat%27s_hair_-_panoramio.jpg",
    imageCredit: "CC BY 3.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Brushing_a_female_cat%27s_hair_-_panoramio.jpg",
  },
  {
    title: "K&H EZ Mount Window Bed",
    blurb: "Suction-cup window hammock — a front-row seat for bird TV.",
    priceHint: "$$",
    href: "https://khpet.com/products/ez-mount-window-bed",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Maple_St_Window_Sill_Cat_New_Orleans.jpg",
    imageCredit: "CC BY 2.0",
    imageHref: "https://commons.wikimedia.org/wiki/File:Maple_St_Window_Sill_Cat_New_Orleans.jpg",
  },
];
