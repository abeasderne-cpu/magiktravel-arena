/**
 * Optional Travelpayouts widgets. The Aviasales flight form does not handle
 * hotel and activity searches; each category needs its own partner tool.
 *
 * You do NOT need the Travelpayouts API. Widgets are ready-made embed
 * scripts that already contain your partner marker, so bookings made
 * through them earn commission automatically.
 *
 * How to get the code (about 2 minutes per widget):
 *   1. Log in to your Travelpayouts account
 *   2. Go to Tools → Widgets
 *   3. Aviasales → "Flight search form" widget → Customize and copy
 *      → copy the <script src="..."> URL → paste into flightWidgetScript
 *   4. Klook → activity / tour search widget → Customize and copy
 *      → copy the <script src="..."> URL → paste into klookWidgetScript
 *   5. (Optional) A hotel-program widget → paste into hotelWidgetScript
 *   6. Rebuild & redeploy — widgets appear above the curated results
 *
 * Curated Klook stays and experiences remain visible with or without widgets.
 */
export const TRAVELPAYOUTS = {
  /** Aviasales flight search widget script URL */
  flightWidgetScript: "",
  /** Klook tours & activities widget script URL */
  klookWidgetScript: "",
  /** Optional hotel widget script URL (only if you add a hotel program) */
  hotelWidgetScript: "",
};

export function approvedWidgetScript(src: string): string {
  if (!src) return "";
  try {
    const url = new URL(src);
    if (url.protocol !== "https:" || !["tp.media", "tpwgts.com"].includes(url.hostname)) return "";
    if (!url.searchParams.get("shmarker") && !url.searchParams.get("marker")) return "";
    if (!url.searchParams.get("trs")) return "";
    return url.toString();
  } catch {
    return "";
  }
}

/**
 * Base URL of the blog API (Express + Postgres, see server/).
 * In production the API is served from the same origin, so "/api"
 * is correct. For local dev with the Vite dev server, set this to
 * "http://localhost:3000/api" (the API allows CORS).
 */
export const API_BASE = "/api";

/**
 * Admin dashboard (route: #/admin).
 * The password is verified by the server — set the ADMIN_PASSWORD
 * environment variable on the backend (see server/index.js).
 */
