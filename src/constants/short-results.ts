import type { OrientationType } from "@/types/orientation";

// How many axes the card shows. Above it the ones with the widest lead stay:
// a quiz has up to twenty-one, and that many bars are a table, not a card.
export const SHORT_RESULTS_AXES_MAX = 12;

export const SHORT_RESULTS_MATCHES_MAX = 2;

export const SHORT_RESULTS_TRAITS_MAX = 6;

// The orientations a taker looks for among their matches first: parties and
// people, before ideologies or values, when a quiz ranks both.
export const SHORT_RESULTS_MATCH_TYPES: readonly OrientationType[] = [
  "party",
  "person",
  "character",
];
