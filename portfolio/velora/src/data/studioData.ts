export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  area: string;
  image: string;
  alt: string;
  summary: string;
}

export interface DisciplineItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  deliverables: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface CommissionTier {
  duration: string;
  title: string;
  description: string;
  scope: string;
}

export interface PrincipalItem {
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "oakdale-residence",
    title: "Oakdale Residence",
    subtitle: "Modern Scandinavian Living",
    location: "Frederiksberg, Copenhagen",
    year: "2025",
    area: "240 m²",
    image: "/demos/velora/images/our-work-3.jpg",
    alt: "Oakdale Residence living room with curved cream sofa and floating oak shelves",
    summary:
      "A sun-washed family residence anchored by hand-troweled limewash plaster, floating white-oiled oak shelving, and soft bouclé seating.",
  },
  {
    slug: "fjord-house",
    title: "Fjord House",
    subtitle: "Minimalist Retreat",
    location: "Bygdøy, Oslo",
    year: "2024",
    area: "310 m²",
    image: "/demos/velora/images/our-work-4.jpg",
    alt: "Fjord House minimalist retreat with tall gabled windows and fireplace",
    summary:
      "Coastal timber retreat framing tall gabled views over the Oslo Fjord, pairing a monolithic plaster hearth with slow-grown Douglas fir.",
  },
  {
    slug: "harbor-view",
    title: "Harbor View",
    subtitle: "Restored Luxury Apartment",
    location: "Nyhavn, Copenhagen",
    year: "2024",
    area: "185 m²",
    image: "/demos/velora/images/our-work-5.jpg",
    alt: "Harbor View restored luxury apartment with plaster walls and cove lighting",
    summary:
      "Restored 19th-century waterfront apartment where recessed cove illumination and brushed bronze hardware elevate historic proportions.",
  },
  {
    slug: "nordic-villa",
    title: "The Nordic Villa",
    subtitle: "Architectural Elegance",
    location: "Hellerup, Denmark",
    year: "2023",
    area: "390 m²",
    image: "/demos/velora/images/our-work-6.jpg",
    alt: "The Nordic Villa architectural dining space",
    summary:
      "Full-scale residential architecture uniting honed limestone surfaces, custom fluted oak joinery, and seamless garden transitions.",
  },
];

export const DISCIPLINES: DisciplineItem[] = [
  {
    title: "Interior Architecture & Spatial Planning",
    description:
      "We reimagine floor plans, structural openings, and circulation to bring natural daylight deep into every room. Our architects manage full CAD documentation, lighting layouts, and municipal permitting.",
    image: "/demos/velora/images/services-2.jpg",
    alt: "Architectural floor plans, limewash plaster tiles, and bronze hardware on oak table",
    deliverables: [
      "Spatial reconfiguration & extensions",
      "Daylight & architectural lighting plans",
      "Permit & tender documentation",
      "On-site contractor coordination",
    ],
  },
  {
    title: "Bespoke Millwork & Material Curation",
    description:
      "From architectural kitchens and limewash hearth surrounds to built-in wardrobes, we design custom joinery tailored to each residence and source furniture directly from Nordic and European workshops.",
    image: "/demos/velora/images/services-3.jpg",
    alt: "Custom fluted Scandinavian oak cabinetry with honed limestone countertop",
    deliverables: [
      "Custom oak kitchens & cabinetry",
      "Hearth & stonework detailing",
      "Limewash & mineral surface specification",
      "Bespoke furniture & textile sourcing",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discovery & Brief",
    description:
      "Site survey, solar orientation study, and alignment on architectural scope, budget, and timeline.",
  },
  {
    title: "Concept & Materiality",
    description:
      "Spatial layouts, 3D daylight studies, and physical material boards of oak, stone, plaster, and linen.",
  },
  {
    title: "Technical Drawings",
    description:
      "Detailed joinery elevations, electrical and cove lighting schedules, and contractor tender packages.",
  },
  {
    title: "Site Supervision",
    description:
      "Regular site inspections, artisan coordination, and final furniture placement through handover.",
  },
];

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    duration: "12–18 MONTHS",
    title: "Full Architectural Commission",
    description:
      "Complete architectural remodeling, custom millwork, lighting design, and site supervision for new builds or historic restorations.",
    scope: "Concept through Handover",
  },
  {
    duration: "4–8 MONTHS",
    title: "Interior Curation & Millwork",
    description:
      "Surface finishes, custom cabinetry, lighting fixtures, and curated furniture and art placement for structurally complete spaces.",
    scope: "Materiality & Furnishings",
  },
  {
    duration: "4–6 WEEKS",
    title: "Advisory & Feasibility",
    description:
      "Pre-acquisition spatial assessment, architectural concept sketches, and preliminary budget and phasing guidance.",
    scope: "Early-Stage Direction",
  },
];

export const PRACTICE_METRICS = [
  { value: "14", label: "Years" },
  { value: "48", label: "Residences" },
  { value: "2", label: "Studios" },
];

export const MATERIAL_DISCIPLINES = [
  {
    title: "Nordic Timber",
    description:
      "Slow-grown Dinesen oak and Douglas fir finished in natural lye and white oil for quiet warmth underfoot.",
  },
  {
    title: "Limewash Plaster",
    description:
      "Breathable mineral wall finishes applied by hand to soften northern daylight and anchor hearth volumes.",
  },
  {
    title: "Architectural Light",
    description:
      "Recessed cove illumination and sculptural pendants calibrated to shift seamlessly from crisp morning to hearth-lit evening.",
  },
];

export const PRINCIPALS: PrincipalItem[] = [
  {
    name: "Astrid Lindqvist",
    role: "Founding Partner & Lead Architect",
    bio: "Trained at the Royal Danish Academy in Copenhagen, Astrid leads spatial architecture, daylighting studies, and historic apartment restorations across Scandinavia.",
    image: "/demos/velora/images/about-us-2.jpg",
    alt: "Astrid Lindqvist, Founding Partner and Lead Architect",
  },
  {
    name: "Henrik Solberg",
    role: "Partner & Interior Director",
    bio: "With a background in bespoke furniture joinery, Henrik directs material curation, custom millwork, and tactile textile pairings from our Oslo atelier.",
    image: "/demos/velora/images/about-us-3.jpg",
    alt: "Henrik Solberg, Partner and Interior Director",
  },
];
