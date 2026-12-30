import { POP_IN_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";

import type { OrientationPillVariant } from "./OrientationPill.types";

// The look of each variant around the same avatar and name.
export const PILL_VARIANT_CLASS_NAMES: Record<OrientationPillVariant, string> =
  {
    pool: "border border-gi-light-gray-dark bg-white shadow-[0_2px_0_0_var(--color-gi-light-gray-dark)]",
    panel: "border border-gi-light-gray-dark bg-white",
    target: "border border-gi-light-gray-dark bg-white",
    // The 2 px dark edge is a 1 px border and a 1 px ring outside it, so the
    // pill keeps the width of the pool pill it was lifted from and its name
    // is not cut.
    dragged:
      "cursor-grabbing border border-gi-primary bg-white shadow-lg ring-1 ring-gi-primary",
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
// A hand and the hover grey over all of it, the hand closed while it is
// pressed; a finger's press that lasts is a pick-up, not a text selection or
// the page's own menu, and a swipe that starts on it still scrolls the page.
export const DRAG_SOURCE_CLASS_NAME =
  "cursor-grab hover:bg-gi-ash touch-manipulation select-none [-webkit-touch-callout:none] active:cursor-grabbing";

// How each variant moves: a pill placed on a target, and the pill lifted
// under the pointer, pop in; a pill of the pool turns into its trace and back
// with its colours and opacity.
export const PILL_MOTION_CLASS_NAMES: Record<OrientationPillVariant, string> = {
  pool: TINT_CLASS_NAME,
  panel: TINT_CLASS_NAME,
  target: POP_IN_CLASS_NAME,
  dragged: POP_IN_CLASS_NAME,
  trace: TINT_CLASS_NAME,
  readOnly: "",
};
