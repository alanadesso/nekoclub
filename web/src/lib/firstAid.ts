// Cat first-aid & emergency basics. EDUCATIONAL ONLY — these notes describe what
// you can do until you reach professional veterinary help. They are not a substitute
// for a vet. When in doubt, call your vet or a poison hotline first; ask your vet
// before giving any medication or home remedy.

export type Emergency = {
  slug: string;
  emoji: string;
  title: string;
  signs: string[];
  whatToDo: string[];
  whatNotToDo: string[];
  urgency: "vet-now" | "vet-today" | "watch-and-call";
};

export const EMERGENCIES: Emergency[] = [
  {
    slug: "choking",
    emoji: "🫁",
    title: "Choking",
    signs: [
      "Frantic pawing at the mouth",
      "Loud retching or coughing without producing anything",
      "Open-mouth panic and blue-tinged gums",
      "Sudden collapse",
    ],
    whatToDo: [
      "Restrain the cat gently in a towel and look inside the mouth for a visible object",
      "If you can clearly see and grasp it, remove it with tweezers or fingers — only if it comes out easily",
      "If you can't see it, hold the cat upside down by the hips and give a few firm pats between the shoulder blades",
      "For an unconscious cat, place them on their side and head straight to the nearest emergency vet",
    ],
    whatNotToDo: [
      "Don't blindly stick fingers down the throat — you can push the object deeper",
      "Don't try human-style abdominal thrusts on a tiny cat without training",
    ],
    urgency: "vet-now",
  },
  {
    slug: "bleeding",
    emoji: "🩸",
    title: "Bleeding (serious wound)",
    signs: [
      "Visible blood flowing from a wound",
      "Soaking-wet fur with no other source",
      "Pale gums or fast shallow breathing",
      "Trail of blood across the floor",
    ],
    whatToDo: [
      "Press a clean cloth or gauze pad firmly over the wound for at least 3-5 minutes",
      "If blood soaks through, add another layer on top rather than peeling the first away",
      "Wrap a snug (not tourniquet-tight) bandage to hold pressure if you need both hands",
      "Keep the cat warm, calm, and in a carrier on the way to the vet",
    ],
    whatNotToDo: [
      "Don't apply a true tourniquet — it can do more harm than good without training",
      "Don't peek under the dressing every minute; that restarts the bleed",
    ],
    urgency: "vet-now",
  },
  {
    slug: "heatstroke",
    emoji: "🥵",
    title: "Heatstroke",
    signs: [
      "Panting heavily or open-mouth breathing",
      "Bright red gums and drooling",
      "Wobbly or unsteady on the feet",
      "Vomiting or collapse",
    ],
    whatToDo: [
      "Move the cat into shade or air-conditioning right away",
      "Wet the fur (especially belly, paws, and ears) with cool — not icy — water",
      "Offer small sips of cool water if the cat is alert",
      "Get to the vet immediately; heatstroke organ damage can show up hours later",
    ],
    whatNotToDo: [
      "Don't plunge the cat into ice water — rapid cooling can cause shock",
      "Don't force water down an unconscious cat's throat",
    ],
    urgency: "vet-now",
  },
  {
    slug: "poisoning",
    emoji: "☠️",
    title: "Poisoning suspected",
    signs: [
      "Drooling, vomiting, or sudden diarrhoea",
      "Trembling, twitching, or seizures",
      "Disoriented or unresponsive",
      "You found chewed packaging, a plant, or spilled product",
    ],
    whatToDo: [
      "Take the cat away from the substance and bring the packaging or a sample with you",
      "Phone a pet poison hotline or your vet right now and follow their instructions exactly",
      "Note the time of exposure, the amount, and any symptoms you've seen",
      "Drive straight to the vet — keep the cat warm and quiet in a carrier",
    ],
    whatNotToDo: [
      "Don't make the cat vomit unless a vet or hotline specifically tells you to",
      "Don't give milk, salt water, or home remedies — many make things worse",
    ],
    urgency: "vet-now",
  },
  {
    slug: "seizure",
    emoji: "⚡",
    title: "Seizure",
    signs: [
      "Sudden collapse with stiff or paddling legs",
      "Loss of consciousness or staring blankly",
      "Drooling, urinating, or defecating involuntarily",
      "Confused, wobbly behaviour afterwards",
    ],
    whatToDo: [
      "Clear furniture and hard objects away so the cat can't injure themselves",
      "Time the seizure — note start and end on your phone",
      "Dim the lights and keep noise low; speak softly nearby",
      "Once it ends, place the cat in a carrier on a soft towel and head to the vet",
    ],
    whatNotToDo: [
      "Don't put your hand in the cat's mouth — they won't swallow their tongue",
      "Don't try to restrain a seizing cat; just keep the space around them safe",
    ],
    urgency: "vet-now",
  },
  {
    slug: "difficulty-breathing",
    emoji: "😮‍💨",
    title: "Difficulty breathing",
    signs: [
      "Open-mouth breathing in a cat at rest",
      "Visible belly heaving with each breath",
      "Blue or grey gums and tongue",
      "Reluctant to lie down — sits with elbows out",
    ],
    whatToDo: [
      "Keep the cat as still and calm as possible — stress makes breathing worse",
      "Carry them in an open-topped carrier or towel, not pressed against your chest",
      "Drive carefully but quickly to the nearest emergency vet",
      "Call ahead so the clinic can be ready with oxygen",
    ],
    whatNotToDo: [
      "Don't try home oxygen, inhalers, or human medication",
      "Don't insist on putting them on their back to examine them",
    ],
    urgency: "vet-now",
  },
  {
    slug: "hit-by-car",
    emoji: "🚗",
    title: "Hit by car",
    signs: [
      "Obvious limb injuries or limping",
      "Pale or grey gums (shock)",
      "Bleeding from mouth, nose, or wounds",
      "Reluctant to move, or apparently unhurt but distant",
    ],
    whatToDo: [
      "Slide a board or stiff card under the cat to act as a stretcher, keeping the spine straight",
      "Wrap them loosely in a towel or blanket to reduce shock",
      "Drive to the vet immediately — even cats that look fine can have internal injuries",
      "Keep talking softly; familiar voice reduces panic",
    ],
    whatNotToDo: [
      "Don't lift by the legs or scruff if there's any chance of spinal injury",
      "Don't wait to see if they recover at home — internal bleeding can be silent",
    ],
    urgency: "vet-now",
  },
  {
    slug: "urinary-blockage",
    emoji: "🚽",
    title: "Urinary blockage (male cat straining)",
    signs: [
      "Repeatedly going to the litter tray and producing nothing",
      "Crying or yowling while squatting",
      "Licking at the genital area",
      "Vomiting, hiding, or refusing food in a previously normal cat",
    ],
    whatToDo: [
      "Treat this as a true emergency — a blocked male cat can die within 24-48 hours",
      "Phone your vet right now to say you suspect a urinary blockage",
      "Transport the cat in a carrier to the nearest open clinic",
      "Note when they last urinated and when symptoms started",
    ],
    whatNotToDo: [
      "Don't squeeze or massage the belly to try to help — you can rupture the bladder",
      "Don't 'wait until morning' — this one really is a now problem",
    ],
    urgency: "vet-now",
  },
  {
    slug: "eye-injury",
    emoji: "👁️",
    title: "Eye injury",
    signs: [
      "Squinting or keeping one eye closed",
      "Excessive tearing or discharge",
      "Visible scratch, cloudiness, or a foreign object",
      "Pawing at the eye",
    ],
    whatToDo: [
      "Stop the cat from rubbing — an Elizabethan collar or a snug towel wrap helps",
      "Gently rinse with sterile saline if you have it (the same kind sold for contact lenses)",
      "Cover loosely with a clean damp cloth on the way to the vet",
      "Get same-day veterinary care — eye injuries worsen quickly",
    ],
    whatNotToDo: [
      "Don't use human eye drops, especially anything with redness-reducing ingredients",
      "Don't try to remove an embedded object yourself",
    ],
    urgency: "vet-today",
  },
  {
    slug: "insect-sting",
    emoji: "🐝",
    title: "Insect sting",
    signs: [
      "Sudden swelling, often on the face or paw",
      "Pawing at the sting site",
      "Mild limping if stung on a foot",
      "In rare cases: difficulty breathing or collapse (allergic reaction)",
    ],
    whatToDo: [
      "If you can see a stinger, scrape it out sideways with a credit card rather than tweezing",
      "Apply a cool damp cloth for a few minutes to ease swelling",
      "Watch closely for 30 minutes — face swelling that worsens needs a vet",
      "If breathing changes or the cat collapses, treat as a vet-now emergency",
    ],
    whatNotToDo: [
      "Don't give human antihistamines without asking your vet for a safe dose",
      "Don't squeeze the sting — it pumps more venom in",
    ],
    urgency: "watch-and-call",
  },
  {
    slug: "burn",
    emoji: "🔥",
    title: "Burn",
    signs: [
      "Red, blistered, or singed skin",
      "Patches of burned or missing fur",
      "Cat licking one area constantly",
      "Smell of singed hair",
    ],
    whatToDo: [
      "Run cool (not cold) water over the burn for at least 10 minutes",
      "Cover with a clean damp non-fluffy cloth",
      "Keep the cat warm and calm — burns drive body temperature down",
      "Head to the vet; even small burns easily get infected",
    ],
    whatNotToDo: [
      "Don't apply butter, oil, or human burn creams",
      "Don't pop blisters",
    ],
    urgency: "vet-today",
  },
  {
    slug: "hypothermia",
    emoji: "🥶",
    title: "Hypothermia",
    signs: [
      "Shivering, then sudden stillness",
      "Cold ears, paws, and tail",
      "Weak, slow, or wobbly movements",
      "Pale gums and shallow breathing",
    ],
    whatToDo: [
      "Bring the cat inside and dry them off if wet, gently with towels",
      "Wrap in a warmed (not hot) blanket — a hot-water bottle covered in a towel helps",
      "Warm the room rather than putting the cat directly on a heat source",
      "Phone the vet for guidance; severe cases need professional rewarming",
    ],
    whatNotToDo: [
      "Don't use a hair dryer on hot or hold heat pads directly against bare skin",
      "Don't give alcohol or 'warming' rubs — they cool the cat further",
    ],
    urgency: "vet-today",
  },
  {
    slug: "drowning",
    emoji: "🌊",
    title: "Drowning / near-drowning",
    signs: [
      "Soaked, limp, and unresponsive",
      "Water dribbling from mouth or nose",
      "Choking, coughing, or gasping",
      "Blue or grey gums",
    ],
    whatToDo: [
      "Hold the cat head-down by the hips for 10-15 seconds to let water drain",
      "Clear the mouth and nose gently with a cloth",
      "If not breathing, give small puffs of breath into the nose with the mouth closed (one every 3-5 seconds)",
      "Rush to the emergency vet — secondary lung problems develop hours later",
    ],
    whatNotToDo: [
      "Don't assume the cat is fine just because they revive — fluid in the lungs can be deadly later",
      "Don't waste time trying to dry them fully; warmth and oxygen come first",
    ],
    urgency: "vet-now",
  },
  {
    slug: "vomiting-diarrhoea",
    emoji: "🤢",
    title: "Vomiting or diarrhoea",
    signs: [
      "Repeated vomiting over several hours",
      "Diarrhoea with blood or unusual colour",
      "Lethargy or hiding",
      "Refusing food and water for more than 12-24 hours",
    ],
    whatToDo: [
      "Remove food for 4-6 hours but keep fresh water available",
      "Reintroduce small bland meals (plain cooked chicken, a little rice) once the vomiting settles",
      "Watch hydration: gently pinch the scruff — if it stays tented, head to the vet",
      "Call your vet the same day if there's blood, the cat is small or kitten-aged, or symptoms last beyond 24 hours",
    ],
    whatNotToDo: [
      "Don't give human anti-diarrhoea medication",
      "Don't ignore a kitten with diarrhoea — they dehydrate fast",
    ],
    urgency: "watch-and-call",
  },
];

export const KIT_ITEMS: { item: string; why: string }[] = [
  { item: "Sterile gauze pads", why: "For pressing on wounds and covering scrapes." },
  { item: "Self-adhesive vet wrap", why: "Sticks to itself, not fur — perfect for securing dressings." },
  { item: "Sterile saline solution", why: "For flushing eyes and rinsing minor wounds." },
  { item: "Blunt-tipped scissors", why: "For trimming matted fur or cutting bandage tape safely." },
  { item: "Tweezers", why: "Useful for splinters, ticks, and removing visible stingers." },
  { item: "Soft blanket or towel", why: "Calms a stressed cat and doubles as a stretcher or sling." },
  { item: "Sturdy carrier", why: "Safe, secure transport — line it with a familiar-smelling towel." },
  { item: "Digital thermometer", why: "A cat's normal temperature is around 38-39°C (100.5-102.5°F)." },
  { item: "Water-based lubricant", why: "For lubricating a thermometer or rinsing chemicals from fur." },
  { item: "Plastic syringe (no needle)", why: "For giving water or vet-prescribed liquid medication." },
  {
    item: "Hydrogen peroxide 3% (only with vet instruction)",
    why: "Sometimes used to induce vomiting under direct vet guidance — never use without calling first.",
  },
  { item: "Styptic powder or pencil", why: "Stops bleeding from a torn claw or small nick." },
  {
    item: "Contact card with vet + poison-hotline numbers",
    why: "Stick it inside the lid of the kit so panic doesn't slow you down.",
  },
  { item: "Spare microfibre towels", why: "Useful for wrapping, drying, restraining gently, and warming." },
];

export const POISON_HOTLINES: { region: string; name: string; phone: string; url: string }[] = [
  {
    region: "US",
    name: "ASPCA Animal Poison Control Center",
    phone: "(888) 426-4435",
    url: "https://www.aspca.org/pet-care/animal-poison-control",
  },
  {
    region: "US",
    name: "Pet Poison Helpline",
    phone: "(855) 764-7661",
    url: "https://www.petpoisonhelpline.com/",
  },
  {
    region: "UK",
    name: "Animal PoisonLine",
    phone: "01202 509000",
    url: "https://www.animalpoisonline.co.uk/",
  },
  {
    region: "EU",
    name: "ESVCE — directory of national vet networks",
    phone: "Local vet referral",
    url: "https://www.esvce.org/",
  },
  {
    region: "AU",
    name: "Animal Poisons Helpline",
    phone: "1300 869 738",
    url: "https://animalpoisons.com.au/",
  },
];

export const DISCLAIMER =
  "Educational info only — always call your vet or a poison hotline first, and ask your vet before giving any medication or home remedy.";
