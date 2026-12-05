import type { OrientationPillVariant } from "./OrientationPill.types";

// The look of each variant around the same avatar and name.
export const PILL_VARIANT_CLASS_NAMES: Record<OrientationPillVariant, string> =
  {
    pool: "border border-gi-light-gray-dark bg-white shadow-[0_2px_0_0_var(--color-gi-light-gray-dark)]",
    panel: "border border-gi-light-gray-dark bg-white",
    target: "border border-gi-light-gray-dark bg-white",
    dragged: "cursor-grabbing border-2 border-gi-primary bg-white shadow-lg",
    trace:
      "border border-dashed border-gi-light-gray-dark bg-gi-ash opacity-50",
    readOnly: "border border-gi-light-gray-dark bg-white",
  };

export const VARIANTS_WITH_GRIP: ReadonlySet<OrientationPillVariant> = new Set([
  "pool",
  "panel",
  "dragged",
  "trace",
]);

// A pill the drag layer has made draggable: the whole pill is what is taken.
// A hand over all of it, closed while it is pressed; a finger's press that
// lasts is a pick-up, not a text selection or the page's own menu, and a
// swipe that starts on it still scrolls the page.
export const DRAG_SOURCE_CLASS_NAME =
  "cursor-grab touch-manipulation select-none [-webkit-touch-callout:none] active:cursor-grabbing";
