import type { SurveyAnswerKind } from "@/types/survey";
import type { Spring, SwipeDirection } from "@/types/survey-swipe";

// Answering by swiping: the card of the questionnaire goes to the side of an
// answer. Agreement is right and up, disagreement left and down, and the
// strong steps of the scale are the vertical ones.
export const SWIPE_ANSWER_KINDS: Record<SwipeDirection, SurveyAnswerKind> = {
  right: "agree",
  left: "disagree",
  up: "strongly-agree",
  down: "strongly-disagree",
};

// The order the demonstration goes in.
export const SWIPE_DIRECTIONS: readonly SwipeDirection[] = [
  "right",
  "left",
  "up",
  "down",
];

// A device held in the hands: swiping is offered to a finger, whatever the
// width of the screen.
export const SWIPE_MEDIA_QUERY = "(pointer: coarse)";

// The parts moved without drawing anything again: the card, the colour of a
// side and how strong it is (0-1), and the picture of the screen in the card.
export const SWIPE_CARD_ATTRIBUTE = "data-swipe-card";
export const SWIPE_GLOW_ATTRIBUTE = "data-swipe-glow";
export const SWIPE_GLOW_PROPERTY = "--swipe-glow";
export const SWIPE_SCREEN_ATTRIBUTE = "data-swipe-screen";

// On the page while the demonstration is a still picture (reduced motion).
export const SWIPE_STILL_ATTRIBUTE = "data-swipe-still";

// On the card while a swipe replaces its content: the content does not make
// its own way in then, for the card does (`in-data-swiped:`).
export const SWIPED_ATTRIBUTE = "data-swiped";

// How much of an answer is filled (0-1), read by `SurveyAnswer`, and the mark
// of the answer that letting go would give.
export const ANSWER_FILL_PROPERTY = "--answer-fill";
export const ANSWER_ARMED_ATTRIBUTE = "data-armed";
export const ANSWER_TYPE_ATTRIBUTE = "data-answer-type";

// A finger that has gone this far (px) is a drag and gets its axis: below the
// way after which a browser takes the finger for scrolling.
export const SWIPE_SLOP_PX = 8;

// A finger put down this close (px) to the side of the screen belongs to the
// back gesture of the browser.
export const SWIPE_BACK_GESTURE_PX = 24;

// How far (px) the edge of the card may be out of sight for a vertical drag to
// be a swipe: the padding of the card.
export const SWIPE_EDGE_TOLERANCE_PX = 24;

// The way to go for an answer: a share of the width of the card, within
// limits (px), the same in every direction.
export const SWIPE_THRESHOLD_SHARE = 0.25;
export const SWIPE_THRESHOLD_LIMITS_PX = { min: 80, max: 110 } as const;

// The share of the answer filled at the threshold. The rest fills when the
// card leaves, or is dragged further.
export const SWIPE_THRESHOLD_FILL = 0.7;

// A flick: the speed of the finger counts as this much more way (ms of
// movement), once the card has gone SWIPE_FLICK_MIN_PX. A finger on its way
// back counts against it the same way. Vertically a flick counts for less,
// for that is also how a page is scrolled.
export const SWIPE_FLICK_MS = { x: 160, y: 80 } as const;
export const SWIPE_FLICK_MIN_PX = { x: 24, y: 48 } as const;

// The speed of the finger is that of its last moments (ms).
export const SWIPE_VELOCITY_WINDOW_MS = 80;

// The card leans when it goes sideways: degrees per its own width.
export const SWIPE_LEAN_DEG = 9;

// How much of the way of the finger the card takes across its axis.
export const SWIPE_CROSS_SHARE = 0.15;

export const SWIPE_BACK_SPRING: Spring = { stiffness: 380, damping: 23 };
export const SWIPE_ARRIVAL_SPRING: Spring = { stiffness: 320, damping: 26 };
export const SWIPE_DEMO_SPRING: Spring = { stiffness: 150, damping: 17 };

// The way out: how long it takes, how soon the answer is full, and the least
// speed (px/s) the card starts with.
export const SWIPE_LEAVE_MS = 300;
export const SWIPE_LEAVE_FILL_MS = 160;
export const SWIPE_LEAVE_MIN_SPEED = 500;

// The new card comes from a little lower and a little smaller.
export const SWIPE_ARRIVAL_FROM = { y: 28, scale: 0.94 } as const;
export const SWIPE_ARRIVAL_FADE_MS = 160;

// The demonstration: how long the question is read first, how far the card
// goes (a share of the threshold) and how long it is held out there.
export const SWIPE_DEMO_DELAY_MS = 600;
export const SWIPE_DEMO_REACH = 0.72;
export const SWIPE_DEMO_OUT_MS = 380;
export const SWIPE_DEMO_LEAN = 0.6;
