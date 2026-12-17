import heroTaj from "./assets/images/hero-taj.jpg";
import italyImg from "./assets/images/italy.jpg";
import moroccoImg from "./assets/images/morocco.jpg";
import saharaImg from "./assets/images/sahara.jpg";
import agraFortImg from "./assets/images/agra-fort.jpg";
import tajSunriseImg from "./assets/images/taj-sunrise.jpg";
import hotelJaipurImg from "./assets/images/hotel-jaipur.jpg";
import riadImg from "./assets/images/riad-marrakech.jpg";
import hotelRomeImg from "./assets/images/hotel-rome.jpg";
import florenceImg from "./assets/images/florence.jpg";
import delhiImg from "./assets/images/delhi.jpg";
import fesImg from "./assets/images/fes.jpg";
import blogSeeds from "../shared/blog-seeds.json";

export const images = {
  heroTaj,
  italy: italyImg,
  morocco: moroccoImg,
  sahara: saharaImg,
  agraFort: agraFortImg,
  tajSunrise: tajSunriseImg,
  hotelJaipur: hotelJaipurImg,
  riad: riadImg,
  hotelRome: hotelRomeImg,
  florence: florenceImg,
  delhi: delhiImg,
  fes: fesImg,
};

export const countries = ["Italy", "India", "Morocco"] as const;
export type Country = (typeof countries)[number];

export function isCountry(value: string): value is Country {
  return (countries as readonly string[]).includes(value);
}

export function normalizeCountry(value: string): Country | undefined {
  const v = value.trim().toLowerCase();
  return countries.find((c) => c.toLowerCase() === v);
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US")}`;

export const cityOptions = [
  "Rome",
  "Florence",
  "Positano",
  "Venice",
  "Delhi",
  "Agra",
  "Jaipur",
  "Mumbai",
  "Marrakech",
  "Fes",
  "Merzouga",
  "Casablanca",
];

export const dateOptions = [
  "Any dates",
  "This weekend",
  "Next week",
  "Next month",
  ...Array.from({ length: 6 }, (_, index) => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + index, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }),
];

/* ------------------------------- Destinations ------------------------------ */

export interface Destination {
  name: Country;
  tagline: string;
  image: string;
  blurb: string;
  bestTime: string;
  currency: string;
  language: string;
  gettingThere: string;
  highlights: string[];
  quizBlurb: string;
}

export const destinations: Record<Country, Destination> = {
  Italy: {
    name: "Italy",
    tagline: "Art, Gastronomy & Coastal Escapes",
    image: italyImg,
    blurb:
      "From Rome's layered ruins to the lemon-scented cliffs of the Amalfi Coast, Italy rewards travellers who linger over lunch. Our guides cover the big sights and the quiet trattorie in between.",
    bestTime: "April – June, September – October",
    currency: "Euro (€)",
    language: "Italian",
    gettingThere: "Fly into Rome FCO or Milan MXP; high-speed trains connect most cities in under three hours.",
    highlights: ["Skip-the-line Vatican & Colosseum", "Amalfi Coast day trips", "Small-group food walks", "Sunset Vespa tours of Tuscany"],
    quizBlurb: "You're drawn to long lunches, Renaissance cities and turquoise coves. Italy is calling.",
  },
  India: {
    name: "India",
    tagline: "Royal Palaces, Culture & Spiritual Trails",
    image: heroTaj,
    blurb:
      "Mughal domes, pink city bazaars and the hush of a sunrise at the Taj — India is a rush of colour and calm in equal measure. We keep the logistics simple so you can say yes to everything else.",
    bestTime: "October – March",
    currency: "Indian Rupee (₹)",
    language: "Hindi & English",
    gettingThere: "Fly into Delhi DEL or Jaipur JAI; private drivers make the Golden Triangle effortless.",
    highlights: ["Sunrise Taj Mahal tours", "Amber Fort & Hawa Mahal", "Old Delhi street food walks", "Heritage palace stays"],
    quizBlurb: "You want early starts, grand palaces and food with a story. India will not disappoint.",
  },
  Morocco: {
    name: "Morocco",
    tagline: "Imperial Cities, Riads & Desert Tours",
    image: moroccoImg,
    blurb:
      "Labyrinthine medinas, mint tea on rooftops and a night under Saharan stars — Morocco feels a world away and is only a short flight from Europe. Discover riads and desert camps, then confirm availability with the provider.",
    bestTime: "September – May",
    currency: "Moroccan Dirham (MAD)",
    language: "Arabic, French, Amazigh",
    gettingThere: "Fly into Marrakech RAK or Casablanca CMN; trains link Casablanca, Rabat and Fes.",
    highlights: ["Sahara camel treks & camps", "Souk and street food tours", "Ait Benhaddou & Atlas crossings", "Hammam & riad stays"],
    quizBlurb: "You'd rather wander without a map and bargain for a rug. Morocco is your kind of beautiful chaos.",
  },
};

/* ---------------------------------- Tours ---------------------------------- */

export interface ItineraryStop {
  time: string;
  title: string;
  description: string;
}
export interface Review {
  name: string;
  country: string;
  date: string;
  rating: number;
  text: string;
}
export interface Tour {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  country: Country;
  city: string;
  price: number;
  duration: string;
  transport: string;
  languages: string[];
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  overview: string;
  itinerary: ItineraryStop[];
  included: string[];
  excluded: string[];
  knowBefore: string[];
  badges: string[];
  partner: string;
  reviewsList: Review[];
  featured: boolean;
}

export const tours: Tour[] = [
  {
    id: "taj-sunrise",
    slug: "sunrise-taj-mahal-agra-fort-private-tour",
    title: "Sunrise Taj Mahal & Agra Fort Private Tour",
    shortTitle: "Sunrise Taj Mahal Tour",
    country: "India",
    city: "Agra",
    price: 35,
    duration: "10–14 hours",
    transport: "Private AC Car",
    languages: ["English", "French", "Spanish"],
    rating: 4.8,
    reviews: 1240,
    image: tajSunriseImg,
    gallery: [tajSunriseImg, agraFortImg],
    overview:
      "Watch the Taj Mahal emerge from the morning mist on a private sunrise tour from Delhi. You'll be collected from your hotel in an air-conditioned car around 3:00 AM, arrive in Agra as the gates open, and step onto the Diana Bench as the marble turns from violet to gold. A local historian guide brings the Mughal era to life before you continue to Agra Fort's red-sandstone palaces and return to Delhi by evening.",
    itinerary: [
      {
        time: "3:00 AM",
        title: "Delhi Hotel Pickup",
        description:
          "Your driver collects you from any hotel in Delhi, Noida or Gurugram. The three-hour drive to Agra follows the Yamuna Expressway with a comfort stop for chai along the way.",
      },
      {
        time: "6:00 AM",
        title: "Sunrise at the Taj Mahal",
        description:
          "Enter with skip-the-line tickets as the sun rises over the Yamuna. Your guide explains the symmetry, pietra dura inlay and the love story of Shah Jahan and Mumtaz Mahal, leaving you free time for photos from the Diana Bench.",
      },
      {
        time: "9:30 AM",
        title: "Breakfast (Included)",
        description: "A relaxed breakfast at a heritage hotel near the Taj's east gate. Vegetarian and Jain options are always available.",
      },
      {
        time: "11:00 AM",
        title: "Agra Fort Exploration",
        description:
          "Tour the Jahangiri Mahal, Khas Mahal and Musamman Burj, where Shah Jahan was imprisoned with a view of the Taj. The ramparts offer a spectacular perspective over the river.",
      },
      {
        time: "2:00 PM",
        title: "Return Drive to Delhi",
        description:
          "Optional stop at Mehtab Bagh for a back-lit view of the Taj across the river, then the drive back to Delhi with arrival around 5:00–6:00 PM.",
      },
    ],
    included: ["AC Vehicle", "Entry Tickets", "Expert Guide", "Hotel Pickup", "Breakfast", "Bottled Water"],
    excluded: ["Gratuities", "Lunch", "Monument Camera Fees"],
    knowBefore: [
      "Dress code: shoulders and knees should be covered to enter the Taj Mahal mausoleum.",
      "Shoe covers or going barefoot are required inside the main mausoleum; covers are provided.",
      "Only a small bag, phone, camera and water bottle are allowed past security; leave the rest in the car.",
      "The Taj Mahal is closed to visitors on Fridays; this tour operates Saturday to Thursday.",
      "Bring your passport: foreign visitors must show ID to enter the monuments.",
    ],
    badges: ["Mobile Tickets Accepted", "Skip the Line Entry Included", "Round-trip Hotel Transfer"],
    partner: "Viator / GetYourGuide",
    reviewsList: [
      {
        name: "Amelia R.",
        country: "United Kingdom",
        date: "12 Jan 2026",
        rating: 5,
        text: "The 3 AM start felt ambitious, but watching the Taj change colour at sunrise was worth every yawn. Our guide Rajesh was a walking encyclopedia.",
      },
      {
        name: "Marcus L.",
        country: "United States",
        date: "28 Dec 2025",
        rating: 5,
        text: "Flawless logistics — the driver was on time, the car spotless, and we skipped a very long queue. Breakfast was a lovely touch.",
      },
      {
        name: "Priya S.",
        country: "Canada",
        date: "3 Nov 2025",
        rating: 4,
        text: "Agra Fort was a highlight we hadn't expected. Only wish we'd had a little longer at the Taj, but the crowds pick up fast.",
      },
    ],
    featured: true,
  },
  {
    id: "vatican",
    slug: "skip-the-line-vatican-museums-sistine-chapel",
    title: "Skip-the-Line Vatican Museums, Sistine Chapel & St. Peter's Basilica",
    shortTitle: "Skip-the-Line Vatican Museums",
    country: "Italy",
    city: "Rome",
    price: 85,
    duration: "3 hours",
    transport: "Walking tour",
    languages: ["English", "Spanish", "German", "Italian"],
    rating: 4.9,
    reviews: 2310,
    image: hotelRomeImg,
    gallery: [hotelRomeImg, italyImg],
    overview:
      "Beat the queues that wrap around the Vatican walls with timed, skip-the-line entry to one of the world's greatest art collections. An art-historian guide leads you through the Gallery of Maps and the Raphael Rooms before the Sistine Chapel, where you'll have time to absorb Michelangelo's ceiling in hushed silence. The tour finishes inside St. Peter's Basilica, with the option to climb the dome.",
    itinerary: [
      {
        time: "8:00 AM",
        title: "Vatican Museums Entry",
        description: "Meet your guide beside the museum entrance and walk straight past the ticket line with timed, skip-the-line entry.",
      },
      {
        time: "8:30 AM",
        title: "Gallery of Maps & Raphael Rooms",
        description: "Wind through the Belvedere Courtyard, the Gallery of Tapestries and into the Raphael Rooms, where the School of Athens unfolds above you.",
      },
      {
        time: "9:45 AM",
        title: "Sistine Chapel",
        description: "Spend unhurried time under Michelangelo's ceiling and Last Judgement while your guide explains the frescoes via headset from outside the chapel.",
      },
      {
        time: "10:30 AM",
        title: "St. Peter's Basilica",
        description: "Enter the basilica through the privileged door reserved for tour groups. See the Pietà, Bernini's baldachin and the tombs of the popes.",
      },
      {
        time: "11:00 AM",
        title: "Optional Dome Climb",
        description: "Choose to climb 551 steps (or take the lift part-way) for a panoramic view over St. Peter's Square and Rome's rooftops.",
      },
    ],
    included: ["Skip-the-Line Tickets", "Licensed Art-Historian Guide", "Headsets", "St. Peter's Basilica Visit"],
    excluded: ["Dome Climb Fee", "Hotel Pickup", "Food & Drinks", "Gratuities"],
    knowBefore: [
      "Dress code is strictly enforced: shoulders and knees must be covered for both men and women.",
      "Large bags, backpacks and tripods must be left at the cloakroom; only small handbags are permitted.",
      "Photography is not allowed inside the Sistine Chapel.",
      "Security checks are mandatory for all visitors, including those with skip-the-line tickets.",
      "The Vatican Museums are closed on Sundays except the last Sunday of each month.",
    ],
    badges: ["Skip the Line Entry Included", "Small Group (Max 20)", "Instant Confirmation"],
    partner: "GetYourGuide",
    reviewsList: [
      {
        name: "Sofia M.",
        country: "Australia",
        date: "19 Jan 2026",
        rating: 5,
        text: "Our guide Giulia made the Raphael Rooms come alive. We walked past a two-hour queue and had the Sistine Chapel almost to ourselves at 9:45.",
      },
      {
        name: "Daniel K.",
        country: "Germany",
        date: "30 Dec 2025",
        rating: 5,
        text: "Well-paced, great headsets and a small group. The dome climb at the end was the cherry on top.",
      },
      {
        name: "Grace O.",
        country: "Ireland",
        date: "5 Nov 2025",
        rating: 5,
        text: "Worth every cent. Three hours felt like ten minutes.",
      },
    ],
    featured: true,
  },
  {
    id: "sahara",
    slug: "3-day-sahara-desert-safari-merzouga",
    title: "3-Day Sahara Desert Safari: Merzouga Dunes & Camel Trek",
    shortTitle: "3-Day Sahara Desert Safari",
    country: "Morocco",
    city: "Marrakech",
    price: 149,
    duration: "3 days",
    transport: "Air-conditioned minivan",
    languages: ["English", "French", "Arabic"],
    rating: 4.7,
    reviews: 980,
    image: saharaImg,
    gallery: [saharaImg, moroccoImg],
    overview:
      "Cross the High Atlas mountains, walk the ksar of Ait Benhaddou and ride a camel into the Erg Chebbi dunes on this three-day journey from Marrakech. Nights are spent in a traditional riad in the Dades Valley and a desert camp under some of the darkest skies in Morocco, with drumming around the fire and a sunrise over the dunes before the long drive back.",
    itinerary: [
      {
        time: "Day 1 · 7:00 AM",
        title: "Marrakech Departure & Atlas Crossing",
        description: "Leave the city behind and wind up over the Tizi n'Tichka pass (2,260 m) with stops for mint tea and mountain views.",
      },
      {
        time: "Day 1 · 11:30 AM",
        title: "Ait Benhaddou & Ouarzazate",
        description: "Explore the UNESCO-listed kasbah that has starred in countless films, then continue through the palm-lined Dades Valley to your riad.",
      },
      {
        time: "Day 2 · 9:00 AM",
        title: "Todra Gorges & the Road to Merzouga",
        description: "Walk beneath the 300-metre cliffs of the Todra Gorges, lunch in a Berber village and arrive at the edge of the dunes by late afternoon.",
      },
      {
        time: "Day 2 · Sunset",
        title: "Camel Trek & Desert Camp",
        description: "Ride a camel into Erg Chebbi as the sand turns copper. Dinner, drumming and stargazing around the campfire round out the night.",
      },
      {
        time: "Day 3 · 7:30 AM",
        title: "Sunrise over the Dunes & Return",
        description: "Climb the nearest dune for sunrise, breakfast at camp, then drive back to Marrakech via a different Atlas route, arriving around 8:00 PM.",
      },
    ],
    included: ["Transport in AC Minivan", "Camel Trek", "2 Nights Accommodation", "Breakfasts & Dinners", "Local Driver/Guide"],
    excluded: ["Lunches", "Drinks", "Gratuities", "Personal Expenses"],
    knowBefore: [
      "Days are long: expect 7–8 hours of driving on days one and three with frequent photo stops.",
      "Desert nights are cold from November to February — bring layers even if the daytime is warm.",
      "Camp facilities are comfortable but basic; private tents with bathrooms can be upgraded on site.",
      "Motion-sickness remedies are recommended for the winding Atlas roads.",
      "Bring cash in dirhams; there are no ATMs between Ouarzazate and Merzouga.",
    ],
    badges: ["Free Cancellation up to 7 Days", "Small Group (Max 15)", "Hotel Pickup Included"],
    partner: "Viator",
    reviewsList: [
      {
        name: "Liam & Hana",
        country: "New Zealand",
        date: "24 Jan 2026",
        rating: 5,
        text: "The camel trek at sunset and the night sky in Merzouga were the highlight of our whole Morocco trip. Our driver Youssef was fantastic.",
      },
      {
        name: "Chloe B.",
        country: "France",
        date: "15 Dec 2025",
        rating: 4,
        text: "Long drives but completely worth it. Bring a pillow for the van and a warm jacket for the camp.",
      },
      {
        name: "Tomasz W.",
        country: "Poland",
        date: "2 Nov 2025",
        rating: 5,
        text: "Ait Benhaddou alone justifies the trip. The riad in the Dades Valley was a lovely surprise.",
      },
    ],
    featured: true,
  },
  {
    id: "amalfi",
    slug: "amalfi-coast-positano-day-trip-from-rome",
    title: "Amalfi Coast & Positano Day Trip from Rome",
    shortTitle: "Amalfi Coast & Positano Day Trip",
    country: "Italy",
    city: "Rome",
    price: 95,
    duration: "12 hours",
    transport: "AC Coach",
    languages: ["English", "Spanish"],
    rating: 4.6,
    reviews: 1530,
    image: italyImg,
    gallery: [italyImg, hotelRomeImg],
    overview:
      "Swap the bustle of Rome for lemon groves and pastel villages on a full-day coach trip to the Amalfi Coast. Stop at a viewpoint above Positano for photos, enjoy free time for lunch by the harbour, then continue to Amalfi for its cathedral and gelato before the scenic drive home along the coast road.",
    itinerary: [
      {
        time: "6:30 AM",
        title: "Rome Departure",
        description: "Board the air-conditioned coach near Termini station and settle in for the drive south with a coffee stop on the way.",
      },
      {
        time: "9:30 AM",
        title: "Positano Photo Stop",
        description: "Pause at the cliff-top viewpoint for the classic postcard shot of Positano's pastel houses stacked above the sea.",
      },
      {
        time: "10:15 AM",
        title: "Positano Free Time",
        description: "Two hours to wander the boutiques, relax on Marina Grande or swim — your tour leader shares the best spots for lunch.",
      },
      {
        time: "1:00 PM",
        title: "Amalfi Town",
        description: "Continue along the coast road to Amalfi for free time in the piazza, a visit to the cathedral and a lemon granita.",
      },
      {
        time: "4:30 PM",
        title: "Coastal Drive & Return",
        description: "The return journey includes a stop at a limoncello farm before arriving back in Rome at approximately 8:30 PM.",
      },
    ],
    included: ["Return Coach Transport", "Tour Leader", "Positano & Amalfi Stops", "Limoncello Tasting"],
    excluded: ["Lunch", "Boat Tickets", "Gratuities", "Hotel Pickup"],
    knowBefore: [
      "Wear comfortable shoes — Positano's streets are steep and cobbled.",
      "Bring swimwear in summer; there's time for a quick dip near Marina Grande.",
      "The coach cannot enter Positano; a local shuttle or 15-minute walk connects the drop-off with the beach.",
      "Traffic on the coast road can delay the return; plan for arrival in Rome around 8:30 PM.",
    ],
    badges: ["Instant Confirmation", "Small Group (Max 25)", "Free Cancellation 24h"],
    partner: "Viator",
    reviewsList: [
      {
        name: "Elena V.",
        country: "Spain",
        date: "20 Jan 2026",
        rating: 5,
        text: "A long day, but seeing Positano appear below the viewpoint was unforgettable. Comfortable coach and a funny, organised leader.",
      },
      {
        name: "James & Ruth",
        country: "United Kingdom",
        date: "9 Dec 2025",
        rating: 4,
        text: "Great value for a day trip from Rome. Would have loved an extra hour in Amalfi.",
      },
      {
        name: "Haruto N.",
        country: "Japan",
        date: "18 Nov 2025",
        rating: 5,
        text: "The limoncello farm stop was a highlight. Everything ran exactly on time.",
      },
    ],
    featured: true,
  },
  {
    id: "souks",
    slug: "marrakech-medina-souks-street-food-tour",
    title: "Marrakech Medina, Souks & Street Food Tour",
    shortTitle: "Marrakech Souks & Street Food Tour",
    country: "Morocco",
    city: "Marrakech",
    price: 59,
    duration: "4 hours",
    transport: "Walking tour",
    languages: ["English", "French"],
    rating: 4.8,
    reviews: 1120,
    image: moroccoImg,
    gallery: [moroccoImg, riadImg],
    overview:
      "Follow your nose through the souks of Marrakech on an evening food walk led by a local guide. Taste harira soup, msemen fresh off the griddle, lamb tangia slow-cooked in the hammam coals and mint tea on a rooftop overlooking Jemaa el-Fnaa, while learning how to navigate the medina's 2,000 alleys without getting lost.",
    itinerary: [
      {
        time: "5:30 PM",
        title: "Meeting at Café de France",
        description: "Meet your guide on the terrace overlooking Jemaa el-Fnaa square for a brief introduction to Marrakech's food culture.",
      },
      {
        time: "5:45 PM",
        title: "Souk Semmarine & Bread Ovens",
        description: "Slip into the alleyways to see the communal wood-fired ovens, taste warm khobz with olive oil and sample cured olives.",
      },
      {
        time: "6:45 PM",
        title: "Jemaa el-Fnaa Food Stalls",
        description: "Join locals at the square's steaming stalls for harira, grilled merguez and sheep's head — for the adventurous — with stories behind each dish.",
      },
      {
        time: "7:45 PM",
        title: "Rooftop Mint Tea & Sweets",
        description: "Climb to a rooftop for mint tea, chebakia and pastilla while the call to prayer echoes across the medina.",
      },
      {
        time: "8:30 PM",
        title: "Spice Square & Farewell",
        description: "Finish at the spice sellers with a quick guide to ras el hanout and saffron, plus tips on bargaining for rugs and lanterns.",
      },
    ],
    included: ["Local Guide", "8+ Food Tastings", "Mint Tea & Dessert", "Souk Navigation Tips"],
    excluded: ["Alcoholic Drinks", "Gratuities", "Hotel Pickup"],
    knowBefore: [
      "Come hungry — the tastings add up to a full dinner.",
      "Wear closed shoes and keep valuables in a cross-body bag in the souks.",
      "Vegetarian options are plentiful; tell us about allergies when booking.",
      "The tour runs rain or shine; rooftops are covered.",
    ],
    badges: ["Small Group (Max 12)", "Vegetarian Friendly", "Instant Confirmation"],
    partner: "GetYourGuide",
    reviewsList: [
      {
        name: "Nadia H.",
        country: "United States",
        date: "27 Jan 2026",
        rating: 5,
        text: "Our guide Fatima introduced us to stalls we'd never have dared try alone. The rooftop tea at sunset was magical.",
      },
      {
        name: "Olivier P.",
        country: "Belgium",
        date: "12 Dec 2025",
        rating: 5,
        text: "Four hours, eight tastings, zero regrets. Book this on your first night in Marrakech.",
      },
      {
        name: "Maya T.",
        country: "Israel",
        date: "22 Oct 2025",
        rating: 4,
        text: "Really fun and delicious. Would love a slightly smaller group.",
      },
    ],
    featured: true,
  },
  {
    id: "golden-triangle",
    slug: "golden-triangle-delhi-agra-jaipur-4-day-private-tour",
    title: "Golden Triangle: Delhi, Agra & Jaipur 4-Day Private Tour",
    shortTitle: "Golden Triangle 4-Day Private Tour",
    country: "India",
    city: "Delhi",
    price: 249,
    duration: "4 days",
    transport: "Private AC Car",
    languages: ["English", "French", "Spanish", "German"],
    rating: 4.8,
    reviews: 760,
    image: heroTaj,
    gallery: [heroTaj, agraFortImg, hotelJaipurImg],
    overview:
      "India's greatest hits in four days: the Mughal monuments of Old and New Delhi, sunrise at the Taj Mahal, the pink-hued Hawa Mahal of Jaipur and the hilltop Amber Fort. A private driver and government-approved guides handle the logistics, leaving you free to soak up bazaars, street food and 500 years of history.",
    itinerary: [
      {
        time: "Day 1",
        title: "Delhi: Jama Masjid, Chandni Chowk & Humayun's Tomb",
        description: "Explore the largest mosque in India, ride a cycle rickshaw through the spice markets of Old Delhi, and finish at the garden tomb that inspired the Taj.",
      },
      {
        time: "Day 2",
        title: "Agra: Sunrise Taj Mahal & Agra Fort",
        description: "Drive to Agra and enter the Taj Mahal at sunrise before the crowds, then explore the red-sandstone palaces of Agra Fort in the afternoon.",
      },
      {
        time: "Day 3",
        title: "Fatehpur Sikri & Jaipur: Hawa Mahal & City Palace",
        description: "Stop at the abandoned Mughal capital of Fatehpur Sikri before continuing to Jaipur for the Palace of the Winds and the royal City Palace.",
      },
      {
        time: "Day 4",
        title: "Amber Fort & Return to Delhi",
        description: "Ride up to Amber Fort on an elephant or jeep, wander its mirrored halls, then drive back to Delhi with a stop at a block-printing workshop.",
      },
    ],
    included: ["Private AC Car & Driver", "3 Nights Hotels (4★)", "Breakfasts", "Monument Entries", "Local Guides in Each City"],
    excluded: ["Lunches & Dinners", "Gratuities", "Camera Fees", "International Flights"],
    knowBefore: [
      "Carry passport copies for hotel check-ins and monument tickets.",
      "On Fridays the Taj Mahal is closed, so the itinerary is reordered automatically.",
      "Dress modestly at religious sites; headscarves for mosques are provided.",
      "An optional hot-air balloon ride and folk-dance evening can be added on day 3 in Jaipur.",
    ],
    badges: ["Private Tour", "Hotel Pickup Included", "Free Cancellation 7 Days"],
    partner: "Viator",
    reviewsList: [
      {
        name: "Sarah & Ben",
        country: "Australia",
        date: "18 Jan 2026",
        rating: 5,
        text: "Four days, three cities and not a single logistical hiccup. Our driver Mohan was patient, safe and full of great food recommendations.",
      },
      {
        name: "Lucas G.",
        country: "Brazil",
        date: "1 Dec 2025",
        rating: 5,
        text: "The hotels were lovely and the guides in each city were excellent. Amber Fort at 8 AM is the way to do it.",
      },
      {
        name: "Ingrid S.",
        country: "Norway",
        date: "14 Oct 2025",
        rating: 4,
        text: "Fast-paced but that's the Golden Triangle. We'd have liked one more night in Jaipur.",
      },
    ],
    featured: true,
  },
];

/* ---------------------------------- Hotels --------------------------------- */

export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: Country;
  image: string;
  tagline: string;
  klookUrl: string;
  searchTerms: string[];
}

export const hotels: Hotel[] = [
  {
    id: "hotel-quirinale",
    name: "Hotel Quirinale",
    city: "Rome",
    country: "Italy",
    image: hotelRomeImg,
    tagline: "A classic city-center base on Via Nazionale, near the Opera House.",
    klookUrl: "https://www.klook.com/hotels/detail/948596-hotel-quirinale/",
    searchTerms: ["Roma", "Vatican", "Colosseum"],
  },
  {
    id: "the-raj-palace",
    name: "The Raj Palace",
    city: "Jaipur",
    country: "India",
    image: hotelJaipurImg,
    tagline: "Heritage palace rooms near Jaipur's old city and Amber Road.",
    klookUrl: "https://www.klook.com/hotels/detail/789238-the-raj-palace-small-luxury-hotels-of-the-world/",
    searchTerms: ["Pink City", "Amber Fort", "Rajasthan"],
  },
  {
    id: "riad-hikaya",
    name: "Riad Hikaya",
    city: "Marrakech",
    country: "Morocco",
    image: riadImg,
    tagline: "Kasbah-area riad with a rooftop terrace and spa near the Saadian Tombs.",
    klookUrl: "https://www.klook.com/hotels/detail/42339-riad-hikaya/",
    searchTerms: ["Marrakesh", "Medina", "Kasbah"],
  },
  {
    id: "casual-rinascimento-firenze",
    name: "Casual Rinascimento Firenze",
    city: "Florence",
    country: "Italy",
    image: florenceImg,
    tagline: "Central Florence stay a short walk from Piazza della Signoria.",
    klookUrl: "https://www.klook.com/hotels/detail/1135094-casual-rinascimento-firenze-hotel/",
    searchTerms: ["Firenze", "Duomo", "Tuscany"],
  },
  {
    id: "leela-ambience-delhi",
    name: "The Leela Ambience Convention Hotel",
    city: "Delhi",
    country: "India",
    image: delhiImg,
    tagline: "A comfortable New Delhi base for exploring Old Delhi and the Red Fort.",
    klookUrl: "https://www.klook.com/hotels/detail/255464-the-leela-ambience-convention-hotel-delhi/",
    searchTerms: ["New Delhi", "Chandni Chowk", "Red Fort"],
  },
  {
    id: "riad-fes-baraka",
    name: "Riad Fes Baraka",
    city: "Fes",
    country: "Morocco",
    image: fesImg,
    tagline: "A medina riad close to the Blue Gate and Dar Batha Museum.",
    klookUrl: "https://www.klook.com/hotels/detail/324082-riad-fes-baraka/",
    searchTerms: ["Fez", "Fes el Bali", "Medina"],
  },
  {
    id: "il-san-pietro",
    name: "Il San Pietro di Positano",
    city: "Positano",
    country: "Italy",
    image: italyImg,
    tagline: "A cliffside Amalfi Coast retreat with sea views and a private beach.",
    klookUrl: "https://www.klook.com/hotels/detail/1598-il-san-pietro-di-positano/",
    searchTerms: ["Amalfi Coast", "Salerno", "Coastal"],
  },
  {
    id: "oberoi-amarvilas",
    name: "The Oberoi Amarvilas, Agra",
    city: "Agra",
    country: "India",
    image: tajSunriseImg,
    tagline: "A Taj Mahal-area stay for an early visit to the monument.",
    klookUrl: "https://www.klook.com/hotels/detail/445514-the-oberoi-amarvilas-agra/",
    searchTerms: ["Taj Mahal", "Golden Triangle"],
  },
  {
    id: "touareg-luxury-camp",
    name: "Touareg Luxury Camp",
    city: "Merzouga",
    country: "Morocco",
    image: saharaImg,
    tagline: "A small desert camp near the dunes of Erg Chebbi.",
    klookUrl: "https://www.klook.com/hotels/detail/142668-touareg-luxury-camp/",
    searchTerms: ["Sahara", "Desert", "Erg Chebbi"],
  },
];

const normalizeSearch = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

export function findHotels(query: string): Hotel[] {
  const term = normalizeSearch(query);
  if (!term) return hotels;
  return hotels.filter((hotel) =>
    [hotel.name, hotel.city, hotel.country, ...hotel.searchTerms].some((value) => normalizeSearch(value).includes(term)),
  );
}

/* --------------------------------- Flights --------------------------------- */

export interface FlightDeal {
  id: string;
  from: string;
  to: string;
  city: string;
  country: Country;
  price: number;
  stops: 0 | 1 | 2;
  airline: string;
  duration: string;
  dates: string;
}

export const flightDeals: FlightDeal[] = [
  { id: "f1", from: "New York (JFK)", to: "Rome (FCO)", city: "Rome", country: "Italy", price: 412, stops: 0, airline: "ITA Airways", duration: "8h 55m", dates: "Mar – May" },
  { id: "f2", from: "New York (JFK)", to: "Delhi (DEL)", city: "Delhi", country: "India", price: 589, stops: 1, airline: "Air India", duration: "17h 40m", dates: "Apr – Jun" },
  { id: "f3", from: "New York (JFK)", to: "Marrakech (RAK)", city: "Marrakech", country: "Morocco", price: 479, stops: 1, airline: "Royal Air Maroc", duration: "13h 20m", dates: "Sep – Nov" },
  { id: "f4", from: "London (LHR)", to: "Rome (FCO)", city: "Rome", country: "Italy", price: 98, stops: 0, airline: "British Airways", duration: "2h 35m", dates: "Year-round" },
  { id: "f5", from: "London (LHR)", to: "Marrakech (RAK)", city: "Marrakech", country: "Morocco", price: 76, stops: 0, airline: "easyJet", duration: "3h 45m", dates: "Year-round" },
  { id: "f6", from: "Paris (CDG)", to: "Delhi (DEL)", city: "Delhi", country: "India", price: 439, stops: 0, airline: "Air France", duration: "8h 20m", dates: "Oct – Mar" },
  { id: "f7", from: "Dubai (DXB)", to: "Jaipur (JAI)", city: "Jaipur", country: "India", price: 232, stops: 0, airline: "Air India Express", duration: "3h 10m", dates: "Year-round" },
  { id: "f8", from: "Madrid (MAD)", to: "Marrakech (RAK)", city: "Marrakech", country: "Morocco", price: 64, stops: 0, airline: "Ryanair", duration: "1h 50m", dates: "Year-round" },
  { id: "f9", from: "London (LHR)", to: "Florence (FLR)", city: "Florence", country: "Italy", price: 121, stops: 1, airline: "Lufthansa", duration: "4h 10m", dates: "Apr – Oct" },
  { id: "f10", from: "Toronto (YYZ)", to: "Delhi (DEL)", city: "Delhi", country: "India", price: 612, stops: 1, airline: "Air Canada", duration: "16h 05m", dates: "Sep – May" },
];

/* -------------------------------- Blog posts ------------------------------- */

export interface BlogBlock {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  country: Country;
  image: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  blocks: BlogBlock[];
}

const seedImages: Record<string, string> = {
  "hero-taj": heroTaj,
  italy: italyImg,
  morocco: moroccoImg,
  sahara: saharaImg,
  "agra-fort": agraFortImg,
  "taj-sunrise": tajSunriseImg,
  "hotel-jaipur": hotelJaipurImg,
  "riad-marrakech": riadImg,
  "hotel-rome": hotelRomeImg,
};

/** Resolve a seed image key to the bundled photo (real URLs pass through). */
export function resolveImage(key: string): string {
  return seedImages[key] ?? key;
}

export const blogPosts: BlogPost[] = (blogSeeds as BlogPost[]).map((p) => ({ ...p, image: resolveImage(p.image) }));

/* ----------------------------------- Quiz ---------------------------------- */

export type QuizIcon = "sun" | "landmark" | "utensils" | "mountain" | "waves" | "bag" | "compass" | "sparkles";

export interface QuizOption {
  label: string;
  icon: QuizIcon;
  weights: Record<Country, number>;
}
export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: "What kind of morning makes you happiest?",
    options: [
      { label: "Coffee on a cliffside terrace above the sea", icon: "sun", weights: { Italy: 3, India: 0, Morocco: 0 } },
      { label: "Up before dawn to see marble change colour", icon: "landmark", weights: { Italy: 0, India: 3, Morocco: 0 } },
      { label: "Mint tea in a courtyard painted blue", icon: "waves", weights: { Italy: 0, India: 0, Morocco: 3 } },
      { label: "Wherever the loudest street food is", icon: "utensils", weights: { Italy: 1, India: 1, Morocco: 1 } },
    ],
  },
  {
    question: "Pick a landscape.",
    options: [
      { label: "Turquoise coves and lemon groves", icon: "waves", weights: { Italy: 3, India: 0, Morocco: 0 } },
      { label: "Pink palaces and inlaid marble", icon: "landmark", weights: { Italy: 0, India: 3, Morocco: 0 } },
      { label: "Golden dunes and ochre kasbahs", icon: "mountain", weights: { Italy: 0, India: 0, Morocco: 3 } },
      { label: "A bit of everything, please", icon: "sparkles", weights: { Italy: 1, India: 1, Morocco: 1 } },
    ],
  },
  {
    question: "Your ideal dinner tonight?",
    options: [
      { label: "Hand-rolled pasta and a local red", icon: "utensils", weights: { Italy: 3, India: 0, Morocco: 0 } },
      { label: "A thali with twelve little bowls", icon: "sparkles", weights: { Italy: 0, India: 3, Morocco: 0 } },
      { label: "Tagine with apricots and almonds", icon: "bag", weights: { Italy: 0, India: 0, Morocco: 3 } },
      { label: "Whatever the market is cooking", icon: "sun", weights: { Italy: 1, India: 1, Morocco: 1 } },
    ],
  },
  {
    question: "What's your travel pace?",
    options: [
      { label: "Slow mornings, long lunches", icon: "sun", weights: { Italy: 3, India: 0, Morocco: 0 } },
      { label: "Packed, but with a siesta built in", icon: "compass", weights: { Italy: 0, India: 3, Morocco: 0 } },
      { label: "Wandering without a map", icon: "bag", weights: { Italy: 0, India: 0, Morocco: 3 } },
      { label: "Fast and curious — I'll sleep at home", icon: "mountain", weights: { Italy: 1, India: 1, Morocco: 1 } },
    ],
  },
  {
    question: "Pick a souvenir.",
    options: [
      { label: "A leather journal from a Florentine workshop", icon: "bag", weights: { Italy: 3, India: 0, Morocco: 0 } },
      { label: "A miniature hand-painted elephant", icon: "landmark", weights: { Italy: 0, India: 3, Morocco: 0 } },
      { label: "A rug bargained for in a souk", icon: "sparkles", weights: { Italy: 0, India: 0, Morocco: 3 } },
      { label: "Photos only — I travel light", icon: "waves", weights: { Italy: 1, India: 1, Morocco: 1 } },
    ],
  },
];
