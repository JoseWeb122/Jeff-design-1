export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Discover", href: "#discover" },
  { label: "Destinations", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Travel Stories", href: "#journal" },
  { label: "About Jeff", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const travelStyles = [
  "Luxury Escape",
  "Food & Wine",
  "European Discovery",
  "Group Travel",
  "Celebration",
  "Cruise",
  "Other",
] as const;

export type TravelStyle = (typeof travelStyles)[number];

export type Experience = {
  number: string;
  title: string;
  description: string;
  image: string;
  style: TravelStyle;
};

export const experiences: Experience[] = [
  {
    number: "01",
    title: "European Discoveries",
    description:
      "Historic cities, hidden streets, architectural treasures, and the cultural moments that make Europe unforgettable.",
    image:
      "https://images.pexels.com/photos/35415027/pexels-photo-35415027.jpeg?auto=compress&cs=tinysrgb&w=1800",
    style: "European Discovery",
  },
  {
    number: "02",
    title: "Food & Wine Journeys",
    description:
      "Exceptional tables, local culinary traditions, and beautiful wine regions — explored with curiosity and appetite.",
    image: "/images/culinary-table.jpg",
    style: "Food & Wine",
  },
  {
    number: "03",
    title: "Luxury Escapes",
    description:
      "Beautiful accommodations, extraordinary destinations, and thoughtful details that make a stay feel entirely your own.",
    image: "/images/mediterranean-villa.jpg",
    style: "Luxury Escape",
  },
  {
    number: "04",
    title: "Group & Celebration Travel",
    description:
      "Thoughtfully organized journeys for families, friends, and special occasions, with room for everyone to feel at home.",
    image: "/images/celebration-table.jpg",
    style: "Group Travel",
  },
  {
    number: "05",
    title: "Mexico & California",
    description:
      "Coastal retreats, distinctive stays, exceptional dining, and the singular energy of the West Coast and Baja.",
    image:
      "https://images.pexels.com/photos/19926789/pexels-photo-19926789.jpeg?auto=compress&cs=tinysrgb&w=1400",
    style: "Luxury Escape",
  },
];

export type Destination = {
  id: string;
  name: string;
  region: "Europe" | "The Americas";
  tagline: string;
  description: string;
  image: string;
  imagePosition?: string;
  highlights: string[];
  note: string;
};

export const destinations: Destination[] = [
  {
    id: "italy",
    name: "Italy",
    region: "Europe",
    tagline: "Coastal elegance, culture, food & wine",
    description:
      "From the cliffs of the Amalfi Coast to the quieter rhythms of a neighborhood trattoria, Italy rewards the traveler who leaves room to wander.",
    image:
      "https://images.pexels.com/photos/27025482/pexels-photo-27025482.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imagePosition: "center 58%",
    highlights: ["Amalfi Coast", "Food & wine", "Historic cities"],
    note:
      "The Italy I love is found between the landmarks: a long lunch, a walk before dinner, and a table worth planning the day around.",
  },
  {
    id: "france",
    name: "France",
    region: "Europe",
    tagline: "Parisian sophistication & countryside escapes",
    description:
      "Parisian elegance, the perfume of Provence, and a gastronomic culture that turns an ordinary meal into a memory.",
    image:
      "https://images.pexels.com/photos/41427082/pexels-photo-41427082.jpeg?auto=compress&cs=tinysrgb&w=1600",
    highlights: ["Paris", "Provence", "Gastronomy"],
    note:
      "Give France time to unfold. A city stay and a countryside pause make a journey feel less like a checklist and more like a story.",
  },
  {
    id: "portugal",
    name: "Portugal",
    region: "Europe",
    tagline: "Historic cities, coastlines & wine",
    description:
      "Porto's character, Lisbon's beautiful architecture, and Madeira's dramatic natural landscapes create an unexpectedly rich journey.",
    image:
      "https://images.pexels.com/photos/20197709/pexels-photo-20197709.jpeg?auto=compress&cs=tinysrgb&w=1600",
    highlights: ["Lisbon", "Porto", "Madeira"],
    note:
      "Portugal is ideal for travelers who want culture, coastline, and memorable food without sacrificing a slower pace.",
  },
  {
    id: "spain",
    name: "Spain",
    region: "Europe",
    tagline: "Architecture, culinary discoveries & Mediterranean life",
    description:
      "Bold architecture, historic city centers, and a culinary scene that moves effortlessly from market counters to late-night tables.",
    image:
      "https://images.pexels.com/photos/33911336/pexels-photo-33911336.jpeg?auto=compress&cs=tinysrgb&w=1400",
    highlights: ["Madrid", "Barcelona", "Valencia"],
    note:
      "Spain is best experienced with appetite: follow the architecture, linger in the markets, and let dinner happen later than you planned.",
  },
  {
    id: "greece",
    name: "Greece",
    region: "Europe",
    tagline: "Island escapes & extraordinary coastlines",
    description:
      "Whitewashed villages, ancient history, and the kind of blue that makes an island afternoon feel like a world of its own.",
    image:
      "https://images.pexels.com/photos/16935117/pexels-photo-16935117.jpeg?auto=compress&cs=tinysrgb&w=1400",
    highlights: ["Santorini", "Island hopping", "Historic beauty"],
    note:
      "Choose an island for its personality, not just its photograph. The right pairing of stays matters as much as the route.",
  },
  {
    id: "mexico",
    name: "Mexico",
    region: "The Americas",
    tagline: "Beautiful resorts, vibrant culture & unforgettable experiences",
    description:
      "From the Pacific to the Caribbean, Mexico offers extraordinary coastal stays, warm hospitality, and a powerful sense of place.",
    image:
      "https://images.pexels.com/photos/19926789/pexels-photo-19926789.jpeg?auto=compress&cs=tinysrgb&w=1400",
    highlights: ["Los Cabos", "Riviera Maya", "Beach escapes"],
    note:
      "The most memorable Mexican journeys balance beautiful downtime with local food, culture, and a little exploration beyond the resort.",
  },
  {
    id: "california",
    name: "California",
    region: "The Americas",
    tagline: "Coastal retreats, exceptional dining & wine country",
    description:
      "A dramatic coastline, a relaxed sense of style, and some of the country's most exciting food and wine make California an easy escape.",
    image:
      "https://images.pexels.com/photos/9808165/pexels-photo-9808165.png?auto=compress&cs=tinysrgb&w=2000",
    highlights: ["Big Sur", "Wine country", "Coastal stays"],
    note:
      "California is about the drive as much as the destination. Build in time for a long lunch and an unplanned overlook.",
  },
];

export type Journey = {
  id: string;
  number: string;
  title: string;
  destination: string;
  duration?: string;
  category: string;
  image: string;
  excerpt: string;
  description: string;
  highlights: string[];
  note: string;
  seedDestination: string;
  seedStyle: TravelStyle;
};

export const journeys: Journey[] = [
  {
    id: "portugal",
    number: "01",
    title: "The Best of Portugal: Porto, Lisbon & Madeira in 8 Days",
    destination: "Portugal",
    duration: "8 days",
    category: "Curated itinerary",
    image:
      "https://images.pexels.com/photos/34392736/pexels-photo-34392736.jpeg?auto=compress&cs=tinysrgb&w=1800",
    excerpt:
      "Historic Porto, Lisbon's beautiful architecture, coastal discoveries, and the wild natural beauty of Madeira.",
    description:
      "An eight-day journey through three distinct sides of Portugal: the character-rich streets of Porto, the luminous hills and architecture of Lisbon, and Madeira's dramatic Atlantic landscapes. The thread connecting them is a love of Portuguese cuisine, wine, and taking time to look around.",
    highlights: [
      "Historic Porto",
      "Lisbon's beautiful architecture",
      "Coastal discoveries",
      "Madeira's natural landscapes",
      "Portuguese cuisine and wine",
    ],
    note:
      "This is a starting point, not a fixed package. The pace can be adjusted around the season, your interests, and how much time you want to spend by the water.",
    seedDestination: "Portugal",
    seedStyle: "European Discovery",
  },
  {
    id: "spain",
    number: "02",
    title: "Madrid, Valencia & Barcelona: The Perfect Spain Getaway",
    destination: "Spain",
    category: "Curated itinerary",
    image:
      "https://images.pexels.com/photos/33911336/pexels-photo-33911336.jpeg?auto=compress&cs=tinysrgb&w=1800",
    excerpt:
      "Three expressive cities, connected by Spanish architecture, culinary discoveries, and Mediterranean experiences.",
    description:
      "A city-hopping Spanish escape that brings together Madrid's energy, Valencia's creative spirit, and Barcelona's architectural drama. Along the way, historic centers, memorable meals, and Mediterranean moments give the journey its texture.",
    highlights: [
      "Spanish architecture",
      "Culinary discoveries",
      "Historic city centers",
      "Mediterranean experiences",
    ],
    note:
      "Spain rewards a little spontaneity. We can shape this route around the neighborhoods, restaurants, and regional experiences you are most drawn to.",
    seedDestination: "Spain",
    seedStyle: "European Discovery",
  },
  {
    id: "brussels",
    number: "03",
    title: "The Ultimate Travel Guide to Brussels",
    destination: "Belgium",
    category: "Destination guide",
    image:
      "https://images.pexels.com/photos/35460153/pexels-photo-35460153.jpeg?auto=compress&cs=tinysrgb&w=1400",
    excerpt:
      "European culture, beautiful restaurants, historic architecture, and the pleasure of local discoveries.",
    description:
      "Brussels is a city best understood on foot, one grand square and neighborhood café at a time. This guide is an invitation to look beyond the obvious and explore its architecture, culture, and excellent food scene with curiosity.",
    highlights: [
      "European culture",
      "Restaurants",
      "Historic architecture",
      "Local discoveries",
    ],
    note:
      "Think of Brussels as a city to pair with another European stop — or to savor slowly on its own. The right plan depends on the kind of traveler you are.",
    seedDestination: "Belgium",
    seedStyle: "European Discovery",
  },
  {
    id: "london-edinburgh",
    number: "04",
    title: "London and Edinburgh: 7-Day Itinerary",
    destination: "United Kingdom",
    duration: "7 days",
    category: "Curated itinerary",
    image:
      "https://images.pexels.com/photos/11276637/pexels-photo-11276637.jpeg?auto=compress&cs=tinysrgb&w=1600",
    excerpt:
      "British heritage, historic landmarks, romantic experiences, and cultural discoveries across two remarkable cities.",
    description:
      "Seven days that move from London's grand landmarks and neighborhood energy to Edinburgh's atmospheric streets and storied skyline. It is a journey shaped around heritage, culture, and the pleasure of discovering each city at your own pace.",
    highlights: [
      "British heritage",
      "Historic landmarks",
      "Romantic experiences",
      "Cultural discoveries",
    ],
    note:
      "London and Edinburgh can be as lively or as unhurried as you like. We can emphasize history, food, design, or a little of everything.",
    seedDestination: "United Kingdom",
    seedStyle: "European Discovery",
  },
  {
    id: "paris-provence",
    number: "05",
    title: "10 Days, 9 Nights: The Perfect Paris and Provence Itinerary",
    destination: "France",
    duration: "10 days · 9 nights",
    category: "Curated itinerary",
    image:
      "https://images.pexels.com/photos/35415027/pexels-photo-35415027.jpeg?auto=compress&cs=tinysrgb&w=1800",
    excerpt:
      "Parisian elegance, Provence countryside, French gastronomy, and beautiful villages over ten leisurely days.",
    description:
      "A ten-day journey that balances the sophistication of Paris with the sensory pleasures of Provence. Expect beautiful villages, time in the countryside, and a culinary thread that runs from the city to the countryside table.",
    highlights: [
      "Parisian elegance",
      "Provence countryside",
      "French gastronomy",
      "Beautiful villages",
    ],
    note:
      "This route is especially lovely for travelers who want both cultural stimulation and breathing room. The balance is yours to set.",
    seedDestination: "France",
    seedStyle: "Food & Wine",
  },
  {
    id: "virgin-voyages",
    number: "06",
    title: "Virgin Voyages: A Guide to a Fun, Memorable and Inclusive Cruise",
    destination: "Mediterranean",
    category: "Cruise guide",
    image:
      "https://images.pexels.com/photos/39513709/pexels-photo-39513709.jpeg?auto=compress&cs=tinysrgb&w=1800",
    excerpt:
      "Contemporary cruise experiences, Mediterranean destinations, dining, and life on board.",
    description:
      "A guide to Virgin Voyages for travelers curious about a different kind of cruise: contemporary spaces, Mediterranean calls, memorable dining, and an onboard atmosphere that feels social and relaxed. The best choice always comes back to how you like to travel.",
    highlights: [
      "Contemporary cruise experiences",
      "Mediterranean destinations",
      "Dining and onboard experiences",
    ],
    note:
      "Cruising can be a wonderful way to see several places without packing and unpacking. I can help you understand the experience before deciding if it is right for you.",
    seedDestination: "Mediterranean",
    seedStyle: "Cruise",
  },
];

export const pillars = [
  {
    number: "01",
    title: "Personalized Approach",
    description:
      "Every journey starts with understanding your interests, preferences, and travel style.",
  },
  {
    number: "02",
    title: "Local Discoveries",
    description:
      "Go beyond the obvious and discover the places, experiences, and details that make a destination special.",
  },
  {
    number: "03",
    title: "Seamless Planning",
    description:
      "From the first conversation to the finer details, enjoy a more organized and effortless travel experience.",
  },
  {
    number: "04",
    title: "A Passion for Culture",
    description:
      "Travel through food, wine, architecture, history, and the people who make every destination unique.",
  },
];

export const testimonials = [
  {
    quote:
      "Jeff was a tremendous resource for our first trip to France. His consultation and advice ensured we had a great trip planned. Additionally, he handled quite a few of the travel logistics, allowing us to relax and just enjoy the trip.",
    context: "Travel to France",
  },
  {
    quote: "Simply the best!",
    context: "Client review",
  },
  {
    quote: "We couldn’t have done this without his help, amazing experience!",
    context: "Client review",
  },
  {
    quote: "Jeff was awesome and very responsive!!",
    context: "Client review",
  },
];

export type Article = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
  seedDestination: string;
  seedStyle: TravelStyle;
};

export const articles: Article[] = [
  {
    id: "slower-portugal",
    category: "European city guide",
    title: "Portugal, at a Slower Pace",
    excerpt:
      "A love letter to Lisbon's hills, Porto's character, and the coastal pauses in between.",
    image:
      "https://images.pexels.com/photos/24287216/pexels-photo-24287216.jpeg?auto=compress&cs=tinysrgb&w=1600",
    body: [
      "The best way to experience Portugal is to stop treating it as a checklist. Yes, see the landmarks — but also give yourself an afternoon with no plan beyond a neighborhood, a café, and somewhere you have been curious to try.",
      "Porto has a texture that rewards walking. Lisbon asks you to climb, turn a corner, and look up. Madeira changes the rhythm again, replacing city streets with Atlantic views and green, dramatic landscapes.",
      "My advice: leave space between the highlights. That is often where the journey becomes personal.",
    ],
    seedDestination: "Portugal",
    seedStyle: "European Discovery",
  },
  {
    id: "long-lunch",
    category: "Food & wine",
    title: "The Art of the Long Lunch",
    excerpt:
      "Why the meals we remember most are rarely about the reservation alone.",
    image: "/images/culinary-table.jpg",
    body: [
      "A memorable meal begins long before the first course. It starts with the market you wandered through, the bottle someone recommended, and the decision to let lunch take the afternoon.",
      "When I plan a journey around food, I think about rhythm as much as restaurants. A long lunch should have nowhere urgent to follow it. A special dinner deserves a gentle day around it.",
      "The goal is not to collect tables. It is to come home with a few meals you will still be talking about years later.",
    ],
    seedDestination: "France",
    seedStyle: "Food & Wine",
  },
  {
    id: "paris-provence",
    category: "Journey notes",
    title: "Paris, Then Provence",
    excerpt:
      "Two Frances, one beautiful journey — and the case for slowing down in the countryside.",
    image:
      "https://images.pexels.com/photos/41427082/pexels-photo-41427082.jpeg?auto=compress&cs=tinysrgb&w=1600",
    body: [
      "Paris and Provence feel like two different stories written in the same language. One is urban, elegant, and endlessly walkable. The other opens up into markets, villages, vineyards, and long views.",
      "Together they make a remarkably complete journey: culture and energy first, then a softer pace and a different kind of beauty.",
      "The secret is not trying to see everything. It is choosing the right places to be still.",
    ],
    seedDestination: "France",
    seedStyle: "European Discovery",
  },
  {
    id: "british-isles",
    category: "Travel itinerary",
    title: "London to Edinburgh",
    excerpt:
      "Seven days of heritage, neighborhood discoveries, and two very distinct British cities.",
    image:
      "https://images.pexels.com/photos/12233830/pexels-photo-12233830.jpeg?auto=compress&cs=tinysrgb&w=1600",
    body: [
      "London and Edinburgh reward travelers who look beyond the postcard. In London, that might mean a morning in a museum followed by an afternoon in a neighborhood market. In Edinburgh, it might be a walk that turns into a pub lunch and an unexpected view.",
      "A week gives you just enough time to understand each city without rushing through it. Build the route around the things you love, whether that is history, design, food, or simply walking.",
      "The journey north is part of the experience. Leave a little room for the landscape between them.",
    ],
    seedDestination: "United Kingdom",
    seedStyle: "European Discovery",
  },
];

export const gallery = [
  {
    src: "/images/hero-amalfi.jpg",
    alt: "Pastel villages cascading down the cliffs of the Amalfi Coast",
    caption: "Amalfi Coast, Italy",
    ratio: "landscape",
  },
  {
    src: "/images/european-cafe.jpg",
    alt: "An espresso and croissant at a quiet European sidewalk café",
    caption: "A quiet morning, Europe",
    ratio: "portrait",
  },
  {
    src: "/images/mediterranean-villa.jpg",
    alt: "A tranquil Mediterranean villa terrace and infinity pool",
    caption: "Mediterranean stillness",
    ratio: "landscape",
  },
  {
    src: "/images/culinary-table.jpg",
    alt: "A beautifully set outdoor table in a Mediterranean vineyard",
    caption: "A table worth lingering over",
    ratio: "square",
  },
  {
    src:
      "https://images.pexels.com/photos/20184681/pexels-photo-20184681.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Elegant restaurant interior with classic furnishings",
    caption: "Evenings well spent",
    ratio: "portrait",
  },
  {
    src: "/images/vineyard.jpg",
    alt: "Vineyard rows and a stone farmhouse in the soft morning light",
    caption: "Vineyard light, Provence",
    ratio: "landscape",
  },
  {
    src:
      "https://images.pexels.com/photos/16935071/pexels-photo-16935071.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Whitewashed Santorini buildings above the Aegean Sea",
    caption: "Santorini, Greece",
    ratio: "portrait",
  },
];
