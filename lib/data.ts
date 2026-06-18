import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  ConciergeBell,
  Gem,
  Globe2,
  Plane,
  ShieldCheck,
  Sparkles,
  Utensils,
  Waves
} from "lucide-react";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  flightTime: string;
  season: string;
  image: string;
  alt: string;
  highlights: string[];
  experiences: Array<{
    title: string;
    description: string;
    icon: LucideIcon;
  }>;
  gallery: Array<{
    image: string;
    alt: string;
  }>;
  itineraries: Array<{
    title: string;
    duration: string;
    description: string;
  }>;
};

export const navItems = [
  { href: "/destinations", label: "Destinations" },
  { href: "/cabins", label: "Cabins" },
  { href: "/fleet", label: "Fleet" },
  { href: "/booking", label: "Book a Journey" }
];

const image = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

export const heroImage = image("photo-1436491865332-7a61a109cc05", 2200);
export const loungeImage = image("photo-1556388158-158ea5ccacbd", 1800);
export const fleetHeroImage = image("photo-1569154941061-e231b4725ef1", 2200);

export const destinations: Destination[] = [
  {
    slug: "kyoto-japan",
    name: "Kyoto",
    country: "Japan",
    eyebrow: "Quiet temples, private gardens, ryokan ritual",
    description:
      "A graceful journey through tea houses, cedar paths, and lantern-lit dining.",
    longDescription:
      "Kyoto rewards travelers who move slowly. Aether guests arrive into a curated rhythm of private temple access, seasonal kaiseki, handwritten tea ceremonies, and serene suites framed by garden views.",
    flightTime: "13h 20m from New York",
    season: "March to May, October to November",
    image: image("photo-1493976040374-85c8e12f0c0e", 1800),
    alt: "Traditional Kyoto architecture and gardens during spring",
    highlights: ["Private tea ceremony", "Arashiyama after hours", "Kaiseki tasting"],
    experiences: [
      {
        title: "Dawn Garden Access",
        description: "Enter heritage gardens before the city wakes.",
        icon: Sparkles
      },
      {
        title: "Kaiseki Evenings",
        description: "Seasonal menus arranged with a Michelin-starred host.",
        icon: Utensils
      },
      {
        title: "Cultural Concierge",
        description: "A private guide shapes every temple and atelier visit.",
        icon: ConciergeBell
      }
    ],
    gallery: [
      { image: image("photo-1524413840807-0c3cb6fa808d", 1200), alt: "Kyoto shrine pathway" },
      { image: image("photo-1526481280693-3bfa7568e0f3", 1200), alt: "Japanese temple roofline" },
      { image: image("photo-1545569341-9eb8b30979d9", 1200), alt: "Japanese garden bridge" }
    ],
    itineraries: [
      {
        title: "The Quiet Capital",
        duration: "4 nights",
        description: "Ryokan stay, private temples, seasonal dining, and garden meditation."
      },
      {
        title: "Craft and Ceremony",
        duration: "6 nights",
        description: "A slow exploration of ceramics, tea, textiles, and refined cuisine."
      }
    ]
  },
  {
    slug: "paris-france",
    name: "Paris",
    country: "France",
    eyebrow: "Private ateliers, river light, grand hotel elegance",
    description:
      "An intimate Paris of couture appointments, quiet galleries, and late suppers.",
    longDescription:
      "Aether's Paris is precise and personal: left-bank mornings, private museum access, couture salons, and evenings arranged around discreet dining rooms and glowing city views.",
    flightTime: "7h 10m from New York",
    season: "April to June, September to October",
    image: image("photo-1502602898657-3e91760cbb34", 1800),
    alt: "Paris skyline with the Eiffel Tower at golden hour",
    highlights: ["Private Louvre hour", "Couture atelier", "Seine salon cruise"],
    experiences: [
      {
        title: "Museum Before Hours",
        description: "Curated gallery access away from peak crowds.",
        icon: Gem
      },
      {
        title: "Atelier Access",
        description: "Meet artisans behind couture, fragrance, and leather craft.",
        icon: Sparkles
      },
      {
        title: "Left Bank Dining",
        description: "A sequence of intimate rooms and cellar-led pairings.",
        icon: Utensils
      }
    ],
    gallery: [
      { image: image("photo-1499856871958-5b9627545d1a", 1200), alt: "Paris street and cafe" },
      { image: image("photo-1508057198894-247b23fe5ade", 1200), alt: "Elegant Paris architecture" },
      { image: image("photo-1520939817895-060bdaf4fe1b", 1200), alt: "Paris bridge and river" }
    ],
    itineraries: [
      {
        title: "Paris, Privately",
        duration: "3 nights",
        description: "Museum hours, couture appointments, and a Seine dinner salon."
      },
      {
        title: "Grand Tour of Taste",
        duration: "5 nights",
        description: "From palace breakfast to cellar dinners and market-led cooking."
      }
    ]
  },
  {
    slug: "maldives",
    name: "Maldives",
    country: "Indian Ocean",
    eyebrow: "Overwater calm, reef blue, barefoot precision",
    description:
      "A luminous island escape shaped around privacy, ocean rituals, and stillness.",
    longDescription:
      "The Maldives journey begins with a soft seaplane descent over pale lagoons. Aether arranges discreet transfers, overwater villas, marine encounters, and sunset rituals designed around privacy.",
    flightTime: "18h 40m from London",
    season: "November to April",
    image: image("photo-1514282401047-d79a71a590e8", 1800),
    alt: "Turquoise water and overwater villas in the Maldives",
    highlights: ["Private reef snorkel", "Sunset dhoni", "Overwater spa"],
    experiences: [
      {
        title: "Lagoon Arrival",
        description: "A private transfer into calm water and open sky.",
        icon: Waves
      },
      {
        title: "Marine Guides",
        description: "Snorkel house reefs with conservation-led specialists.",
        icon: ShieldCheck
      },
      {
        title: "Overwater Wellness",
        description: "Spa rituals tuned to tides, moonlight, and silence.",
        icon: Sparkles
      }
    ],
    gallery: [
      { image: image("photo-1573843981267-be1999ff37cd", 1200), alt: "Maldives overwater villa deck" },
      { image: image("photo-1507525428034-b723cf961d3e", 1200), alt: "Clear tropical water" },
      { image: image("photo-1540202404-a2f29016b523", 1200), alt: "Tropical island from above" }
    ],
    itineraries: [
      {
        title: "Lagoon Residence",
        duration: "5 nights",
        description: "Overwater suite, private reef guide, moonlit dining, and spa."
      },
      {
        title: "Island Reset",
        duration: "7 nights",
        description: "A longer rhythm of wellness, marine life, and curated privacy."
      }
    ]
  },
  {
    slug: "santorini-greece",
    name: "Santorini",
    country: "Greece",
    eyebrow: "Cliffside suites, Aegean light, caldera evenings",
    description:
      "A sun-washed escape of private terraces, volcanic wine, and sea air.",
    longDescription:
      "Santorini is staged in white architecture and blue horizon. Aether pairs cliffside suites with private sailing, volcanic tastings, and hidden village dinners beyond the crowded postcard moments.",
    flightTime: "3h 45m from London",
    season: "May to June, September",
    image: image("photo-1570077188670-e3a8d69ac5ff", 1800),
    alt: "Santorini cliffside village overlooking the Aegean",
    highlights: ["Caldera sail", "Volcanic wine tasting", "Cliffside suite"],
    experiences: [
      {
        title: "Caldera by Sea",
        description: "A private sail through volcanic cliffs and hidden coves.",
        icon: Waves
      },
      {
        title: "Sunset Table",
        description: "A quiet dining terrace away from the main promenade.",
        icon: Utensils
      },
      {
        title: "Village Stillness",
        description: "A morning route through whitewashed lanes and chapels.",
        icon: Globe2
      }
    ],
    gallery: [
      { image: image("photo-1533104816931-20fa691ff6ca", 1200), alt: "Greek island coastline" },
      { image: image("photo-1601581875309-fafbf2d3ed3a", 1200), alt: "Mediterranean architecture" },
      { image: image("photo-1530841377377-3ff06c0ca713", 1200), alt: "Aegean sea at sunset" }
    ],
    itineraries: [
      {
        title: "Aegean Interlude",
        duration: "4 nights",
        description: "Cliffside suite, private sailing, and an intimate winery route."
      },
      {
        title: "Islands in Soft Light",
        duration: "6 nights",
        description: "Santorini paired with quieter Cycladic harbors and beach clubs."
      }
    ]
  },
  {
    slug: "dubai-uae",
    name: "Dubai",
    country: "United Arab Emirates",
    eyebrow: "Desert architecture, skyline suites, polished service",
    description:
      "A contemporary journey of skyline dining, desert quiet, and private shopping.",
    longDescription:
      "Dubai moves between mirrored towers and silent dunes. Aether crafts the contrast: sky-high suites, art-led districts, private desert camp evenings, and service that feels exacting without being visible.",
    flightTime: "12h 35m from New York",
    season: "November to March",
    image: image("photo-1512453979798-5ea266f8880c", 1800),
    alt: "Dubai skyline at sunset",
    highlights: ["Desert camp", "Skyline suite", "Private retail salon"],
    experiences: [
      {
        title: "Desert Stillness",
        description: "A private camp dinner under open sky.",
        icon: Sparkles
      },
      {
        title: "Skyline Dining",
        description: "An elevated tasting menu above the city lights.",
        icon: Utensils
      },
      {
        title: "Salon Shopping",
        description: "Private access to jewelers, fragrance houses, and ateliers.",
        icon: Gem
      }
    ],
    gallery: [
      { image: image("photo-1526495124232-a04e1849168c", 1200), alt: "Desert dunes near Dubai" },
      { image: image("photo-1518684079-3c830dcef090", 1200), alt: "Dubai modern architecture" },
      { image: image("photo-1582672060674-bc2bd808a8b5", 1200), alt: "Luxury interior detail" }
    ],
    itineraries: [
      {
        title: "City and Dunes",
        duration: "4 nights",
        description: "Skyline suite, desert camp, private dining, and retail salons."
      },
      {
        title: "Modern Arabia",
        duration: "6 nights",
        description: "A broader journey across architecture, art districts, and desert calm."
      }
    ]
  },
  {
    slug: "new-york-usa",
    name: "New York",
    country: "United States",
    eyebrow: "Penthouse views, private galleries, after-dark dining",
    description:
      "A polished city arrival with cultural access and suites above the skyline.",
    longDescription:
      "New York is a study in energy and privacy. Aether smooths the edges with discreet transfers, gallery appointments, house seats, penthouse stays, and restaurant rooms that know when to disappear.",
    flightTime: "7h 50m from Paris",
    season: "April to June, September to December",
    image: image("photo-1496442226666-8d4d0e62e6e9", 1800),
    alt: "New York skyline at dusk",
    highlights: ["Gallery appointment", "Penthouse suite", "House seats"],
    experiences: [
      {
        title: "Cultural Access",
        description: "Private gallery appointments and performance seats.",
        icon: Gem
      },
      {
        title: "Skyline Transfer",
        description: "A quiet arrival from runway to suite.",
        icon: Plane
      },
      {
        title: "After-Dark Tables",
        description: "Hard-to-book rooms arranged with discretion.",
        icon: Utensils
      }
    ],
    gallery: [
      { image: image("photo-1518391846015-55a9cc003b25", 1200), alt: "New York avenue at night" },
      { image: image("photo-1522083165195-3424ed129620", 1200), alt: "New York bridge view" },
      { image: image("photo-1514565131-fce0801e5785", 1200), alt: "Manhattan skyline" }
    ],
    itineraries: [
      {
        title: "Manhattan Privately",
        duration: "3 nights",
        description: "Penthouse stay, gallery appointments, house seats, and dining."
      },
      {
        title: "The Cultural Weekend",
        duration: "4 nights",
        description: "A compact route through museums, music, design, and table culture."
      }
    ]
  }
];

export const cabins = [
  {
    name: "First Class",
    slug: "first-class",
    kicker: "A private suite above the weather",
    description:
      "A fully enclosed suite with wide bedding, quiet service, caviar dining, and a personal wardrobe finished in soft leather and brushed champagne.",
    image: image("photo-1556388158-158ea5ccacbd", 1800),
    alt: "Premium first class cabin seating",
    details: ["Sliding privacy doors", "Full-height wardrobe", "Restaurant-led dining"],
    icon: Gem
  },
  {
    name: "Business Class",
    slug: "business-class",
    kicker: "Deep rest, precise service, open space",
    description:
      "Every seat becomes a flat bed with direct aisle access, generous storage, a private work surface, and service paced around your rhythm.",
    image: image("photo-1544620347-c4fd4a3d5957", 1800),
    alt: "Elegant business class seating in a premium aircraft cabin",
    details: ["Direct aisle access", "Lie-flat suites", "On-demand dining"],
    icon: Armchair
  },
  {
    name: "Premium Economy",
    slug: "premium-economy",
    kicker: "More room, calmer rituals, refined detail",
    description:
      "A quieter cabin with wider seats, deeper recline, elevated meals, and the kind of thoughtful spacing that makes long-haul travel feel composed.",
    image: image("photo-1529070538774-1843cb3265df", 1800),
    alt: "Premium economy cabin with spacious seating",
    details: ["Wider seat pitch", "Elevated dining", "Priority boarding"],
    icon: ShieldCheck
  }
];

export const fleet = [
  {
    name: "Aether 900",
    aircraft: "Airbus A350-1000",
    range: "16,100 km",
    cabins: "First, Business, Premium Economy",
    description:
      "The long-haul flagship, chosen for its quiet cabin, high humidity, and elegant proportions.",
    image: image("photo-1569154941061-e231b4725ef1", 1800)
  },
  {
    name: "Aether 787",
    aircraft: "Boeing 787-9 Dreamliner",
    range: "14,140 km",
    cabins: "Business, Premium Economy",
    description:
      "A graceful transcontinental aircraft with large windows and a calm cabin environment.",
    image: image("photo-1436491865332-7a61a109cc05", 1800)
  },
  {
    name: "Aether 350",
    aircraft: "Airbus A350-900",
    range: "15,000 km",
    cabins: "First, Business, Premium Economy",
    description:
      "A refined wide-body platform for signature Aether service on the world's most coveted routes.",
    image: image("photo-1540962351504-03099e0a754b", 1800)
  }
];

export const testimonials = [
  {
    quote:
      "Aether feels less like flying and more like being hosted through the sky. Every detail was quiet, intentional, and deeply personal.",
    author: "Elena Marceau",
    title: "Creative Director, Paris"
  },
  {
    quote:
      "The cabin was serene, the service almost invisible, and the arrival in Kyoto felt planned down to the scent of the car.",
    author: "David Chen",
    title: "Founder, Singapore"
  }
];

export const bookingCabins = ["First Class", "Business Class", "Premium Economy"] as const;

export const routeMap = [
  { url: "/", priority: 1 },
  { url: "/destinations", priority: 0.9 },
  { url: "/cabins", priority: 0.8 },
  { url: "/fleet", priority: 0.8 },
  { url: "/booking", priority: 0.7 },
  ...destinations.map((destination) => ({
    url: `/destinations/${destination.slug}`,
    priority: 0.7
  }))
];
