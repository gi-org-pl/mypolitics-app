import type { ResolvedModule } from "@/types/results";

// The poster shows the leading modules of a result: this many, in the order
// they are drawn.
export const POSTER_MODULE_COUNT = 3;

// On a phone the poster first shows only the short modules; the rest opens
// in place.
export const PHONE_MODULE_TYPES: readonly ResolvedModule["type"][] = [
  "archetype",
  "nolan_chart",
  "single_axis",
  "double_axis",
];

// The widths below the tablet breakpoint (md, 768 px).
export const PHONE_MEDIA_QUERY = "(max-width: 767.98px)";
