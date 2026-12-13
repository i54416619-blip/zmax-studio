export interface TastingCourse {
  id: string;
  number: string;
  title: string;
  description: string;
  winePairing: string;
  sommelierNote: string;
  detailHref?: string;
}

export interface PairingPour {
  id: string;
  pourLabel: string;
  classicTitle: string;
  classicMeta: string;
  classicNote: string;
  rareTitle: string;
  rareMeta: string;
  rareNote: string;
  origin: string;
  serving: string;
}

export interface CourseDetailItem {
  id: "1" | "4";
  paddedNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  season: string;
  temp: string;
  dietary: string;
  primary: string;
  garnish: string;
  wine: string;
  wineNote: string;
}

export const TASTING_COURSES: TastingCourse[] = [
  {
    id: "1",
    number: "1.",
    title: "Oyster / Seaweed / Shiso",
    description:
      "Poached Gillardeau oyster, kombu dashi, pickled shiso leaf, cold-pressed sea buckthorn.",
    winePairing: "Aperçu Pleyber, Blanc de Blancs",
    sommelierNote:
      "Chalky minerality and fine brioche mousse lift the saline sweetness of the oyster.",
    detailHref: "/courses?course=1",
  },
  {
    id: "2",
    number: "2.",
    title: "Beet / Goat Cured / Saffron",
    description:
      "Salt-baked heirloom beet, aged goat curd, smoked pomegranate reduction, saffron oil.",
    winePairing: "Sommelier's Grand Cru Chablis",
    sommelierNote:
      "Bright citrus acidity cuts through the richness of the aged goat curd.",
  },
  {
    id: "3",
    number: "3.",
    title: "Scallop / Lobster",
    description:
      "Hand-dived Orkney scallop, butter-poached lobster tail, saffron emulsion, juniper oil.",
    winePairing: "Saffron Brut, Meursault 1er Cru",
    sommelierNote:
      "Toasted hazelnut and subtle oak mirror the brown-butter lobster glaze.",
  },
  {
    id: "4",
    number: "4.",
    title: "The Forest Floor",
    description:
      "Cured venison loin, wild chanterelle mushroom foam, juniper oil, crisp edible moss.",
    winePairing: "Domaine Armand Rousseau, Gevrey-Chambertin 2015",
    sommelierNote:
      "Earthy Pinot Noir with dark cherry and forest floor aromatics echoing the venison.",
    detailHref: "/courses?course=4",
  },
];

export const PAIRING_POURS: PairingPour[] = [
  {
    id: "01",
    pourLabel: "Pour 01 · Oyster / Shiso",
    classicTitle: "Aperçu Pleyber",
    classicMeta: "Blanc de Blancs · 2016",
    classicNote:
      "Chalk-driven Côte des Blancs Champagne with razor-sharp salinity and toasted brioche that mirrors the kombu dashi.",
    rareTitle: "Krug Clos du Mesnil",
    rareMeta: "Blanc de Blancs · 2008",
    rareNote:
      "Single-vineyard walled clos Champagne offering extraordinary tension, Meyer lemon zest, and lingering oyster-shell minerality.",
    origin: "Chardonnay 100%",
    serving: "90 ml · 8°C",
  },
  {
    id: "02",
    pourLabel: "Pour 02 · Beet / Saffron",
    classicTitle: "Grand Cru Chablis",
    classicMeta: "Les Preuses · 2019",
    classicNote:
      "Kimmeridgian limestone purity cuts cleanly through the aged goat curd while lifting the smoked pomegranate glaze.",
    rareTitle: "Raveneau Les Clos",
    rareMeta: "Grand Cru · 2014",
    rareNote:
      "Iconic cellared Chablis with beeswax, crushed oyster shell, and saffron spice that echoes the heirloom beet reduction.",
    origin: "Chablis, Burgundy",
    serving: "100 ml · 11°C",
  },
  {
    id: "03",
    pourLabel: "Pour 03 · Scallop / Lobster",
    classicTitle: "Meursault 1er Cru",
    classicMeta: "Les Charmes · 2018",
    classicNote:
      "Silky hazelnut and subtle French oak embrace the butter-poached lobster tail and saffron emulsion.",
    rareTitle: "Coche-Dury Perrières",
    rareMeta: "1er Cru · 2015",
    rareNote:
      "Electric flinty reduction and dense orchard fruit that elevates hand-dived Orkney scallop to an unforgettable crescendo.",
    origin: "Côte de Beaune",
    serving: "100 ml · 12°C",
  },
  {
    id: "04",
    pourLabel: "Pour 04 · The Forest Floor",
    classicTitle: "Gevrey-Chambertin",
    classicMeta: "Armand Rousseau · 2015",
    classicNote:
      "Velvet Pinot Noir layered with black cherry, wild chanterelle earthiness, and juniper spice.",
    rareTitle: "Armand Rousseau Chambertin",
    rareMeta: "Grand Cru · 2010",
    rareNote:
      "Benchmark Grand Cru Burgundy with truffle, dried violet, and seamless tannins tailored to cured venison.",
    origin: "Côte de Nuits",
    serving: "110 ml · 16°C",
  },
];

export const COURSE_DETAILS: Record<"1" | "4", CourseDetailItem> = {
  "1": {
    id: "1",
    paddedNumber: "01",
    eyebrow: "Course 01 · Opening Prelude",
    title: "Oyster / Seaweed / Shiso",
    subtitle:
      "Poached Gillardeau oyster in translucent kombu dashi, pickled shiso leaf, and cold-pressed sea buckthorn oil.",
    image: "/demos/the-flavour-house/images/course-oyster-shiso.jpg",
    imageAlt:
      "Poached Gillardeau oyster in translucent kombu dashi with pickled shiso leaf and sea buckthorn oil",
    season: "Coastal Winter",
    temp: "42°C Broth",
    dietary: "Pescatarian",
    primary:
      "Special Gillardeau No. 2 oyster gently poached in roasted kelp and smoked bonito dashi.",
    garnish:
      "Crisp green shiso leaf, wild sea buckthorn pearls, and chive blossom oil.",
    wine: "Aperçu Pleyber · Blanc de Blancs 2016",
    wineNote:
      "Chalky minerality and fine brioche mousse lift the saline sweetness of the oyster.",
  },
  "4": {
    id: "4",
    paddedNumber: "04",
    eyebrow: "Course 04 · Main Progression",
    title: "The Forest Floor",
    subtitle:
      "Cured Sologne venison loin, wild chanterelle mushroom foam, cold-pressed juniper oil, and crisp lichen moss.",
    image: "/demos/the-flavour-house/images/hero-forest-floor.jpg",
    imageAlt:
      "The Forest Floor — cured venison, wild mushroom foam, juniper oil and edible moss on a dark ceramic plate",
    season: "Late Autumn",
    temp: "54°C Core",
    dietary: "Gluten-Free",
    primary:
      "Dry-aged 21-day Sologne venison seared over binchotan charcoal and glazed with juniper jus.",
    garnish:
      "Warm wild chanterelle espuma, pickled pine needles, and dehydrated reindeer moss.",
    wine: "Domaine Armand Rousseau · Gevrey-Chambertin 2015",
    wineNote:
      "Silky red Burgundy with wild blackberry, autumn undergrowth, and fine-grained tannins that frame the venison.",
  },
};
