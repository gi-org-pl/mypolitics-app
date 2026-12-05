import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { Agreement } from "@/types/comparison";

// How two sides stand on a question, in a word. Wherever a comparison shows
// agreement by a tint or a mark, this word says the same to someone who
// cannot tell the two apart.
export const AGREEMENT_LABELS: Record<Agreement, MessageDescriptor> = {
  [Agreement.Agree]: msg`Zgodność`,
  [Agreement.Disagree]: msg`Niezgodność`,
  [Agreement.Neither]: msg`Brak porównania`,
};

// The most times the markers of a map are pushed apart. Each pass moves every
// pair that is too close; a few are enough for six markers, and the limit
// keeps a map too small for all of them from being worked on for ever.
export const MAP_MARKER_PASSES = 50;

// How close two pixel positions may be and still count as touching: the
// arithmetic of moving markers leaves rounding errors far below a pixel.
export const PIXEL_EPSILON = 1e-6;
