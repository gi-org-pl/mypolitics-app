import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { Agreement, AgreementLevel } from "@/types/comparison";

// How far apart two different answers to a question without a scale are (a
// one-of-many question): as far as the two ends of the four-step scale of an
// agree-or-disagree question, so a different choice sorts with the largest
// differences.
export const UNSCALED_ANSWER_DISTANCE = 3;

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

// The least share of the questions of a quiz an orientation must have answers
// for to be put on the axes and the compass of a comparison. Below it, an
// orientation is compared question by question only: an orientation that
// leaves many questions open (an ideology often does) would land where its
// few answers happen to put it.
export const ORIENTATION_COVERAGE_THRESHOLD = 0.8;

// The lowest score of each step of the matrix of pairs, from the clear
// agreement down. A score is on the first step whose floor it reaches.
export const AGREEMENT_LEVEL_FLOORS: ReadonlyArray<
  readonly [AgreementLevel, number]
> = [
  [AgreementLevel.StrongAgreement, 66],
  [AgreementLevel.Agreement, 56],
  [AgreementLevel.Even, 46],
  [AgreementLevel.Difference, 36],
  [AgreementLevel.StrongDifference, 0],
];
