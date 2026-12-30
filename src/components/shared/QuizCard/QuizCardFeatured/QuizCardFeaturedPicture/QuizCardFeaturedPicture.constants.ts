import { QUIZ_FEATURED_PITCH_CLASS_NAME } from "@/constants/quiz-card";

// The row is drawn in places of one pitch each (an orientation and the gap
// after it), a share of the picture's width (`cqw`): a third from the tablet
// up, where two whole orientations stand between the two halves at the
// edges, and a quarter on a phone, where three do. The orientation is the
// pitch less the gap (11 px, 13.5 px on a phone): 72 px in a 249 px picture,
// 68 px in a 326 px one, as the design measures them. The first place that
// shows starts half a pitch before the left edge, after `--row-lead` places
// that wait outside it to come in (as many as one movement brings: the
// leads of FEATURED_ROW_TIMINGS).
export const ROW_CLASS_NAME = `absolute top-1/2 left-[calc(var(--row-pitch)*(-0.5_-_var(--row-lead)))] flex -translate-y-1/2 [--row-lead:1] md:[--row-lead:3] ${QUIZ_FEATURED_PITCH_CLASS_NAME}`;

// The movement to the right by the lead, eased in and out: 500 ms on a
// phone, 900 ms from the tablet up. Only while moving: back in place the row
// jumps, drawing the same picture.
export const SHIFTING_CLASS_NAME =
  "translate-x-[calc(var(--row-pitch)*var(--row-lead))] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] md:duration-900";

// Enough places to fill the picture past both edges with the lead waiting
// on the left: 1 + 5 on a phone, 3 + 4 from the tablet up.
export const FEATURED_ROW_LENGTH = 8;
