import { useRef, useState, type RefObject } from "react";
import { Link, navigate } from "../router";
import { countries, destinations, flightDeals, hotels, images, tours } from "../data";
import { useBlogPosts } from "../blogStore";
import { Button, Container, Kicker, PartnerNote, SectionHeader } from "../ui";
import { cn } from "../utils/cn";
import { SearchWidget } from "../components/SearchWidget";
import { TourCard } from "../components/TourCard";
import { BlogCard } from "../components/BlogCard";
import { TravelIllustration } from "../components/TravelIllustration";
import { IconArrowRight, IconBadge, IconCircleCheck, IconHeadphones, IconPlane, IconShield } from "../icons";

function scrollRow(ref: RefObject<HTMLDivElement | null>, dir: 1 | -1) {
  const el = ref.current;
  if (!el) return;
  const card = el.querySelector<HTMLElement>("[data-card]");
  const width = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
  el.scrollBy({ left: dir * width, behavior: "smooth" });
}

function Hero() {
  return (
    <section className="relative bg-ink">
      <img src={images.heroTaj} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/40 to-ink/10" />
      <Container className="relative pb-40 pt-6 sm:pt-8 lg:pb-48">
        <p className="text-right text-sm text-white/80">Partnering with Travelpayouts</p>
        <div className="pt-16 sm:pt-24 lg:pt-28">
          <h1 className="animate-fade-up max-w-2xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Curated Journeys Across Italy, India & Morocco
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-lg text-white/90 [animation-delay:120ms]">
            Compare flights, boutique stays, and handpicked tours in one place.
          </p>
        </div>
      </Container>
      <Container className="relative -mt-28 pb-4 lg:-mt-36">
        <SearchWidget />
      </Container>
    </section>
  );
}

const trust = [
  { icon: IconBadge, title: "Curated ideas", text: "Explore stays and experiences across three countries." },
  { icon: IconCircleCheck, title: "Compare first", text: "Review provider details before choosing your dates." },
  { icon: IconShield, title: "Provider checkout", text: "Booking and payment happen on the provider's site." },
  { icon: IconHeadphones, title: "Travel guides", text: "Plan with practical itineraries and destination tips." },
];

function TrustStrip() {
  return (
    <Container className="py-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {trust.map((t) => (
          <div key={t.title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <t.icon size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">{t.title}</p>
              <p className="text-xs leading-relaxed text-muted">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

function FeaturedDestinations() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeader title="Featured Destinations" subtitle="Three countries, practical travel ideas in one place." />
        <div className="grid gap-6 sm:grid-cols-3">
          {countries.map((c) => {
            const d = destinations[c];
            return (
              <Link key={c} to={`/destinations/${c}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-ink">
                <img src={d.image} alt={d.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-sun">{c}</p>
                  <p className="mt-1 text-xl font-semibold leading-snug text-white">{d.tagline}</p>
                  <span className="mt-3 inline-flex translate-y-1 items-center gap-1 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Explore {c} <IconArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <PartnerNote className="mt-3 text-right" />
      </Container>
    </section>
  );
}

function ToursSection() {
  const row = useRef<HTMLDivElement>(null);
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeader
          title="Featured Experiences & Tours"
          subtitle="Popular experience ideas. Compare dates and terms on Klook."
          onPrev={() => scrollRow(row, -1)}
          onNext={() => scrollRow(row, 1)}
        />
        <div ref={row} className="no-scrollbar -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {tours.map((t) => (
            <TourCard key={t.id} tour={t} data-card="" className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]" />
          ))}
        </div>
      </Container>
    </section>
  );
}

function PlannerBanner() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Interactive Trip Planner & Destination Quiz</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            Answer five quick questions and we'll match you with the country, tours and stay that fit your travel style.
          </p>
          <Button size="lg" className="mt-6" onClick={() => navigate("/quiz")}>
            Find Your Perfect Journey
          </Button>
        </div>
        <TravelIllustration className="mx-auto w-full max-w-md" />
      </Container>
    </section>
  );
}

type DealTab = "all" | "flights" | "hotels";

function DealsSection() {
  const [tab, setTab] = useState<DealTab>("all");
  const tabs: { id: DealTab; label: string }[] = [
    { id: "all", label: "All Deals" },
    { id: "flights", label: "Flights" },
    { id: "hotels", label: "Hotels" },
  ];

  return (
    <section className="py-12 sm:py-16">
      <Container>
        {/* Header stacks on mobile (text full-width, tabs below) and
            sits side-by-side only from the sm breakpoint up. */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-xl">
            <Kicker>The practical details, beautifully handled</Kicker>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Flights & Stays Deals</h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Compare indicative fares, then browse intimate hotels and riads chosen for character and location.
            </p>
          </div>
          <div className="flex shrink-0 self-start gap-1 rounded-full bg-surface p-1 sm:self-auto" role="tablist" aria-label="Filter deals">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  tab === t.id ? "bg-white text-brand shadow-card" : "text-muted hover:text-ink",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className={cn("grid gap-6", tab === "all" ? "lg:grid-cols-[1fr_1.45fr]" : "max-w-3xl")}>
          {tab !== "hotels" && (
          <div className="rounded-xl border border-line bg-white p-6 shadow-card">
            <h3 className="text-xl font-bold">Flight Route Ideas</h3>
            <ul className="mt-2 divide-y divide-line">
              {flightDeals.slice(0, 3).map((f) => (
                <li key={f.id}>
                  <Link to={`/search?type=flights&to=${encodeURIComponent(f.city)}`} className="group flex items-center gap-4 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <IconPlane size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold transition-colors group-hover:text-brand">{f.city}</p>
                      <p className="truncate text-sm text-muted">
                        {f.from.replace(/ \(.*\)/, "")} → {f.city} · {f.stops === 0 ? "Nonstop" : `${f.stops} stop`} · {f.duration}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted">example fare</p>
                      <p className="font-bold tabular-nums">${f.price}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <PartnerNote />
              <Link to="/search?type=flights" className="text-sm font-semibold text-brand hover:underline">
                All flight deals →
              </Link>
            </div>
          </div>
          )}

          {tab !== "flights" && (
          <div className="rounded-xl border border-line bg-white p-6 shadow-card">
            <h3 className="text-xl font-bold">Popular Stays</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {hotels.slice(0, 3).map((h) => (
                <div key={h.id} className="flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-surface">
                    <img src={h.image} alt={`Illustrative view of ${h.city}, not a property photograph`} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-snug">
                    {h.name} <span className="font-normal text-muted">({h.city})</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">Check live rooms and rates on Klook</p>
                  <a href={h.klookUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-lg bg-brand px-3 text-xs font-semibold text-white hover:bg-brand-dark">
                    View on Klook
                  </a>
                </div>
              ))}
            </div>
            <Link to="/search?type=hotels" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Browse all {hotels.length} stays <IconArrowRight size={14} /></Link>
          </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function BlogSection() {
  const row = useRef<HTMLDivElement>(null);
  const posts = useBlogPosts();
  return (
    <section className="py-12 pb-20 sm:py-16 sm:pb-24">
      <Container>
        <SectionHeader
          title="Travel Guides & Latest Tips"
          subtitle="Itineraries, timing advice and honest comparisons."
          onPrev={() => scrollRow(row, -1)}
          onNext={() => scrollRow(row, 1)}
          right={
            <Link to="/blog" className="hidden text-sm font-semibold text-brand hover:underline sm:inline">
              All guides
            </Link>
          }
        />
        <div ref={row} className="no-scrollbar -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} data-card="" className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]" />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedDestinations />
      <ToursSection />
      <PlannerBanner />
      <DealsSection />
      <BlogSection />
    </>
  );
}
