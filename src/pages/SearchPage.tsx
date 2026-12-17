import { useEffect, useState, type ReactNode } from "react";
import { Link, navigate } from "../router";
import { countries, findHotels, flightDeals, hotels, tours, type Country, type FlightDeal, type Hotel } from "../data";
import { experiences, findExperiences, type Experience } from "../catalog";
import { approvedWidgetScript, TRAVELPAYOUTS } from "../config";
import { Container, Flag, PartnerNote } from "../ui";
import { SearchWidget } from "../components/SearchWidget";
import { TravelpayoutsWidget } from "../components/TravelpayoutsWidget";
import { cn } from "../utils/cn";
import { IconArrowRight, IconBed, IconCompass, IconPlane, IconSearch } from "../icons";

type SearchType = "flights" | "hotels" | "activities";
const tabs: { id: SearchType; label: string; icon: typeof IconPlane }[] = [
  { id: "flights", label: "Flights", icon: IconPlane },
  { id: "hotels", label: "Hotels", icon: IconBed },
  { id: "activities", label: "Activities", icon: IconCompass },
];

function OutboundLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
      {children} <IconArrowRight size={15} />
    </a>
  );
}

function flightSearchUrl(flight: FlightDeal, travelers: number): string {
  const origin = flight.from.match(/\(([A-Z]{3})\)/)?.[1];
  const destination = flight.to.match(/\(([A-Z]{3})\)/)?.[1];
  if (!origin || !destination) return "https://www.aviasales.com/";
  return `https://www.aviasales.com/?params=${origin}${destination}${Math.min(9, Math.max(1, travelers))}`;
}

function FlightRow({ flight, travelers }: { flight: FlightDeal; travelers: number }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand"><IconPlane size={20} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold">{flight.from.replace(/ \(.*\)/, "")} <span className="text-muted">→</span> {flight.to.replace(/ \(.*\)/, "")}</p>
        <p className="mt-0.5 text-sm text-muted">Route idea · choose dates and flights on Aviasales</p>
        <p className="mt-2 flex items-center gap-2 text-xs text-muted"><Flag country={flight.country} size={14} /> {flight.country}</p>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <p className="text-right text-xs text-muted">Example fare<br /><span className="text-lg font-bold text-ink">${flight.price}</span></p>
        <OutboundLink href={flightSearchUrl(flight, travelers)}>Check live fares</OutboundLink>
      </div>
    </li>
  );
}

function HotelRow({ hotel }: { hotel: Hotel }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center">
      <img src={hotel.image} alt={`Illustrative view of ${hotel.city}, not a photo of ${hotel.name}`} className="h-40 w-full shrink-0 rounded-lg object-cover sm:h-32 sm:w-44" loading="lazy" />
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold">{hotel.name}</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-muted"><Flag country={hotel.country} size={14} /> {hotel.city}, {hotel.country}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{hotel.tagline}</p>
        <p className="mt-1 text-xs text-muted">Illustrative destination photo. Check rooms, terms and live rates on Klook.</p>
      </div>
      <OutboundLink href={hotel.klookUrl}>View on Klook</OutboundLink>
    </li>
  );
}

function ExperienceRow({ experience }: { experience: Experience }) {
  const editorialTour = tours.find((tour) => tour.id === experience.tourId);
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center">
      <img src={experience.image} alt={`Illustrative view of ${experience.city}`} className="h-40 w-full shrink-0 rounded-lg object-cover sm:h-32 sm:w-44" loading="lazy" />
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold leading-snug">{experience.title}</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-muted"><Flag country={experience.country} size={14} /> {experience.city}, {experience.country} · {experience.duration}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">{experience.summary}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-2">
        <OutboundLink href={experience.klookUrl}>View on Klook</OutboundLink>
        {editorialTour && (
          <Link to={`/tour/${editorialTour.slug}`} className="inline-flex h-9 items-center justify-center rounded-lg border border-brand px-3 text-sm font-semibold text-brand hover:bg-brand-soft">
            Read our guide
          </Link>
        )}
      </div>
    </li>
  );
}

export function SearchPage({ params }: { params: URLSearchParams }) {
  const rawType = params.get("type") || "flights";
  const initial = (["flights", "hotels", "activities"].includes(rawType) ? rawType : "flights") as SearchType;
  const [tab, setTab] = useState<SearchType>(initial);
  const [sort, setSort] = useState<"recommended" | "price" | "price-desc">("recommended");

  useEffect(() => setTab(initial), [initial]);

  const from = (params.get("from") || "").trim();
  const to = (params.get("to") || "").trim();
  const travelers = Math.min(9, Math.max(1, Number(params.get("travelers") || "2") || 2));
  const selectedCountry = countries.find((country) => country === params.get("country")) || "";
  const matchesCountry = (country: Country) => !selectedCountry || country === selectedCountry;
  const matchesFlight = (flight: FlightDeal) =>
    (!to || [flight.city, flight.country, flight.to].some((value) => value.toLowerCase().includes(to.toLowerCase()))) &&
    (!from || flight.from.toLowerCase().includes(from.toLowerCase()));

  const flightResults = flightDeals.filter(matchesFlight).sort((a, b) => sort === "price" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0);
  const matchedHotels = findHotels(to).filter((hotel) => matchesCountry(hotel.country));
  const matchedExperiences = findExperiences(to).filter((experience) => matchesCountry(experience.country));
  const hotelFallback = Boolean(to && matchedHotels.length === 0);
  const activityFallback = Boolean(to && matchedExperiences.length === 0);
  const hotelResults = hotelFallback ? hotels.filter((hotel) => matchesCountry(hotel.country)) : matchedHotels;
  const activityResults = activityFallback ? experiences.filter((experience) => matchesCountry(experience.country)) : matchedExperiences;
  const count = tab === "flights" ? flightResults.length : tab === "hotels" ? hotelResults.length : activityResults.length;
  const heading = tab === "flights" ? (to ? `Flights to ${to}` : "Flight route ideas") : tab === "hotels" ? (to && !hotelFallback ? `Stays for ${to}` : "Popular places to stay") : (to && !activityFallback ? `Experiences for ${to}` : "Popular tours & experiences");
  const widgetSrc = approvedWidgetScript(tab === "flights" ? TRAVELPAYOUTS.flightWidgetScript : tab === "hotels" ? TRAVELPAYOUTS.hotelWidgetScript : TRAVELPAYOUTS.klookWidgetScript);

  const changeTab = (next: SearchType) => navigate(`/search?type=${next}${to ? `&to=${encodeURIComponent(to)}` : ""}${selectedCountry && next !== "flights" ? `&country=${selectedCountry}` : ""}`);
  const changeCountry = (country: string) => navigate(`/search?type=${tab}${to ? `&to=${encodeURIComponent(to)}` : ""}${country ? `&country=${country}` : ""}`);

  return (
    <Container className="py-8 sm:py-12">
      <div className="rounded-2xl bg-surface p-4 sm:p-6">
        <SearchWidget defaultMode={tab === "flights" ? "Flights" : tab === "hotels" ? "Hotels" : "Activities"} initialFrom={from} initialTo={to} />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{heading}</h1>
          <p className="mt-1 text-sm text-muted">{count} curated {tab === "flights" ? "route ideas" : tab === "hotels" ? (count === 1 ? "stay" : "stays") : (count === 1 ? "experience" : "experiences")} across Italy, India & Morocco</p>
        </div>
        {tab === "flights" ? (
          <label className="flex items-center gap-2 text-sm text-muted">Sort
            <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="h-10 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand">
              <option value="recommended">Recommended</option>
              <option value="price">Example fare: low to high</option>
              <option value="price-desc">Example fare: high to low</option>
            </select>
          </label>
        ) : (
          <label className="flex items-center gap-2 text-sm text-muted">Country
            <select value={selectedCountry} onChange={(event) => changeCountry(event.target.value)} className="h-10 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand" aria-label="Filter by country">
              <option value="">All destinations</option>
              {countries.map((country) => <option key={country} value={country}>{country}</option>)}
            </select>
          </label>
        )}
      </div>

      <div className="mt-5 flex gap-1 rounded-xl border border-line bg-white p-1 sm:w-fit" role="tablist" aria-label="Explore travel options">
        {tabs.map((item) => (
          <button key={item.id} role="tab" aria-selected={tab === item.id} onClick={() => changeTab(item.id)} className={cn("flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors sm:flex-none", tab === item.id ? "bg-brand-soft text-brand" : "text-muted hover:text-ink")}>
            <item.icon size={16} /> {item.label}
          </button>
        ))}
      </div>

      {widgetSrc && <div className="mt-6"><TravelpayoutsWidget src={widgetSrc} label={`${tab} partner widget`} /><PartnerNote className="mt-2" /></div>}
      {(tab === "hotels" && hotelFallback || tab === "activities" && activityFallback) && (
        <p className="mt-5 border-l-2 border-brand pl-4 text-sm text-muted">No exact curated match for "{to}" yet. Here are popular options{selectedCountry ? ` in ${selectedCountry}` : " across all three countries"}.</p>
      )}

      {count === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-line p-10 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface text-muted"><IconSearch size={24} /></span>
          <p className="mt-4 font-semibold">No example routes for that search</p>
          <p className="mt-1 text-sm text-muted">Try another departure city or browse all flight routes.</p>
          <Link to="/search?type=flights" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Browse flight ideas <IconArrowRight size={14} /></Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {tab === "flights" && flightResults.map((flight) => <FlightRow key={flight.id} flight={flight} travelers={travelers} />)}
          {tab === "hotels" && hotelResults.map((hotel) => <HotelRow key={hotel.id} hotel={hotel} />)}
          {tab === "activities" && activityResults.map((experience) => <ExperienceRow key={experience.id} experience={experience} />)}
        </ul>
      )}

      <p className="mt-5 text-xs leading-relaxed text-muted">These are editorial suggestions, not live inventory or confirmed prices. Images illustrate the destination. Availability and booking terms are set on the provider's site. Direct Klook and Aviasales links are not affiliate-tracked until Magik Travel partner links are configured.</p>
    </Container>
  );
}
