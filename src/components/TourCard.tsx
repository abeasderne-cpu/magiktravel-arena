import { Link } from "../router";
import type { Tour } from "../data";
import { experienceForTour } from "../catalog";
import { cn } from "../utils/cn";
import { Flag, LinkButton } from "../ui";

export function TourCard({ tour, className }: { tour: Tour; className?: string }) {
  const detail = `/tour/${tour.slug}`;
  const comparable = experienceForTour(tour.id);
  return (
    <div className={cn("group flex h-full flex-col", className)}>
      <Link to={detail} className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface" aria-label={tour.title}>
        <img src={tour.image} alt={tour.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <span className="absolute right-3 top-3 rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-white shadow-sm">Guide from ${tour.price}</span>
      </Link>
      <div className="flex flex-1 flex-col pt-4">
        <Link to={detail} className="text-lg font-semibold leading-snug text-ink transition-colors hover:text-brand">
          {tour.shortTitle}
        </Link>
        <div className="mt-1.5 flex items-center gap-2 text-sm text-muted">
          <Flag country={tour.country} />
          {tour.country}
          <span>·</span>
          {tour.duration}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <LinkButton to={detail} variant="outline" size="sm" className="flex-1">
            View Details
          </LinkButton>
          {comparable && (
            <a href={comparable.klookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-brand px-3 text-sm font-semibold text-white hover:bg-brand-dark">See on Klook</a>
          )}
        </div>
        <p className="mt-3 text-center text-xs text-muted">Editorial guide. Check actual terms on Klook.</p>
      </div>
    </div>
  );
}
