import { useEffect, useState } from "react";
import { flightDeals, formatPrice, hotels, tours, type FlightDeal, type Hotel, type Tour } from "../data";
import { TRAVELPAYOUTS } from "../config";
import { Button, Container, Flag, PartnerNote, Stars, Tag } from "../ui";
import { BookingModal, type Bookable } from "../components/BookingModal";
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

function FlightRow({ flight, onBook }: { flight: FlightDeal; onBook: (b: Bookable) => void }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
        <IconPlane size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold">
          {flight.from.replace(/ \(.*\)/, "")} <span className="text-muted">→</span> {flight.to.replace(/ \(.*\)/, "")}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {flight.airline} · {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`} · {flight.duration} · {flight.dates}
        </p>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted">
          <Flag country={flight.country} size={14} /> {flight.country}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="text-right">
          <p className="text-xs text-muted">from</p>
          <p className="text-xl font-bold tabular-nums">{formatPrice(flight.price)}</p>
          <p className="text-xs text-muted">roundtrip / person</p>
        </div>
        <Button size="sm" onClick={() => onBook({ type: "flight", title: `${flight.from.replace(/ \(.*\)/, "")} → ${flight.to.replace(/ \(.*\)/, "")}`, detail: `${flight.airline} · ${flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`} · ${flight.duration}`, price: flight.price, unit: "traveller", qtyLabel: "Travellers", qtyMin: 1, qtyMax: 9 })}>
          Book
        </Button>
      </div>
    </li>
  );
}

function HotelRow({ hotel, onBook }: { hotel: Hotel; onBook: (b: Bookable) => void }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row">
      <img src={hotel.image} alt={hotel.name} className="h-40 w-full shrink-0 rounded-lg object-cover sm:h-32 sm:w-44" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-lg font-semibold">{hotel.name}</p>
          <Tag tone="lemon">{hotel.stars}★</Tag>
        </div>
        <p className="text-sm text-muted">
          {hotel.city}, {hotel.country}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <Stars rating={hotel.stars} size={13} />
          <span className="text-xs text-muted">
            {hotel.rating} · {hotel.reviews.toLocaleString()} reviews
          </span>
        </div>
        <p className="mt-2 text-sm text-ink/80">{hotel.tagline}</p>
      </div>
      <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
        <div className="text-right">
          <p className="text-xs text-muted">from</p>
          <p className="text-xl font-bold tabular-nums">{formatPrice(hotel.price)}</p>
          <p className="text-xs text-muted">/ night</p>
        </div>
        <Button size="sm" onClick={() => onBook({ type: "hotel", title: hotel.name, detail: `${hotel.city}, ${hotel.country} · ${hotel.stars}★`, price: hotel.price, unit: "night", qtyLabel: "Nights", qtyMin: 1, qtyMax: 14, image: hotel.image })}>
          Book
        </Button>
      </div>
    </li>
  );
}

function ActivityRow({ tour, onBook }: { tour: Tour; onBook: (b: Bookable) => void }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-card sm:flex-row">
      <img src={tour.image} alt={tour.shortTitle} className="h-40 w-full shrink-0 rounded-lg object-cover sm:h-32 sm:w-44" />
      <div className="min-w-0 flex-1">
        <p className="text-lg font-semibold leading-snug">{tour.shortTitle}</p>
        <div className="mt-1 flex items-center gap-2 text-sm text-muted">
          <Flag country={tour.country} size={14} /> {tour.city}, {tour.country} <span>·</span> {tour.duration}
        </div>
        <div className="mt-1 flex items-center gap-2">
          <Stars rating={tour.rating} size={13} />
          <span className="text-xs text-muted">
            {tour.rating} · {tour.reviews.toLocaleString()}+ reviews
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-ink/80">{tour.overview}</p>
      </div>
      <div className="flex items-end justify-between gap-4 sm:flex-col sm:items-end">
        <div className="text-right">
          <p className="text-xs text-muted">from</p>
          <p className="text-xl font-bold tabular-nums">{formatPrice(tour.price)}</p>
          <p className="text-xs text-muted">/ person</p>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="sm" onClick={() => onBook({ type: "tour", title: tour.shortTitle, detail: `${tour.city}, ${tour.country} · ${tour.duration}`, price: tour.price, unit: "person", qtyLabel: "Travellers", qtyMin: 1, qtyMax: 12, image: tour.image })}>
            Book
          </Button>
          <a href={`#/tour/${tour.slug}`} className="inline-flex h-9 items-center justify-center rounded-lg border border-brand px-3.5 text-sm font-semibold text-brand hover:bg-brand-soft">
            Details
          </a>
        </div>
      </div>
    </li>
  );
}

export function SearchPage({ params }: { params: URLSearchParams }) {
  const rawType = params.get("type") || "flights";
  const initial = (["flights", "hotels", "activities"].includes(rawType) ? rawType : "flights") as SearchType;
  const [tab, setTab] = useState<SearchType>(initial);
  const [sort, setSort] = useState<"recommended" | "price" | "price-desc">("recommended");
  const [booking, setBooking] = useState<Bookable | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTab(initial);
  }, [initial]);

  const from = params.get("from") || "";
  const to = (params.get("to") || "").trim();
  const date = params.get("date") || "";
  const travelers = Math.max(1, Number(params.get("travelers") || "2") || 2);

  const matches = (...haystack: string[]) => !to || haystack.some((h) => h.toLowerCase().includes(to.toLowerCase()));
  const byPrice = (a: { price: number }, b: { price: number }) => a.price - b.price;

  const flightResults = flightDeals
    .filter((f) => matches(f.city, f.country, f.to, f.from))
    .sort((a, b) => (sort === "price" ? byPrice(a, b) : sort === "price-desc" ? byPrice(b, a) : 0));
  const hotelResults = hotels.filter((h) => matches(h.city, h.country, h.name)).sort((a, b) => (sort === "price" ? byPrice(a, b) : sort === "price-desc" ? byPrice(b, a) : 0));
  const activityResults = tours.filter((t) => matches(t.city, t.country, t.title)).sort((a, b) => (sort === "price" ? byPrice(a, b) : sort === "price-desc" ? byPrice(b, a) : 0));

  const results = tab === "flights" ? flightResults.length : tab === "hotels" ? hotelResults.length : activityResults.length;
  const headings: Record<SearchType, string> = {
    flights: to ? `Flights to ${to}` : "Flights to Italy, India & Morocco",
    hotels: to ? `Hotels in ${to}` : "Boutique hotels & riads",
    activities: to ? `Things to do in ${to}` : "Tours & activities",
  };
  const emptyText: Record<SearchType, string> = {
    flights: "No fares match that route yet. Try a nearby city or browse all trending deals.",
    hotels: "No stays match that search. Try Rome, Jaipur or Marrakech.",
    activities: "No experiences match that search. Try a nearby city or browse all tours.",
  };

  const book = (b: Bookable) => {
    setBooking(b);
    setOpen(true);
  };

  // When a Travelpayouts widget script is configured (src/config.ts),
  // the live widget replaces the demo results for that tab:
  // Aviasales → flights, Klook → activities, hotel widget → hotels.
  const widgetSrc =
    tab === "flights"
      ? TRAVELPAYOUTS.flightWidgetScript
      : tab === "hotels"
        ? TRAVELPAYOUTS.hotelWidgetScript
        : TRAVELPAYOUTS.klookWidgetScript;

  return (
    <Container className="py-8 sm:py-12">
      <div className="rounded-2xl bg-surface p-4 sm:p-6">
        <SearchWidget />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{headings[tab]}</h1>
          <p className="mt-1 text-sm text-muted">
            {results} {results === 1 ? "result" : "results"}
            {date && ` · ${date}`}
            {tab !== "hotels" && ` · ${travelers} traveller${travelers > 1 ? "s" : ""}`}
            {from && ` · from ${from}`}
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-muted">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-10 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand">
            <option value="recommended">Recommended</option>
            <option value="price">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className="mt-5 flex gap-1 rounded-xl border border-line bg-white p-1 sm:w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn("flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors sm:flex-none", tab === t.id ? "bg-brand-soft text-brand" : "text-muted hover:text-ink")}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {widgetSrc ? (
        <div className="mt-6">
          <TravelpayoutsWidget src={widgetSrc} label={`${tab} search widget`} />
          <PartnerNote className="mt-3" />
        </div>
      ) : results === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-line p-10 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface text-muted">
            <IconSearch size={24} />
          </span>
          <p className="mt-4 font-semibold">Nothing found for "{to}"</p>
          <p className="mt-1 text-sm text-muted">{emptyText[tab]}</p>
          <a href={`#/search?type=${tab}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            Browse all {tab} <IconArrowRight size={14} />
          </a>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {tab === "flights" && flightResults.map((f) => <FlightRow key={f.id} flight={f} onBook={book} />)}
          {tab === "hotels" && hotelResults.map((h) => <HotelRow key={h.id} hotel={h} onBook={book} />)}
          {tab === "activities" && activityResults.map((t) => <ActivityRow key={t.id} tour={t} onBook={book} />)}
        </ul>
      )}

      <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-xl bg-surface p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <IconBed size={20} className="text-brand" />
          <p className="text-sm">
            <span className="font-semibold">Pair your trip with a stay.</span>{" "}
            <span className="text-muted">Our curated riads and palace hotels include breakfast and free cancellation.</span>
          </p>
        </div>
        <button onClick={() => setTab("hotels")} className="text-sm font-semibold text-brand hover:underline">
          Browse hotels →
        </button>
      </div>
      <PartnerNote className="mt-4" />

      <BookingModal open={open} onClose={() => setOpen(false)} item={booking} defaultQty={tab === "hotels" ? 2 : travelers} />
    </Container>
  );
}
