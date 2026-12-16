import { useEffect, useRef, useState } from "react";
import { Link, navigate, useRoute } from "../router";
import { Button, Container, Logo, Modal, PartnerNote } from "../ui";
import { removeBooking, useBookings, type Booking, type BookingType } from "../bookings";
import { useToast } from "../toast";
import { cn } from "../utils/cn";
import { IconBed, IconChevronDown, IconCompass, IconLuggage, IconMenu, IconPlane, IconTicket, IconTrash, IconX } from "../icons";

const tools = [
  { label: "Flight Search", desc: "Compare fares to Rome, Delhi & Marrakech", to: "/search?type=flights", icon: IconPlane },
  { label: "Hotel Deals", desc: "Boutique stays, riads and palaces", to: "/search?type=hotels", icon: IconBed },
  { label: "Tours & Activities", desc: "Handpicked experiences in three countries", to: "/search?type=activities", icon: IconTicket },
  { label: "Trip Planner Quiz", desc: "Answer five questions, get a destination", to: "/quiz", icon: IconCompass },
];

const primaryLinks = [
  { label: "Italy", to: "/destinations/Italy" },
  { label: "India", to: "/destinations/India" },
  { label: "Morocco", to: "/destinations/Morocco" },
];

export function Navbar() {
  const route = useRoute();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const bookings = useBookings();
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setToolsOpen(false);
  }, [route.path]);

  useEffect(() => {
    if (!toolsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [toolsOpen]);

  useEffect(() => {
    const open = () => setBookingsOpen(true);
    window.addEventListener("open-bookings", open);
    return () => window.removeEventListener("open-bookings", open);
  }, []);

  const isActive = (to: string) => route.path === to.replace(/^\//, "").replace(/^/, "/") || route.path === "/" + to.replace(/^\//, "");
  const linkCls = (to: string) =>
    cn("rounded-md px-3 py-2 text-sm font-medium transition-colors", isActive(to) ? "text-brand" : "text-ink/80 hover:text-brand");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <a href="#/" className="flex items-center" aria-label="Magik Travel home">
            <Logo height={56} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryLinks.map((l) => (
              <Link key={l.to} to={l.to} className={linkCls(l.to)}>
                {l.label}
              </Link>
            ))}
            <div ref={toolsRef} className="relative">
              <button
                onClick={() => setToolsOpen((v) => !v)}
                className={cn(linkCls("/search"), "flex items-center gap-1")}
                aria-expanded={toolsOpen}
              >
                Booking Tools <IconChevronDown size={14} className={cn("transition-transform", toolsOpen && "rotate-180")} />
              </button>
              {toolsOpen && (
                <div className="animate-pop-in absolute left-0 top-full mt-2 w-80 rounded-xl border border-line bg-white p-2 shadow-lift">
                  {tools.map((t) => (
                    <Link
                      key={t.label}
                      to={t.to}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                        <t.icon size={16} />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">{t.label}</span>
                        <span className="block text-xs text-muted">{t.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/blog" className={linkCls("/blog")}>
              Blog
            </Link>
            <Link to="/about" className={linkCls("/about")}>
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setBookingsOpen(true)}
              className="relative flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-ink transition-colors hover:bg-surface"
              aria-label="My bookings"
            >
              <IconLuggage size={18} />
              <span className="hidden sm:inline">My bookings</span>
              {bookings.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
                  {bookings.length}
                </span>
              )}
            </button>
            <Link to="/quiz" className="hidden h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:inline-flex">
              Plan my trip
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-surface lg:hidden"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <IconX size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </Container>

        {mobileOpen && (
          <div className="animate-fade-in border-t border-line bg-white lg:hidden">
            <Container className="flex flex-col gap-1 py-3">
              {primaryLinks.map((l) => (
                <Link key={l.to} to={l.to} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface">
                  {l.label}
                </Link>
              ))}
              <p className="mt-2 px-3 text-xs font-bold uppercase tracking-wider text-muted">Booking tools</p>
              {tools.map((t) => (
                <Link key={t.label} to={t.to} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface">
                  <t.icon size={16} className="text-brand" /> {t.label}
                </Link>
              ))}
              <Link to="/blog" className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface">
                Blog
              </Link>
              <Link to="/about" className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface">
                About
              </Link>
              <Link to="/quiz" className="mt-2 rounded-lg bg-brand px-3 py-2.5 text-center text-sm font-semibold text-white">
                Plan my trip
              </Link>
            </Container>
          </div>
        )}
      </header>
      <BookingsModal open={bookingsOpen} onClose={() => setBookingsOpen(false)} />
    </>
  );
}

const typeMeta: Record<BookingType, { label: string; icon: typeof IconPlane }> = {
  flight: { label: "Flight", icon: IconPlane },
  hotel: { label: "Stay", icon: IconBed },
  tour: { label: "Tour", icon: IconTicket },
};

function BookingRow({ booking, onRemove }: { booking: Booking; onRemove: () => void }) {
  const meta = typeMeta[booking.type];
  return (
    <li className="flex items-start gap-3 py-3">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
        <meta.icon size={18} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{booking.title}</p>
        <p className="truncate text-xs text-muted">{booking.detail}</p>
        <p className="mt-1 text-xs text-muted">
          {meta.label} · {booking.date} · {booking.qty} {booking.type === "hotel" ? "night(s)" : "traveller(s)"} ·{" "}
          <span className="font-semibold text-ink">{booking.total.toLocaleString("en-US", { style: "currency", currency: "USD" })}</span>
        </p>
      </div>
      <button onClick={onRemove} className="rounded-md p-1.5 text-muted transition-colors hover:bg-brand-soft hover:text-danger" aria-label="Remove booking">
        <IconTrash size={16} />
      </button>
    </li>
  );
}

function BookingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const bookings = useBookings();
  const push = useToast();

  return (
    <Modal open={open} onClose={onClose} title="My bookings" width="max-w-xl">
      {bookings.length === 0 ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
            <IconLuggage size={26} />
          </div>
          <p className="mt-4 font-semibold">No bookings yet</p>
          <p className="mt-1 text-sm text-muted">Tours, flights and hotels you book will show up here, saved on this device.</p>
          <Button
            className="mt-5"
            onClick={() => {
              onClose();
              navigate("/search?type=flights");
            }}
          >
            Start exploring
          </Button>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-line">
            {bookings.map((b) => (
              <BookingRow
                key={b.id}
                booking={b}
                onRemove={() => {
                  removeBooking(b.id);
                  push("Booking removed.", "info");
                }}
              />
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between">
            <PartnerNote />
            <Button variant="outline" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}
