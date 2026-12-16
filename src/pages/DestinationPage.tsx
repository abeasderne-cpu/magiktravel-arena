import { Link } from "../router";
import { destinations, hotels, tours, type Country } from "../data";
import { useBlogPosts } from "../blogStore";
import { Container, Kicker, LinkButton, SectionHeader, Stars } from "../ui";
import { TourCard } from "../components/TourCard";
import { BlogCard } from "../components/BlogCard";
import { IconArrowRight, IconCalendar, IconGlobe, IconLandmark, IconPlane, IconSparkles } from "../icons";

export function DestinationPage({ country }: { country: Country }) {
  const d = destinations[country];
  const countryTours = tours.filter((t) => t.country === country);
  const countryHotels = hotels.filter((h) => h.country === country);
  const posts = useBlogPosts();
  const guides = posts.filter((p) => p.country === country);

  const facts = [
    { icon: IconCalendar, label: "Best time to visit", value: d.bestTime },
    { icon: IconGlobe, label: "Language", value: d.language },
    { icon: IconSparkles, label: "Currency", value: d.currency },
    { icon: IconPlane, label: "Getting there", value: d.gettingThere },
  ];

  return (
    <>
      <section className="relative h-72 bg-ink sm:h-96">
        <img src={d.image} alt={country} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <Container className="relative flex h-full flex-col justify-end pb-10">
          <Kicker className="text-sun">Destination</Kicker>
          <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">{country}</h1>
          <p className="mt-2 max-w-xl text-lg text-white/90">{d.tagline}</p>
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <p className="text-lg leading-relaxed text-ink/85">{d.blurb}</p>
          <dl className="grid grid-cols-1 gap-4 rounded-xl border border-line p-5 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <f.icon size={14} className="text-brand" /> {f.label}
                </dt>
                <dd className="mt-1 text-sm leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {d.highlights.map((h) => (
            <li key={h} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
              {h}
            </li>
          ))}
        </ul>

        <section className="mt-14">
          <SectionHeader title={`Tours & experiences in ${country}`} subtitle={`${countryTours.length} handpicked experiences, all with free cancellation.`} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countryTours.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </section>

        {countryHotels.length > 0 && (
          <section className="mt-14">
            <SectionHeader title={`Where to stay in ${country}`} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {countryHotels.map((h) => (
                <div key={h.id} className="group overflow-hidden rounded-xl border border-line bg-white shadow-card">
                  <Link to={`/search?type=hotels&to=${encodeURIComponent(h.city)}`} className="block aspect-[3/2] overflow-hidden">
                    <img src={h.image} alt={h.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </Link>
                  <div className="p-5">
                    <p className="text-lg font-semibold">
                      {h.name} <span className="text-sm font-normal text-muted">· {h.city}</span>
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <Stars rating={h.stars} size={14} />
                      <span className="text-xs text-muted">
                        {h.rating} · {h.reviews.toLocaleString()} reviews
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted">{h.tagline}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm">
                        from <span className="text-lg font-bold tabular-nums">${h.price}</span> <span className="text-muted">/ night</span>
                      </p>
                      <LinkButton to={`/search?type=hotels&to=${encodeURIComponent(h.city)}`} size="sm">
                        View Best Rates
                      </LinkButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {guides.length > 0 && (
          <section className="mt-14">
            <SectionHeader title={`Guides for ${country}`} />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <BlogCard key={g.slug} post={g} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl bg-ink p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Not sure {country} is the one?</h2>
            <p className="mt-2 max-w-lg text-white/75">Take the five-question quiz and we'll suggest the country, tours and stay that match your style.</p>
          </div>
          <LinkButton to="/quiz" size="lg" className="shrink-0">
            Find Your Perfect Journey <IconArrowRight size={16} />
          </LinkButton>
        </section>

        <p className="mt-8 flex items-center gap-2 text-sm text-muted">
          <IconLandmark size={16} className="text-brand" /> Our {country} picks are booked through Viator, GetYourGuide and Travelpayouts partners.
        </p>
      </Container>
    </>
  );
}
