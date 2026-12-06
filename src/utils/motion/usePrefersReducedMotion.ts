import { useSyncExternalStore } from "react";

import {
  prefersReducedMotion,
  REDUCED_MOTION_QUERY,
} from "./prefersReducedMotion";

const subscribe = (onChange: () => void) => {
  if (typeof window.matchMedia !== "function") return () => undefined;

  const list = window.matchMedia(REDUCED_MOTION_QUERY);

  list.addEventListener("change", onChange);

  return () => list.removeEventListener("change", onChange);
};

// `prefersReducedMotion` kept up to date while the taker changes the setting.
// On the server and in the prerender nothing moves, so the answer there is
// yes.
export const usePrefersReducedMotion = (): boolean =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => true);
