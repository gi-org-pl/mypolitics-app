import { lazy } from "react";

// The badge is its own chunk: a session without the debug mode never loads
// it.
export const LazyDebugBadge = lazy(() =>
  import("./DebugBadge/DebugBadge").then(({ DebugBadge }) => ({
    default: DebugBadge,
  })),
);
