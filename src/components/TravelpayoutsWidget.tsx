import { useEffect, useRef } from "react";

/**
 * Loads a Travelpayouts widget script (from Tools → Widgets) into the page.
 * Renders nothing when no script URL is configured in src/config.ts.
 */
export function TravelpayoutsWidget({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!src || !ref.current) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.charset = "utf-8";
    const host = ref.current;
    host.replaceChildren(script);
    return () => {
      host.replaceChildren();
    };
  }, [src]);

  if (!src) return null;

  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div ref={ref} aria-label={label} />
    </div>
  );
}
