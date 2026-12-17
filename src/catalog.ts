import { images, type Country } from "./data";
import colosseumImg from "./assets/images/colosseum.jpg";
import amberFortImg from "./assets/images/amber-fort.jpg";

export interface Experience {
  id: string;
  title: string;
  city: string;
  country: Country;
  duration: string;
  summary: string;
  image: string;
  klookUrl: string;
  searchTerms: string[];
  tourId?: string;
}

// These lead to actual Klook listings. Availability, inclusions and final
// prices are selected on Klook, not inside Magik Travel.
export const experiences: Experience[] = [
  {
    id: "vatican-guided",
    tourId: "vatican",
    title: "Vatican Museums, Sistine Chapel & St. Peter's Tour",
    city: "Rome",
    country: "Italy",
    duration: "3 hours",
    summary: "A guided introduction to the Vatican Museums and Michelangelo's Sistine Chapel.",
    image: images.hotelRome,
    klookUrl: "https://www.klook.com/activity/116565-vatican-museums-sistine-chapel-st-peter-s-basilica-tour-in-rome/",
    searchTerms: ["Vatican", "Sistine Chapel", "St Peter's Basilica"],
  },
  {
    id: "colosseum-rome",
    title: "Colosseum, Roman Forum & Palatine Hill Experience",
    city: "Rome",
    country: "Italy",
    duration: "3 hours",
    summary: "Discover ancient Rome's arena and the archaeological heart of the city.",
    image: colosseumImg,
    klookUrl: "https://www.klook.com/activity/117506-skip-the-line-the-colosseum-roman-forum-palatine-hill-experience/",
    searchTerms: ["Colosseum", "Roman Forum", "Ancient Rome"],
  },
  {
    id: "amalfi-day-trip",
    tourId: "amalfi",
    title: "Amalfi Coast & Positano Day Tour from Rome",
    city: "Rome",
    country: "Italy",
    duration: "12.5 hours",
    summary: "A day of pastel villages, sea views and time to wander Positano and Amalfi.",
    image: images.italy,
    klookUrl: "https://www.klook.com/activity/2835-positano-amalfi-coast-day-tour-rome/",
    searchTerms: ["Amalfi", "Positano", "Coastal"],
  },
  {
    id: "florence-foodies",
    title: "Florence Foodies Walking Tour",
    city: "Florence",
    country: "Italy",
    duration: "2.5 hours",
    summary: "Taste Tuscan specialities as you explore Florence's food shops and streets.",
    image: images.florence,
    klookUrl: "https://www.klook.com/activity/99420-florence-foodies-walking-tour/",
    searchTerms: ["Firenze", "Tuscany", "Food Tour"],
  },
  {
    id: "taj-sunrise-from-delhi",
    tourId: "taj-sunrise",
    title: "Taj Mahal & Agra Fort Day Tour from Delhi",
    city: "Delhi",
    country: "India",
    duration: "12 hours",
    summary: "Travel from Delhi to Agra for the Taj Mahal and Agra Fort with a guide.",
    image: images.tajSunrise,
    klookUrl: "https://www.klook.com/activity/18796-sunrise-tour-taj-mahal-fort-agra/",
    searchTerms: ["Agra", "Taj Mahal", "Sunrise", "Agra Fort"],
  },
  {
    id: "golden-triangle-3d2n",
    tourId: "golden-triangle",
    title: "Golden Triangle: Delhi, Agra & Jaipur",
    city: "Delhi",
    country: "India",
    duration: "3 days",
    summary: "An introduction to three of India's landmark cities with a private guide.",
    image: images.heroTaj,
    klookUrl: "https://www.klook.com/activity/11023-3d2n-golden-triangle-tour-delhi/",
    searchTerms: ["Agra", "Jaipur", "Amber Fort", "Golden Triangle"],
  },
  {
    id: "old-delhi-food",
    title: "Old Delhi Spice Market, Street Food & Temples",
    city: "Delhi",
    country: "India",
    duration: "4 hours",
    summary: "Explore Chandni Chowk's markets, landmarks and local food traditions.",
    image: images.delhi,
    klookUrl: "https://www.klook.com/activity/130424-red-fort-jama-masjid-chandni-chowk-with-food-tasting-tuk-tuk/",
    searchTerms: ["Chandni Chowk", "Street Food", "Jama Masjid"],
  },
  {
    id: "jaipur-sightseeing",
    title: "Jaipur Palaces & Amber Fort Day Tour",
    city: "Jaipur",
    country: "India",
    duration: "Full day",
    summary: "A guided visit to Amber Fort, City Palace, Hawa Mahal and Jaipur's royal heritage.",
    image: amberFortImg,
    klookUrl: "https://www.klook.com/activity/6109-full-day-jaipur-sightseeing-tour-jaipur/",
    searchTerms: ["Amber Fort", "Hawa Mahal", "Pink City"],
  },
  {
    id: "agra-half-day",
    title: "Taj Mahal & Agra Fort Private Half-Day Tour",
    city: "Agra",
    country: "India",
    duration: "5 hours",
    summary: "An Agra-based guided visit to two iconic Mughal monuments.",
    image: images.agraFort,
    klookUrl: "https://www.klook.com/activity/10017-private-tour-of-taj-mahal-and-agra-fort-agra/",
    searchTerms: ["Taj Mahal", "Agra Fort", "Mughal"],
  },
  {
    id: "merzouga-sahara",
    tourId: "sahara",
    title: "3-Day Merzouga & Sahara Desert Tour",
    city: "Marrakech",
    country: "Morocco",
    duration: "3 days",
    summary: "Cross the Atlas and continue into the dunes for a desert-camp experience.",
    image: images.sahara,
    klookUrl: "https://www.klook.com/activity/99784-3d2n-merzouga-sahara-desert-tour-marrakech/",
    searchTerms: ["Merzouga", "Sahara", "Atlas Mountains", "Desert Camp"],
  },
  {
    id: "marrakech-food",
    tourId: "souks",
    title: "Marrakech Street Food Night Tour",
    city: "Marrakech",
    country: "Morocco",
    duration: "2-3 hours",
    summary: "Taste local dishes while exploring the medina and Jemaa el-Fnaa after dark.",
    image: images.morocco,
    klookUrl: "https://www.klook.com/activity/103709-street-food-night-tour-marrakech/",
    searchTerms: ["Marrakesh", "Souks", "Jemaa el-Fnaa"],
  },
  {
    id: "fes-medina",
    title: "Fes Medina, Madrasa & Tanneries Tour",
    city: "Fes",
    country: "Morocco",
    duration: "Half day",
    summary: "Walk Fes el Bali to its artisan workshops, madrasa and tanneries.",
    image: images.fes,
    klookUrl: "https://www.klook.com/activity/146358-fes-museum-al-attarine-madrasa-tannery-and-medina-tour/",
    searchTerms: ["Fez", "Fes el Bali", "Tannery", "Imperial Cities"],
  },
  {
    id: "ait-benhaddou",
    title: "Ait Benhaddou & Ouarzazate Day Trip",
    city: "Marrakech",
    country: "Morocco",
    duration: "Full day",
    summary: "See the Atlas passes, Ouarzazate and the historic Ait Benhaddou kasbah.",
    image: images.morocco,
    klookUrl: "https://www.klook.com/activity/130247-day-trip-from-marrakech-explore-ouarzazate-and-ait-benhaddou/",
    searchTerms: ["Ouarzazate", "Ait Benhaddou", "Atlas Mountains", "Kasbah"],
  },
];

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

export function findExperiences(query: string): Experience[] {
  const term = normalize(query);
  if (!term) return experiences;
  return experiences.filter((experience) =>
    [experience.title, experience.city, experience.country, ...experience.searchTerms].some((value) => normalize(value).includes(term)),
  );
}

export function experienceForTour(tourId: string): Experience | undefined {
  return experiences.find((experience) => experience.tourId === tourId);
}