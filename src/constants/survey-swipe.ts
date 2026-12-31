import type { SurveyAnswerKind } from "@/types/survey";
import type { Spring, SwipeDirection, SwipeOffer } from "@/types/survey-swipe";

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

// A question goes to every side; a card with nothing to answer only on, and
// without a colour, for it says nothing.
export const SWIPE_ANSWER_OFFER: SwipeOffer = {
  directions: SWIPE_DIRECTIONS,
  hasColor: true,
};
export const SWIPE_ONWARD_OFFER: SwipeOffer = {
  directions: ["right"],
  hasColor: false,
};

// The card, moved without drawing anything again, and the mark of a card that
// can be swiped as it stands.
export const SWIPE_CARD_ATTRIBUTE = "data-swipe-card";
export const SWIPEABLE_ATTRIBUTE = "data-swipeable";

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

// How far (px) the edges of the card may be out of sight for a vertical drag to
// be a swipe: the padding of the card.
export const SWIPE_EDGE_TOLERANCE_PX = 24;

// How long (ms) the page stands still before a vertical drag is a swipe again.
export const SWIPE_SCROLL_REST_MS = 300;

// The way to go for an answer: a share of the width of the card, within
// limits (px), the same in every direction. The answer is full there.
export const SWIPE_THRESHOLD_SHARE = 0.2;
export const SWIPE_THRESHOLD_LIMITS_PX = { min: 60, max: 88 } as const;

// A card is also thrown: by a finger this fast (px/s) towards the side, after
// this share of the way. Vertically it takes more, for that is also how a page
// is scrolled.
export const SWIPE_THROW_SPEED = 500;
export const SWIPE_THROW_FILL = { x: 0.5, y: 0.75 } as const;

// The speed of the finger is that of its last moments (ms).
export const SWIPE_VELOCITY_WINDOW_MS = 80;

// The card leans when it goes sideways: degrees per its own width.
export const SWIPE_LEAN_DEG = 9;

// How much of the way of the finger the card takes across its axis.
export const SWIPE_CROSS_SHARE = 0.3;

// How much of it the card takes towards a side it cannot go to.
export const SWIPE_CLOSED_SHARE = 0.3;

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

// A card that cannot be swiped shakes: when a finger has gone this far (px)
// sideways, and this many times as far as up or down.
export const SWIPE_REFUSAL_PX = 40;
export const SWIPE_REFUSAL_SLANT = 2;

// The places the shaking card goes through (px, first to where the finger
// goes), and how long it takes. Without motion its outline shows instead.
export const SWIPE_SHAKE_PX = [0, 8, -6, 4, -2, 0] as const;
export const SWIPE_SHAKE_MS = 360;
export const SWIPE_REFUSAL_OUTLINE = "var(--color-gi-dark-gray)";
export const SWIPE_REFUSAL_OUTLINE_MS = 500;

// Controls that are dragged themselves.
export const SWIPE_FOREIGN_CONTROLS =
  'input, select, textarea, [role="slider"], [draggable="true"], [contenteditable="true"]';
