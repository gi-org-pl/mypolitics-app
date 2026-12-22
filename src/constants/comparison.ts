import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { Agreement, AgreementLevel } from "@/types/comparison";
import type { OrientationType } from "@/types/orientation";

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

// The most people one comparison has, the taker included.
export const MAX_COMPARED_PEOPLE = 6;

// The tints of the people of a comparison, by their slot: the order they were
// added in. Literal values of the Tailwind palette tokens named beside them,
// as FRIEND_COLOR is (the first is that colour): the colour check of a bar
// accepts no CSS variables.
export const COMPARISON_TINTS: readonly string[] = [
  "oklch(76.5% 0.177 163.223)", // --color-emerald-400
  "oklch(74.6% 0.16 232.661)", // --color-sky-400
  "oklch(82.8% 0.189 84.429)", // --color-amber-400
  "oklch(70.2% 0.183 293.541)", // --color-violet-400
  "oklch(71.2% 0.194 13.428)", // --color-rose-400
  "oklch(84.1% 0.238 128.85)", // --color-lime-400
];

// The longest name a friend can be given, also by a comparison link. Longer
// names would only wrap over more lines of the summary.
export const FRIEND_NAME_MAX_LENGTH = 40;

// The letters friends are told apart by, by their slot: "Znajomy A", ...
export const COMPARISON_LETTERS: readonly string[] = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
];

// What separates the result identifiers in a comparison link. A dot is
// never escaped in an address and is not part of an identifier.
export const COMPARISON_LINK_SEPARATOR = ".";

// How many results handed in from this browser are remembered, the newest
// first.
export const OWN_RESULTS_LIMIT = 20;

// The steps of the agreement of a pair, from a clear difference to a clear agreement, in
// the order of the legend.
export const AGREEMENT_LEVEL_ORDER: readonly AgreementLevel[] = [
  AgreementLevel.StrongDifference,
  AgreementLevel.Difference,
  AgreementLevel.Even,
  AgreementLevel.Agreement,
  AgreementLevel.StrongAgreement,
];

// The tint of a pair by its step: the red and the green of the marks of the
// question list, at two strengths, and the grey of an even pair. The green of
// the design has no token in the palette: the closest one is used. A pair
// with no score has no tint.
export const AGREEMENT_LEVEL_CLASS_NAMES: Record<AgreementLevel, string> = {
  [AgreementLevel.StrongDifference]: "bg-gi-red/50",
  [AgreementLevel.Difference]: "bg-gi-red/25",
  [AgreementLevel.Even]: "bg-gi-dark-ash",
  [AgreementLevel.Agreement]: "bg-emerald-600/25",
  [AgreementLevel.StrongAgreement]: "bg-emerald-600/50",
};

export const NO_AGREEMENT_LEVEL_CLASS_NAME = "bg-white";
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

// How many orientations and how many questions each card of a comparison
// picks.
export const INSIGHT_COUNT = 3;

// The name of a group of the orientation picker, by the type of its
// orientations. The types are the app's; which of them a quiz has, and in
// what order, is the quiz's.
export const ORIENTATION_TYPE_LABELS: Record<
  OrientationType,
  MessageDescriptor
> = {
  ideology: msg`Ideologie`,
  party: msg`Partie`,
  identity: msg`Tożsamości`,
  compass: msg`Kompas`,
  person: msg`Osoby`,
  character: msg`Postacie`,
  value: msg`Wartości`,
  style: msg`Style`,
  place: msg`Miejsca`,
  other: msg`Inne`,
};

// How many orientations a group of the picker shows before "Pokaż wszystkie",
// and how many closest others the quick switch of a comparison offers.
export const ORIENTATION_GROUP_PREVIEW = 4;
export const ORIENTATION_SWITCH_COUNT = 3;

// The stops of the scale of an agree-or-disagree question, as the question
// list draws them: strongly agree, agree, disagree, strongly disagree.
export const SCALE_STOP_COUNT = 4;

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
