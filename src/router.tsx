import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

export interface Route {
  path: string;
  segments: string[];
  params: URLSearchParams;
}

// Clean URLs work on the deployed server; downloaded .html previews keep hash
// navigation so the site remains usable without a server.
function shouldUseHashRouting() {
  const { protocol, pathname = "", hash = "" } = window.location;
  return protocol === "file:" || /\.html?$/i.test(pathname) || hash.startsWith("#/");
}

function parseRoute(raw: string): Route {
  const separator = raw.indexOf("?");
  const pathname = separator < 0 ? raw : raw.slice(0, separator);
  const query = separator < 0 ? "" : raw.slice(separator + 1);
  let decoded = pathname || "/";
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Malformed URLs should show a not-found page, not crash the app.
  }
  return {
    path: decoded,
    segments: decoded.split("/").filter(Boolean),
    params: new URLSearchParams(query),
  };
}

function currentRoute() {
  const location = window.location;
  if (shouldUseHashRouting()) return parseRoute((location.hash || "").replace(/^#/, "") || "/");
  return parseRoute(`${location.pathname || "/"}${location.search || ""}`);
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(currentRoute);

  useEffect(() => {
    const onChange = () => setRoute(currentRoute());
    window.addEventListener("popstate", onChange);
    window.addEventListener("hashchange", onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      window.removeEventListener("hashchange", onChange);
    };
  }, []);

  return route;
}

export function navigate(to: string) {
  const path = to.replace(/^#/, "");
  if (shouldUseHashRouting()) {
    const hash = `#${path}`;
    if (window.location.hash === hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else window.location.hash = hash;
    return;
  }
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function hrefFor(to: string) {
  return shouldUseHashRouting() ? `#${to}` : to;
}

export function Link({ to, children, className, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return (
    <a
      href={hrefFor(to)}
      className={className}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (event.defaultPrevented || shouldUseHashRouting() || rest.target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
