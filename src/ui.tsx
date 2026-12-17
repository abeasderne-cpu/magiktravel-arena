import { useEffect, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "./utils/cn";
import type { Country } from "./data";
import { IconChevronLeft, IconChevronRight, IconStar, IconX } from "./icons";
import { hrefFor } from "./router";

export type Variant = "primary" | "outline" | "ghost" | "dark" | "soft";
export type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark active:scale-[0.98]",
  outline: "border border-brand bg-white text-brand hover:bg-brand-soft active:scale-[0.98]",
  ghost: "text-ink hover:bg-surface active:scale-[0.98]",
  dark: "bg-ink text-white hover:bg-ink-soft active:scale-[0.98]",
  soft: "bg-brand-soft text-brand hover:bg-[#ffe4d1] active:scale-[0.98]",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};
const base = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-all duration-200";

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      type={type}
      className={cn(base, "disabled:cursor-not-allowed disabled:opacity-50", variants[variant], sizes[size], className)}
      {...p}
    />
  );
}

export function LinkButton({
  to,
  variant = "primary",
  size = "md",
  className,
  children,
  ...p
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; variant?: Variant; size?: Size }) {
  return (
    <a href={hrefFor(to)} className={cn(base, variants[variant], sizes[size], className)} {...p}>
      {children}
    </a>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>;
}

export function SectionHeader({
  title,
  subtitle,
  onPrev,
  onNext,
  right,
  className,
}: {
  title: string;
  subtitle?: string;
  onPrev?: () => void;
  onNext?: () => void;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3", className)}>
      <div className="min-w-0 flex-1 basis-64">
        <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted sm:text-base">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {right}
        {onPrev && (
          <button
            onClick={onPrev}
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <IconChevronLeft size={18} />
          </button>
        )}
        {onNext && (
          <button
            onClick={onNext}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <IconChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

const flagColors = {
  Italy: ["#009246", "#ffffff", "#ce2b37"],
  India: ["#ff9933", "#ffffff", "#138808"],
  Morocco: ["#c1272d", "#006233"],
};

export function Flag({ country, size = 16, className }: { country: Country; size?: number; className?: string }) {
  const id = `flag-${country}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={cn("shrink-0 rounded-full", className)} aria-label={country}>
      <defs>
        <clipPath id={id}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {country === "Italy" && (
          <>
            <rect x="0" y="0" width="8" height="24" fill={flagColors.Italy[0]} />
            <rect x="8" y="0" width="8" height="24" fill={flagColors.Italy[1]} />
            <rect x="16" y="0" width="8" height="24" fill={flagColors.Italy[2]} />
          </>
        )}
        {country === "India" && (
          <>
            <rect x="0" y="0" width="24" height="8" fill={flagColors.India[0]} />
            <rect x="0" y="8" width="24" height="8" fill={flagColors.India[1]} />
            <rect x="0" y="16" width="24" height="8" fill={flagColors.India[2]} />
            <circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" strokeWidth="1" />
          </>
        )}
        {country === "Morocco" && (
          <>
            <rect x="0" y="0" width="24" height="24" fill={flagColors.Morocco[0]} />
            <path d="M12 6 15.5 16.9 6.3 10.1h11.4L8.5 16.9z" fill="none" stroke={flagColors.Morocco[1]} strokeWidth="1.3" strokeLinejoin="round" />
          </>
        )}
      </g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
    </svg>
  );
}

export function Stars({ rating, size = 14, className }: { rating: number; size?: number; className?: string }) {
  const slots = [0, 1, 2, 3, 4];
  return (
    <span className={cn("relative inline-flex", className)} aria-label={`${rating} out of 5 stars`}>
      <span className="flex gap-0.5 text-[#e3ded7]">
        {slots.map((i) => (
          <IconStar key={i} size={size} />
        ))}
      </span>
      <span className="absolute inset-0 flex gap-0.5 overflow-hidden text-[#f5b400]" style={{ width: `${(rating / 5) * 100}%` }}>
        {slots.map((i) => (
          <IconStar key={i} size={size} />
        ))}
      </span>
    </span>
  );
}

export function PartnerNote({ className, light }: { className?: string; light?: boolean }) {
  return (
    <p className={cn("text-xs", light ? "text-white/60" : "text-muted", className)}>
      Partnering with <span className={cn("font-semibold", light ? "text-white/90" : "text-ink")}>Travelpayouts</span>
    </p>
  );
}

export type Tone = "brand" | "success" | "lilac" | "lemon" | "neutral";
const tones: Record<Tone, string> = {
  brand: "bg-brand-soft text-brand",
  success: "bg-success-soft text-success",
  lilac: "bg-lilac text-[#6b3fa0]",
  lemon: "bg-lemon text-[#8a6a00]",
  neutral: "bg-surface text-muted",
};

export function Tag({ children, tone = "neutral", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}

export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand", className)}>{children}</p>;
}

const LOGO_BLUE = "#3a9fd9";
const LOGO_GOLD = "#f7a823";

/**
 * Magik Travel wordmark: blue MAGIK, gold arrow-A, two-tone travel line and TRAVEL.
 * `height` is in px; width follows the 474:166 artwork ratio.
 */
export function Logo({ height = 48, className }: { height?: number; className?: string }) {
  const width = Math.round((height * 474) / 194);
  return (
    <svg width={width} height={height} viewBox="0 -36 474 194" className={className} role="img" aria-label="Magik Travel">
      {/* M */}
      <path fill={LOGO_BLUE} d="M0 100V0h24l26 62L76 0h24v100H78V42L58 90H48L26 42v58z" />
      {/* A with swoosh arrow */}
      <g fill={LOGO_GOLD} transform="translate(112 0)">
        <path d="M0 100 44 0h22L22 100z" />
        <path d="M56 0h20l16 100H70z" />
        <path d="M0 100C35.3 81 62 31.1 92.6-20.6L133.7-34.8 115.4 4.6C78 48.9 40.7 87 0 100Z" />
      </g>
      {/* G */}
      <path
        fill={LOGO_BLUE}
        transform="translate(236 0)"
        d="M76 28h24v22a50 50 0 1 1 -17.9 -38.3l-16 19.1a25 25 0 1 0 5.8 31.2H52v-20h24z"
      />
      {/* I */}
      <rect x="348" width="22" height="100" fill={LOGO_BLUE} />
      {/* K */}
      <path fill={LOGO_BLUE} transform="translate(382 0)" d="M0 0h22v38l40-38h30L46 44l44 56H62L30 58l-8 7v35H0z" />
      {/* travel line: gold shaft + arrowhead, blue tail */}
      <path fill={LOGO_GOLD} d="M0 107.5 238 105 240 99.5 256 107.5 240 115.5 238 110Z" />
      <path fill={LOGO_BLUE} d="M262 102.5 278 105.5 452 107.5 278 109.5 262 112.5 267 107.5Z" />
      {/* TRAVEL — vector letterforms (font independent) */}
      <g fill={LOGO_GOLD} fillRule="evenodd" transform="translate(107.5 126)">
        <path d="M0 0h26v4h-10.8v26h-4.4V4H0z" />
        <path d="M48 0h12.5c6.5 0 11 3.2 11 8.2 0 4-2.7 6.8-6.9 7.9L73 30h-5.4l-7.7-13.2H52.2V30H48zm4.2 3.6v9.7h7.9c4.3 0 7-1.7 7-4.9 0-3-2.4-4.8-6.7-4.8z" />
        <path d="M105.9 0h5.4L122 30h-4.6l-2.5-7.2h-12.6L99.8 30H95zm-2.3 19h10L108.6 4.6z" />
        <path d="M144 0h4.9l8.6 23.4L166.1 0H171l-10.8 30h-5.4z" />
        <path d="M193 0h22v3.8h-17.8v9H215v3.7h-17.8v9.7H215V30h-22z" />
        <path d="M237 0h4.2v26.2H259V30h-22z" />
      </g>
    </svg>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  width = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="animate-fade-in absolute inset-0 bg-ink/55" onClick={onClose} />
      <div className={cn("animate-pop-in relative max-h-[90vh] w-full overflow-y-auto rounded-2xl bg-white shadow-lift", width)}>
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface hover:text-ink" aria-label="Close">
            <IconX size={18} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
