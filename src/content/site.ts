/* Estora fictional content (D-005): every property, price, person and figure is invented.
   Ported 1:1 from the approved design board (docs/design/board/data.js, D-018). */
import type { Advisor, Property, PropertyType, Region } from "./types";

export const advisors: Record<string, Advisor> = {
  "lucia": {
    "id": "lucia",
    "name": "Lucía Ferrer",
    "role": "Partner, Iberia",
    "office": "Marbella",
    "initials": "LF"
  },
  "charlotte": {
    "id": "charlotte",
    "name": "Charlotte Hale",
    "role": "Director, Riviera & Lakes",
    "office": "London",
    "initials": "CH"
  },
  "daniel": {
    "id": "daniel",
    "name": "Daniel Brooks",
    "role": "Partner, East Coast",
    "office": "New York",
    "initials": "DB"
  },
  "marcus": {
    "id": "marcus",
    "name": "Marcus Reid",
    "role": "Director, West & Mountain",
    "office": "New York",
    "initials": "MR"
  }
};

export const properties: Property[] = [
  {
    "slug": "villa-serena",
    "name": "Villa Serena",
    "region": "europe",
    "city": "Marbella",
    "area": "Golden Mile",
    "country": "Spain",
    "type": "villa",
    "status": "Exclusive",
    "price": 12500000,
    "currency": "EUR",
    "beds": 6,
    "baths": 7,
    "interior": 820,
    "plot": 2400,
    "unit": "m2",
    "yearBuilt": 2021,
    "featured": true,
    "advisorId": "lucia",
    "summary": "A contemporary white villa in the hills above the Golden Mile, framed by palms, with a pool terrace facing La Concha mountain.",
    "description": [
      "Set behind a private gated drive in the hills above Marbella's Golden Mile, Villa Serena is a study in light. Floor-to-ceiling glazing opens the principal living spaces to a south-facing terrace, a 22-metre pool and wide views to La Concha and the Sierra Blanca.",
      "The ground floor flows from a double-height reception into a chef's kitchen and a family room that open entirely to the gardens. Upstairs, five suites each have their own terrace; the principal suite occupies the full east wing with a dressing room and a spa bathroom in honed travertine.",
      "Completed in 2021 to an exacting standard, the house is fully automated, quietly sustainable and ready to live in from the first day."
    ],
    "features": [
      "22 m pool with lit terrace",
      "Mountain views from every suite",
      "Double-height reception",
      "Chef's kitchen with scullery",
      "Home cinema",
      "Wellness suite with sauna",
      "Staff apartment",
      "Garage for four cars",
      "Solar array and geothermal heating",
      "Gated, landscaped gardens"
    ],
    "location": {
      "summary": "Between Marbella old town and Puerto Banús, a short walk from the beach clubs of the Golden Mile.",
      "distances": [
        [
          "Beach",
          "6 min"
        ],
        [
          "Marbella old town",
          "8 min"
        ],
        [
          "Puerto Banús",
          "10 min"
        ],
        [
          "Málaga airport",
          "40 min"
        ]
      ]
    }
  },
  {
    "slug": "villa-lucerna",
    "name": "Villa Lucerna",
    "region": "europe",
    "city": "Tremezzo",
    "area": "Lake Como",
    "country": "Italy",
    "type": "estate",
    "status": null,
    "price": 18900000,
    "currency": "EUR",
    "beds": 7,
    "baths": 8,
    "interior": 1150,
    "plot": 9800,
    "unit": "m2",
    "yearBuilt": 1898,
    "renovated": 2023,
    "featured": true,
    "advisorId": "charlotte",
    "summary": "A restored lakeside villa above Tremezzo, with tall French doors onto the lake, terraced rose gardens and the Bellagio peninsula across the water.",
    "description": [
      "Villa Lucerna rises in three terraces from the western shore of Lake Como. Built in 1898 and restored in 2023 with the guidance of local conservation architects, it pairs original frescoes, terrazzo floors and tall French doors with discreet, modern comfort. A balustraded terrace lined with stone statues looks straight across the water.",
      "The piano nobile holds a salon with lake-facing loggias, a library and a formal dining room for twelve. Seven bedroom suites are arranged across the upper floors and a separate guest house sits among the lemon trees.",
      "A private dock and boathouse make the lake your driveway: Bellagio is ten minutes away by boat."
    ],
    "features": [
      "Private dock and boathouse",
      "Terraced rose and lemon gardens",
      "Original frescoes, restored 2023",
      "Lake-facing loggias",
      "Separate guest house",
      "Library and wine cellar",
      "Heated outdoor pool",
      "Lift to all floors",
      "Caretaker's cottage",
      "9,800 m² of grounds"
    ],
    "location": {
      "summary": "On the western shore between Tremezzo and Cadenabbia, facing Bellagio across the water.",
      "distances": [
        [
          "Bellagio by boat",
          "10 min"
        ],
        [
          "Como",
          "40 min"
        ],
        [
          "Lugano",
          "45 min"
        ],
        [
          "Milan Malpensa",
          "1 h 15 min"
        ]
      ]
    }
  },
  {
    "slug": "les-pins-blancs",
    "name": "Les Pins Blancs",
    "region": "europe",
    "city": "Saint-Jean-Cap-Ferrat",
    "area": "Côte d'Azur",
    "country": "France",
    "type": "villa",
    "status": null,
    "price": null,
    "currency": "EUR",
    "beds": 8,
    "baths": 9,
    "interior": 1040,
    "plot": 5200,
    "unit": "m2",
    "yearBuilt": 1962,
    "renovated": 2020,
    "featured": true,
    "advisorId": "charlotte",
    "summary": "A whitewashed Riviera villa among pines, with a reflecting pool, stone-walled gardens and the open sea below.",
    "description": [
      "Hidden among umbrella pines on the most private side of the peninsula, Les Pins Blancs has been a family retreat since the 1960s. A sensitive renovation in 2020 whitewashed its walls, opened its rooms to the light and kept the old stone garden walls of a classic Mediterranean house.",
      "A reflecting pool greets you at the entrance; beyond, a pool terrace with a long built-in lounge and shaded loungers overlooks the bay. Eight bedroom suites include a principal suite with its own sea-view terrace and a self-contained guest wing.",
      "Offered discreetly. Details and viewings are available on request."
    ],
    "features": [
      "Pool terrace with built-in lounge",
      "Mature umbrella-pine gardens",
      "Reflecting pool at the entrance",
      "Self-contained guest wing",
      "Pool house with summer kitchen",
      "Gym and hammam",
      "Gated with guardhouse",
      "Parking for six cars",
      "Path towards the coastal walk",
      "5,200 m² plot"
    ],
    "location": {
      "summary": "On the quiet eastern side of the peninsula, minutes from the port of Saint-Jean and the coastal path.",
      "distances": [
        [
          "Saint-Jean port",
          "5 min"
        ],
        [
          "Monaco",
          "20 min"
        ],
        [
          "Nice",
          "25 min"
        ],
        [
          "Nice airport",
          "30 min"
        ]
      ]
    }
  },
  {
    "slug": "casa-duna",
    "name": "Casa Duna",
    "region": "europe",
    "city": "Comporta",
    "area": "Alentejo coast",
    "country": "Portugal",
    "type": "villa",
    "status": "New",
    "price": 4850000,
    "currency": "EUR",
    "beds": 5,
    "baths": 5,
    "interior": 460,
    "plot": 12000,
    "unit": "m2",
    "yearBuilt": 2024,
    "featured": false,
    "advisorId": "lucia",
    "summary": "Cedar, light and the sound of the dunes: a long, low timber retreat at the edge of Comporta's pine forest.",
    "description": [
      "Casa Duna sits low in the dunes in front of a stone-pine forest, a few minutes from Comporta's long, empty beaches. Completed in 2024, it pairs natural cedar cladding and timber-lined rooms with full-height glass that dissolves the line between inside and out.",
      "Five suites open onto private patios. The central living pavilion opens through floor-to-ceiling glass to the garden, the bedrooms look straight into the pines, and a plunge pool sits in a planted courtyard.",
      "Designed for long, slow summers and quiet winters alike."
    ],
    "features": [
      "Courtyard plunge pool",
      "Glass-walled living pavilion",
      "Five suites with patios",
      "Cedar-clad, timber-lined architecture",
      "Outdoor kitchen and dining",
      "Solar power and battery storage",
      "Borehole water",
      "12,000 m² of pine land",
      "Studio pavilion",
      "Bikes to the beach"
    ],
    "location": {
      "summary": "Between Comporta village and Carvalhal beach, on a quiet sandy lane among the pines.",
      "distances": [
        [
          "Beach",
          "6 min"
        ],
        [
          "Comporta village",
          "8 min"
        ],
        [
          "Lisbon",
          "1 h 10 min"
        ],
        [
          "Lisbon airport",
          "1 h 15 min"
        ]
      ]
    }
  },
  {
    "slug": "the-point-house",
    "name": "The Point House",
    "region": "us",
    "city": "Malibu",
    "area": "Point Dume",
    "country": "California",
    "type": "villa",
    "status": null,
    "price": 24500000,
    "currency": "USD",
    "beds": 5,
    "baths": 7,
    "interior": 7900,
    "plot": 52000,
    "unit": "sqft",
    "yearBuilt": 2019,
    "featured": false,
    "advisorId": "marcus",
    "summary": "An ocean-view contemporary on the Point Dume bluffs, where warm timber interiors open to the Pacific light.",
    "description": [
      "Perched on the bluffs of Point Dume, The Point House is a calm, warm contemporary designed around the light of the Pacific. Walls of glass slide away so the living room, kitchen and terrace become one long space facing the ocean.",
      "Five bedroom suites include a principal wing with a private deck, a reading lounge and a bath that looks out to the horizon. A heated pool and spa sit on a lawn edged by native planting.",
      "Beach access, privacy and some of Malibu's best sunsets, minutes from the Point Dume shops."
    ],
    "features": [
      "Panoramic Pacific views",
      "Heated pool and spa",
      "Walls of sliding glass",
      "Reading lounge and library",
      "Chef's kitchen with butler's pantry",
      "Screening room",
      "Gym and steam room",
      "Guest house",
      "Gated motor court",
      "Close to beach access"
    ],
    "location": {
      "summary": "On the bluffs of Point Dume, a short walk from beach access and the Point Dume Village shops.",
      "distances": [
        [
          "Beach access",
          "5 min walk"
        ],
        [
          "Point Dume Village",
          "4 min"
        ],
        [
          "Santa Monica",
          "35 min"
        ],
        [
          "LAX",
          "50 min"
        ]
      ]
    }
  },
  {
    "slug": "dune-road-estate",
    "name": "Dune Road Estate",
    "region": "us",
    "city": "Southampton",
    "area": "The Hamptons",
    "country": "New York",
    "type": "estate",
    "status": null,
    "price": 31750000,
    "currency": "USD",
    "beds": 8,
    "baths": 10,
    "interior": 12400,
    "plot": 87000,
    "unit": "sqft",
    "yearBuilt": 2017,
    "featured": false,
    "advisorId": "daniel",
    "summary": "A coastal-modern oceanfront estate in Southampton, with timber decks, a pool terrace and the Atlantic beyond the dunes.",
    "description": [
      "Dune Road Estate reimagines Hamptons living in a coastal-modern idiom. Pale timber, deep covered decks and white interiors frame views of the Atlantic from nearly every room.",
      "The main house offers eight bedroom suites, a great room with a fireplace, a chef's kitchen and an ocean-facing dining deck. Outside, a pool terrace and covered deck lead to the dunes and a private boardwalk to the beach.",
      "Generous, relaxed and made for summers with family and friends."
    ],
    "features": [
      "Direct ocean frontage",
      "Private boardwalk to the beach",
      "Pool terrace and covered deck",
      "Ocean-facing dining deck",
      "Great room with fireplace",
      "Chef's kitchen",
      "Wine room",
      "Pool house",
      "Two-car garage and parking court",
      "Two-acre grounds"
    ],
    "location": {
      "summary": "On Dune Road between the ocean and Shinnecock Bay, minutes from Southampton village.",
      "distances": [
        [
          "Beach",
          "on site"
        ],
        [
          "Southampton village",
          "8 min"
        ],
        [
          "East Hampton",
          "25 min"
        ],
        [
          "Manhattan",
          "2 h 15 min"
        ]
      ]
    }
  },
  {
    "slug": "red-mountain-lodge",
    "name": "Red Mountain Lodge",
    "region": "us",
    "city": "Aspen",
    "area": "Red Mountain",
    "country": "Colorado",
    "type": "estate",
    "status": "Under offer",
    "price": 28000000,
    "currency": "USD",
    "beds": 6,
    "baths": 8,
    "interior": 9600,
    "plot": 104000,
    "unit": "sqft",
    "yearBuilt": 2018,
    "featured": false,
    "advisorId": "marcus",
    "summary": "A contemporary mountain house on Red Mountain, with bright white interiors, tall black-framed windows and snow on every view.",
    "description": [
      "High on Red Mountain among the aspens, this house pairs a dark timber exterior and wraparound deck with bright white interiors and tall black-framed glazing that frames the trees and the peaks beyond.",
      "A double-height great room flows into the dining room and a white chef's kitchen. Six bedroom suites, a family room, a ski room and a wellness level make it equally made for winter and summer.",
      "Under offer. Similar homes are available on request."
    ],
    "features": [
      "Views of Aspen Mountain",
      "Double-height great room",
      "Chef's kitchen with island",
      "Ski room with boot warmers",
      "Wellness level with spa",
      "Heated driveway",
      "Outdoor hot tub",
      "Home theatre",
      "Guest apartment",
      "2.4-acre lot"
    ],
    "location": {
      "summary": "On Red Mountain, minutes from downtown Aspen and the gondola.",
      "distances": [
        [
          "Downtown Aspen",
          "7 min"
        ],
        [
          "Silver Queen Gondola",
          "9 min"
        ],
        [
          "Snowmass",
          "25 min"
        ],
        [
          "Aspen airport",
          "15 min"
        ]
      ]
    }
  },
  {
    "slug": "bal-harbour-beach-house",
    "name": "Bal Harbour Beach House",
    "region": "us",
    "city": "Miami Beach",
    "area": "Bal Harbour",
    "country": "Florida",
    "type": "villa",
    "status": "New",
    "price": 14200000,
    "currency": "USD",
    "beds": 4,
    "baths": 5,
    "interior": 5850,
    "plot": 14500,
    "unit": "sqft",
    "yearBuilt": 2022,
    "featured": true,
    "advisorId": "daniel",
    "summary": "A light-filled beachfront house in Bal Harbour, with a pool terrace and the Atlantic at the garden gate.",
    "description": [
      "Set directly on the sand, the Beach House is all light and air: a double-height living room, a dining room that opens to the ocean and a pool terrace that steps down to the beach.",
      "Four bedroom suites look out to the water, including a principal suite with its own terrace. A media room and a summer kitchen make it a home for entertaining and for retreat.",
      "Moments from the Bal Harbour Shops and the beach."
    ],
    "features": [
      "Direct beach frontage",
      "Pool terrace to the sand",
      "Double-height living room",
      "Ocean views from every suite",
      "Summer kitchen",
      "Media room",
      "Outdoor shower and cabana",
      "Impact-glass glazing",
      "Two-car garage",
      "Gated entry"
    ],
    "location": {
      "summary": "On the oceanfront in Bal Harbour, minutes from the Bal Harbour Shops and Surfside.",
      "distances": [
        [
          "Beach",
          "on site"
        ],
        [
          "Bal Harbour Shops",
          "5 min"
        ],
        [
          "Design District",
          "20 min"
        ],
        [
          "Miami airport",
          "30 min"
        ]
      ]
    }
  }
];

export const stats: [value: string, label: string][] = [["2009","Founded in London"],["€4.2bn","In residences placed"],["8","Prime markets"],["620+","Homes placed"]];

export const markets: { name: string; country: string; region: Region; photo: string }[] = [
  {
    "name": "Marbella",
    "country": "Spain",
    "region": "europe",
    "photo": "01-marbella"
  },
  {
    "name": "Lake Como",
    "country": "Italy",
    "region": "europe",
    "photo": "02-lake-como"
  },
  {
    "name": "Côte d'Azur",
    "country": "France",
    "region": "europe",
    "photo": "03-cote-dazur"
  },
  {
    "name": "Comporta",
    "country": "Portugal",
    "region": "europe",
    "photo": "04-comporta"
  },
  {
    "name": "Malibu",
    "country": "California",
    "region": "us",
    "photo": "05-malibu"
  },
  {
    "name": "The Hamptons",
    "country": "New York",
    "region": "us",
    "photo": "06-the-hamptons"
  },
  {
    "name": "Aspen",
    "country": "Colorado",
    "region": "us",
    "photo": "07-aspen"
  },
  {
    "name": "Miami Beach",
    "country": "Florida",
    "region": "us",
    "photo": "08-miami"
  }
];

export const typeLabel: Record<PropertyType, string> = { villa: "Villa", estate: "Estate" };

/* Reserved / non-routable contact data (D-005): 555-01xx numbers, the UK Ofcom drama range and an .example domain. */
export const contact = {
  phone: "+1 212 555 0148",
  email: "hello@estora.example",
  offices: [
    { city: "London", district: "Mayfair", address: "Mayfair, London W1", line: "+44 20 7946 0321" },
    { city: "New York", district: "Upper East Side", address: "Upper East Side, New York", line: "+1 212 555 0148" },
    { city: "Marbella", district: "Golden Mile", address: "Golden Mile, Marbella", line: "hello@estora.example" },
  ],
};

export const values: { title: string; body: string }[] = [
  { title: "Curation over volume", body: "We represent a small number of homes at a time, so each receives the attention it deserves." },
  { title: "Local, first-hand knowledge", body: "Our advisors live in the markets they cover and have walked through every home they present." },
  { title: "Discretion, always", body: "Many of our clients value privacy above all. Conversations, viewings and transactions stay confidential." },
];

export const services: { title: string; body: string }[] = [
  { title: "Buying", body: "Search, viewings and negotiation for primary and second homes, on and off the market." },
  { title: "Selling", body: "Valuation, presentation and a discreet route to qualified international buyers." },
  { title: "Investment advice", body: "Market insight and long-term perspective for family offices and private investors." },
  { title: "Relocation", body: "Introductions to schools, lawyers and local specialists when you move." },
];

export const faq: [question: string, answer: string][] = [
  ["Do you work with international buyers?", "Most of our clients buy outside their home country. We coordinate viewings, introduce trusted lawyers and tax advisors, and stay with you through completion."],
  ["Can I view a home by video?", "Yes. Your advisor can walk you through any residence live by video, followed by an in-person viewing when you are ready."],
  ["Do you represent homes that are not listed?", "Many of our homes change hands privately. Tell us what you are looking for and we will let you know discreetly when something suitable comes up."],
  ["How do you value a home I want to sell?", "Your advisor visits, studies recent comparable sales and current demand, and gives you a written valuation with a recommended strategy."],
  ["Which markets do you cover?", "Marbella, Lake Como, the Côte d'Azur and Comporta in Europe; Malibu, the Hamptons, Aspen and Miami Beach in the United States."],
];

export const interests: [value: string, label: string][] = [
  ["buying", "Buying a home"],
  ["selling", "Selling a home"],
  ["investment", "Investment advice"],
  ["other", "Something else"],
];

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

/** Reference shown on the enquiry card (ES-101 … ES-108), stable by portfolio order. */
export function reference(p: Property): string {
  return `ES-${properties.indexOf(p) + 101}`;
}

/** Three other homes, same region first. */
export function related(p: Property, n = 3): Property[] {
  return properties
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.region === p.region) - Number(a.region === p.region))
    .slice(0, n);
}
