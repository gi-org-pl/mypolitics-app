import type { CompassPlanePoint } from "@/types/results";

import { KEY_STEP } from "../NolanScene.constants";

// The step of each arrow key. A key that is not here is left to the page.
export const KEY_STEPS: Partial<Record<string, Partial<CompassPlanePoint>>> = {
  ArrowLeft: { x: -KEY_STEP },
  ArrowRight: { x: KEY_STEP },
  ArrowUp: { y: KEY_STEP },
  ArrowDown: { y: -KEY_STEP },
};

// The four chevrons of the ring: where each stands and which way it points.
export const CHEVRONS = [
  { side: "top", className: "-top-2 left-1/2 -translate-x-1/2 rotate-180" },
  {
    side: "right",
    className: "top-1/2 -right-2.25 -translate-y-1/2 -rotate-90",
  },
  { side: "bottom", className: "-bottom-2 left-1/2 -translate-x-1/2" },
  { side: "left", className: "top-1/2 -left-2.25 -translate-y-1/2 rotate-90" },
] as const;
