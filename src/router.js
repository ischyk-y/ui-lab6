import { DEFAULT_ROUTE, ROUTES } from "./constants.js";

export function ensureInitialRoute() {
  if (!location.hash) {
    location.hash = `#/${DEFAULT_ROUTE}`;
  }
}

export function parseRoute(hashValue) {
  const rawRoute = String(hashValue || "")
    .replace(/^#\/?/, "")
    .trim();

  return ROUTES.includes(rawRoute) ? rawRoute : DEFAULT_ROUTE;
}
