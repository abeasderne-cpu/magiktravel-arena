import { useEffect, useRef, useState } from "react";
import { Link, useRoute } from "../router";
import { Container, Logo } from "../ui";
import { cn } from "../utils/cn";
import { IconBed, IconChevronDown, IconCompass, IconMenu, IconPlane, IconTicket, IconX } from "../icons";

const tools = [
  { label: "Flight Search", desc: "Compare fares to Rome, Delhi & Marrakech", to: "/search?type=flights", icon: IconPlane },
  { label: "Popular Stays", desc: "Nine stays across Italy, India and Morocco", to: "/search?type=hotels", icon: IconBed },
  { label: "Tours & Activities", desc: "Thirteen experiences with provider listings", to: "/search?type=activities", icon: IconTicket },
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

  const isActive = (to: string) => route.path === to.replace(/^\//, "").replace(/^/, "/") || route.path === "/" + to.replace(/^\//, "");
  const linkCls = (to: string) =>
    cn("rounded-md px-3 py-2 text-sm font-medium transition-colors", isActive(to) ? "text-brand" : "text-ink/80 hover:text-brand");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center" aria-label="Magik Travel home">
            <Logo height={56} />
          </Link>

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
    </>
  );
}
