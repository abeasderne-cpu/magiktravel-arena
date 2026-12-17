import { useState } from "react";
import { Link } from "../router";
import { destinations, tours } from "../data";
import { experienceForTour } from "../catalog";
import { Container, Flag } from "../ui";
import { TourCard } from "../components/TourCard";
import { NotFound } from "./MiscPages";
import { cn } from "../utils/cn";
import {
  IconArrowLeft,
  IconCalendar,
  IconCar,
  IconCheck,
  IconChevronDown,
  IconCircleCheck,
  IconClock,
  IconShield,
  IconUsers,
  IconX,
} from "../icons";

function AccordionItem({ time, title, description, open, onToggle }: { time: string; title: string; description: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-line">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left" aria-expanded={open}>
        <span className="text-base font-semibold">
          <span className="text-ink">{time}</span> – {title}
        </span>
        <IconChevronDown className={cn("shrink-0 text-muted transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <p className="pb-4 text-sm leading-relaxed text-muted">{description}</p>
        </div>
      </div>
    </div>
  );
}

function MetaItem({ icon: Icon, label, value, extra }: { icon: typeof IconClock; label: string; value: string; extra?: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon size={16} className="text-muted" />
      <span>
        <span className="font-semibold">{label}:</span> {value}
        {extra && <span className="text-muted"> {extra}</span>}
      </span>
    </div>
  );
}

export function TourDetailPage({ slug }: { slug: string }) {
  const tour = tours.find((t) => t.slug === slug);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!tour) return <NotFound />;
  const d = destinations[tour.country];
  const related = tours.filter((t) => t.country === tour.country && t.id !== tour.id).slice(0, 3);
  const comparable = experienceForTour(tour.id);

  return (
    <>
      <Container className="py-6 sm:py-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="transition-colors hover:text-brand">
            Home
          </Link>
          <span>›</span>
          <Link to={`/destinations/${tour.country}`} className="transition-colors hover:text-brand">
            {tour.country}
          </Link>
          <span>›</span>
          <Link to={`/destinations/${tour.country}`} className="transition-colors hover:text-brand">
            {tour.city}
          </Link>
          <span>›</span>
          <span className="text-ink">{tour.shortTitle}</span>
        </nav>

        <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">{tour.title}</h1>

        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 rounded-xl bg-surface px-5 py-4">
          <MetaItem icon={IconClock} label="Duration" value={tour.duration} />
          <MetaItem icon={IconCar} label="Transport" value={tour.transport} />
          <MetaItem icon={IconUsers} label="Guide languages (example)" value={tour.languages.join(", ")} />
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <div className={cn("grid gap-4", tour.gallery.length >= 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2")}>
              {tour.gallery.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${tour.shortTitle} photo ${i + 1}`}
                  className={cn(
                    "w-full rounded-xl object-cover",
                    tour.gallery.length >= 3 && i === 0 ? "col-span-2 row-span-2 h-full min-h-[260px]" : "aspect-[4/3]",
                  )}
                />
              ))}
            </div>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">Tour Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/80">{tour.overview}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                This is an editorial trip idea, not a live Klook listing. The operator's itinerary, inclusions and price may differ; check the provider's page before booking.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">Highlights & Itinerary</h2>
              <div className="mt-2">
                {tour.itinerary.map((stop, i) => (
                  <AccordionItem key={i} time={stop.time} title={stop.title} description={stop.description} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
                ))}
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">What's Included & Excluded</h2>
              <div className="mt-4 grid gap-8 sm:grid-cols-2">
                <ul className="space-y-2.5">
                  {tour.included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-soft text-success">
                        <IconCheck size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2.5">
                  {tour.excluded.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-muted">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-danger/10 text-danger">
                        <IconX size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold">What to Know Before You Go</h2>
              <ul className="mt-4 space-y-2.5">
                {tour.knowBefore.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <h2 className="text-xl font-bold">Compare on Klook</h2>
              <p className="mt-1 text-sm text-muted">Explore a similar {tour.country} experience and check current dates, prices and inclusions with the provider.</p>
              {comparable ? (
                <a href={comparable.klookUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-brand px-5 text-base font-semibold text-white hover:bg-brand-dark">See options on Klook</a>
              ) : (
                <Link to={`/search?type=activities&to=${encodeURIComponent(tour.country)}`} className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-brand px-5 text-base font-semibold text-white hover:bg-brand-dark">Browse experiences</Link>
              )}
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Direct provider link. Choose dates and pay on Klook, never on Magik Travel. This link is not affiliate-tracked until Magik's partner links are configured.
              </p>
            </div>

            <div className="rounded-2xl bg-surface p-5">
              <h3 className="text-center text-lg font-bold">How booking works</h3>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: IconCircleCheck, label: "Compare options" },
                  { icon: IconCalendar, label: "Choose dates" },
                  { icon: IconShield, label: "Pay on Klook" },
                ].map((w) => (
                  <div key={w.label} className="flex flex-col items-center gap-1.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-sea">
                      <w.icon size={20} />
                    </span>
                    <span className="text-xs font-medium leading-tight">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Travelling on a budget?</p>
              <p className="mt-1 text-sm text-ink/80">Compare fares to {tour.city} before you book the tour.</p>
              <Link to={`/search?type=flights&to=${encodeURIComponent(tour.city)}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                Flights to {tour.city} <IconArrowLeft size={14} className="rotate-180" />
              </Link>
            </div>
          </aside>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface py-14">
          <Container>
            <div className="mb-6 flex items-end justify-between">
              <h2 className="text-2xl font-bold sm:text-3xl">More experiences in {tour.country}</h2>
              <Link to={`/destinations/${tour.country}`} className="text-sm font-semibold text-brand hover:underline">
                View all
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <TourCard key={t.id} tour={t} />
              ))}
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Flag country={tour.country} /> Planning a longer stay? Read our guide to {d.tagline.toLowerCase()}.
            </p>
          </Container>
        </section>
      )}

    </>
  );
}
