// Each card moves its orientations one place to the left after a wait drawn
// anew between these two, so the cards of a list never move together
// (the owner's decision, #616).
export const QUIZ_CARD_SHIFT_MIN_MS = 4000;
export const QUIZ_CARD_SHIFT_MAX_MS = 9000;

// One place takes this long; the orientations stay in full colour this long
// after it before they dim again.
export const QUIZ_CARD_SHIFT_MS = 500;
export const QUIZ_CARD_GLOW_MS = 300;

// The movement of one place, eased in and out.
export const QUIZ_CARD_SHIFT_CLASS_NAME =
  "transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";

// The row of a tile draws this many orientations, repeated when the quiz has
// fewer: enough to fill the widest tile past both edges while one place is
// moving. Odd, so one of them stands in the middle.
export const QUIZ_CARD_ROW_LENGTH = 21;

// The thumbnail of a phone row shows one orientation and the next one, which
// slides in.
export const QUIZ_CARD_THUMBNAIL_LENGTH = 2;
