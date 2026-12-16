import { useEffect, useState } from "react";
import { Link } from "../router";
import { destinations, formatPrice, tours, type Review } from "../data";
import { Button, Container, Flag, Stars, Tag, type Tone } from "../ui";
import { BookingModal, type Bookable } from "../components/BookingModal";
import { TourCard } from "../components/TourCard";
import { NotFound } from "./MiscPages";
import { cn } from "../utils/cn";
import {
  IconArrowLeft,
  IconBadge,
  IconCalendar,
  IconCar,
  IconCheck,
  IconChevronDown,
  IconCircleCheck,
  IconClock,
  IconHeadphones,
  IconQuote,
  IconShield,
  IconSmartphone,
  IconStar,
  IconTicket,
  IconUsers,
  IconX,
} from "../icons";

const extraReviews: Review[] = [
  { name: "Jonas E.", country: "Sweden", date: "10 Oct 2025", rating: 5, text: "Exactly as described. Booking through Magik Travel took two minutes and the voucher landed in my inbox instantly." },
  { name: "Fatima Z.", country: "UAE", date: "21 Sep 2025", rating: 4, text: "Clear communication from the operator and a memorable day out. Would book again without hesitating." },
];

const badgeStyle = (b: string): { icon: typeof IconCheck; tone: Tone } => {
  if (b.includes("Mobile")) return { icon: IconSmartphone, tone: "lilac" };
  if (b.includes("Skip")) return { icon: IconClock, tone: "success" };
  if (b.includes("Transfer") || b.includes("Pickup")) return { icon: IconCar, tone: "lemon" };
  if (b.includes("Cancellation")) return { icon: IconShield, tone: "success" };
  if (b.includes("Small") || b.includes("Private")) return { icon: IconUsers, tone: "lemon" };
  if (b.includes("Instant")) return { icon: IconTicket, tone: "lilac" };
  return { icon: IconCheck, tone: "success" };
};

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

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">{review.name.charAt(0)}</span>
        <div>
          <p className="text-sm font-semibold">{review.name}</p>
          <p className="text-xs text-muted">
            {review.country} · {review.date}
          </p>
        </div>
        <IconQuote size={18} className="ml-auto text-line" />
      </div>
      <Stars rating={review.rating} size={12} className="mt-3" />
      <p className="mt-2 text-sm leading-relaxed text-ink/80">{review.text}</p>
    </article>
  );
}

export function TourDetailPage({ slug, params }: { slug: string; params: URLSearchParams }) {
  const tour = tours.find((t) => t.slug === slug);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [shown, setShown] = useState(3);

  useEffect(() => {
    if (params.get("book") === "1") setModalOpen(true);
  }, [params]);

  if (!tour) return <NotFound />;
  const d = destinations[tour.country];
  const related = tours.filter((t) => t.country === tour.country && t.id !== tour.id).slice(0, 3);
  const allReviews = [...tour.reviewsList, ...extraReviews];
  const bookable: Bookable = {
    type: "tour",
    title: tour.shortTitle,
    detail: `${tour.city}, ${tour.country} · ${tour.duration} · ${tour.transport}`,
    price: tour.price,
    unit: "person",
    qtyLabel: "Travellers",
    qtyMin: 1,
    qtyMax: 12,
    image: tour.image,
  };
  const onCheck = () => {
    if (!date) {
      setBookingError("Choose a travel date to check availability.");
      return;
    }
    setBookingError("");
    setModalOpen(true);
  };

  const five = Math.round((tour.rating - 4) * 70 + 55);
  const four = Math.round((100 - five) * 0.75);
  const three = Math.round((100 - five - four) * 0.6);
  const two = Math.round((100 - five - four - three) / 2);
  const one = 100 - five - four - three - two;
  const distribution = [
    [5, five],
    [4, four],
    [3, three],
    [2, two],
    [1, one],
  ] as const;

  const today = new Date().toISOString().slice(0, 10);
  const total = tour.price * travelers;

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
          <MetaItem icon={IconUsers} label="Live Guide" value={tour.languages.join(", ")} />
          <div className="flex items-center gap-2 text-sm">
            <IconStar size={16} className="text-sun" />
            <span>
              <span className="font-semibold">Rating:</span> {tour.rating}/5
              <span className="text-muted"> (based on {tour.reviews.toLocaleString()}+ reviews)</span>
            </span>
          </div>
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

            <section className="mt-12">
              <h2 className="text-2xl font-bold">Reviews</h2>
              <div className="mt-4 grid gap-6 rounded-xl border border-line p-5 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="text-center sm:border-r sm:pr-8">
                  <p className="text-5xl font-bold tabular-nums">{tour.rating}</p>
                  <Stars rating={tour.rating} size={16} className="mt-1 justify-center" />
                  <p className="mt-1 text-sm text-muted">{tour.reviews.toLocaleString()}+ reviews</p>
                </div>
                <div className="space-y-1.5">
                  {distribution.map(([stars, pct]) => (
                    <div key={stars} className="flex items-center gap-3 text-xs">
                      <span className="w-2 tabular-nums">{stars}</span>
                      <IconStar size={12} className="text-sun" />
                      <div className="h-2 flex-1 rounded-full bg-surface">
                        <div className="h-2 rounded-full bg-sun" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-9 text-right tabular-nums text-muted">{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {allReviews.slice(0, shown).map((r) => (
                  <ReviewCard key={r.name + r.date} review={r} />
                ))}
              </div>
              {shown < allReviews.length && (
                <Button variant="outline" className="mt-5" onClick={() => setShown((n) => n + 3)}>
                  Show more reviews
                </Button>
              )}
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <h2 className="text-xl font-bold">Secure Your Spot</h2>
              <p className="mt-1 text-sm text-muted">Quick, transparent details. No hidden fees.</p>
              <p className="mt-4 text-3xl font-bold tabular-nums">
                From {formatPrice(tour.price)} <span className="text-lg font-semibold">USD</span>
              </p>
              <p className="text-sm font-semibold text-brand">Best Price Guaranteed</p>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <Stars rating={tour.rating} size={14} />
                <span>
                  {tour.rating}/5 ({tour.reviews.toLocaleString()}+ reviews)
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {tour.badges.map((b) => {
                  const s = badgeStyle(b);
                  return (
                    <li key={b}>
                      <Tag tone={s.tone} className="text-[13px]">
                        <s.icon size={14} /> {b}
                      </Tag>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 space-y-3">
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <IconCalendar size={14} /> Travel date
                  </span>
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setBookingError("");
                    }}
                    className={cn("h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20", !date && "text-muted")}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
                    <IconUsers size={14} /> Travellers
                  </span>
                  <select value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "traveller" : "travellers"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="mt-3 flex items-center justify-between text-sm">
                <span className="text-muted">
                  {travelers} × {formatPrice(tour.price)}
                </span>
                <span className="font-semibold tabular-nums">{formatPrice(total)} total</span>
              </p>
              {bookingError && <p className="mt-2 text-xs text-danger">{bookingError}</p>}
              <Button size="lg" className="mt-3 w-full" onClick={onCheck}>
                Check Availability & Book
              </Button>
              <p className="mt-2 text-center text-xs text-muted">Free cancellation up to 24 hours</p>
              <p className="mt-3 text-xs text-muted">
                Offered by our partner {tour.partner} via Travelpayouts.
              </p>
            </div>

            <div className="rounded-2xl bg-surface p-5">
              <h3 className="text-center text-lg font-bold">Why Book This?</h3>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: IconBadge, label: "No Booking Fees" },
                  { icon: IconCircleCheck, label: "Instant Confirmation" },
                  { icon: IconHeadphones, label: "24/7 Support" },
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

      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} item={bookable} defaultDate={date} defaultQty={travelers} />
    </>
  );
}
