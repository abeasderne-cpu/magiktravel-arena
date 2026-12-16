import { useState, type FormEvent } from "react";
import { navigate } from "../router";
import { cityOptions, dateOptions } from "../data";
import { cn } from "../utils/cn";
import { IconBed, IconCalendar, IconChevronDown, IconCompass, IconMapPin, IconPlane, IconSearch, IconUsers } from "../icons";

type Mode = "Flights" | "Hotels" | "Activities";

const modes: { id: Mode; icon: typeof IconPlane; hint: string }[] = [
  { id: "Flights", icon: IconPlane, hint: "Compare fares from 40+ airlines" },
  { id: "Hotels", icon: IconBed, hint: "Boutique stays, riads & palaces" },
  { id: "Activities", icon: IconCompass, hint: "Handpicked tours & tickets" },
];

const fieldCls =
  "h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-sm text-ink placeholder:text-muted transition outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export function SearchWidget({ className }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("Flights");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [error, setError] = useState("");

  const hint = modes.find((m) => m.id === mode)?.hint ?? "";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!to.trim()) {
      setError(mode === "Activities" ? "Tell us where you're headed." : "Please add a destination.");
      return;
    }
    const p = new URLSearchParams({ type: mode.toLowerCase(), from, to, date, travelers });
    navigate(`/search?${p.toString()}`);
  };

  return (
    <form onSubmit={submit} className={cn("rounded-2xl bg-white p-4 shadow-lift sm:p-5", className)}>
      <div className="flex flex-wrap gap-1 border-b border-line pb-3">
        {modes.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setError("");
              }}
              className={cn(
                "flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                active ? "bg-brand-soft text-brand" : "text-muted hover:text-ink",
              )}
              aria-pressed={active}
            >
              <span className={cn("flex h-4 w-4 items-center justify-center rounded-full border-2", active ? "border-brand" : "border-line")}>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
              </span>
              <m.icon size={16} />
              {m.id}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <label className="relative block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconPlane size={16} />
          </span>
          <input list="cities" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From" className={fieldCls} aria-label="From" />
        </label>
        <label className="relative block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconMapPin size={16} />
          </span>
          <input list="cities" value={to} onChange={(e) => setTo(e.target.value)} placeholder="To" className={fieldCls} aria-label="To" />
        </label>
        <datalist id="cities">
          {cityOptions.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <label className="relative block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconCalendar size={16} />
          </span>
          <select value={date} onChange={(e) => setDate(e.target.value)} className={cn(fieldCls, "appearance-none pr-8", !date && "text-muted")} aria-label="Dates">
            <option value="">Dates</option>
            {dateOptions.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <IconChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
        </label>
        <label className="relative block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <IconUsers size={16} />
          </span>
          <select value={travelers} onChange={(e) => setTravelers(e.target.value)} className={cn(fieldCls, "appearance-none pr-8")} aria-label="Travellers">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "traveller" : "travellers"}
              </option>
            ))}
          </select>
          <IconChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
        </label>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-dark active:scale-[0.98] sm:col-span-2 lg:col-span-1"
        >
          <IconSearch size={16} /> Search
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      <p className="mt-3 text-xs text-muted">
        {hint} · Partnering with <span className="font-semibold text-ink">Travelpayouts</span>
      </p>
    </form>
  );
}
