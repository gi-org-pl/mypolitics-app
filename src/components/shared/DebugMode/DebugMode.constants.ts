import { i18n } from "@lingui/core";
import { lazy } from "react";

import { loadDebugMessages } from "@/utils/debug/loadDebugMessages";

// The badge is its own chunk, and its texts a catalogue of their own: a
// session without the debug mode loads neither.
export const LazyDebugBadge = lazy(async () => {
  const [{ DebugBadge }] = await Promise.all([
    import("./DebugBadge/DebugBadge"),
    loadDebugMessages(i18n),
  ]);

  return { default: DebugBadge };
});
