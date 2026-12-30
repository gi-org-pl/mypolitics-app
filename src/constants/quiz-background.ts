import type {
  QuizBackgroundMode,
  QuizBackgroundStyle,
} from "@/types/quiz-background";

// The procedural background of the landing bands (#456). Every colour here is
// a colour of the palette written as hex, because the generator computes
// contrast with it: the dark base is `mp-dark-teal`, the dark text is
// `gi-primary`, the fallback family is the `mp-*` colour family of the
// quizzes (src/index.css). The light base is the tonal band of the landing
// design (Figma 7263:2), a step lighter than `gi-ash`.

// The seeds of the quizzes whose address has changed, by slug: the background
// and the example results are drawn from it (`getQuizSeed`), so a quiz looks
// the same at its new address.
export const QUIZ_SEEDS: Readonly<Record<string, string>> = {
  "qt-2025": "mypolitics",
  "test-filozoficzny": "filozoficzny",
  "test-polityczny-lat-90": "polskie-lata-90",
  "test-na-orientacje-seksualna": "orientacja-seksualna",
  "polityka-usa-2022": "polityka-usa",
};

export const QUIZ_BACKGROUND_STYLES: readonly QuizBackgroundStyle[] = [
  "converge",
  "branches",
  "condense",
  "ripples",
  "constellation",
  "waves",
  "checkgrid",
  "spiral",
  "cells",
  "orbits",
  "mosaic",
  "trails",
  "overlaps",
  "halftone",
  "stones",
  "ribbons",
  "answers",
  "meeting",
  "dotpile",
  "flowfield",
];

// A quiz without orientation colours gets the brand's family, rotated by its
// hash so that two such quizzes still differ.
export const QUIZ_BACKGROUND_FALLBACK_PALETTE: readonly string[] = [
  "#E54C3C",
  "#4EB96F",
  "#4E8EAC",
  "#F89D37",
  "#945BA4",
  "#27B899",
];

// Colours of orientations that are never used: white, black and the paper
// white of the legacy quizzes.
export const QUIZ_BACKGROUND_EXCLUDED_COLORS: readonly string[] = [
  "#FFFFFF",
  "#000000",
  "#FFFEFC",
];

export const QUIZ_BACKGROUND_DARK_BASE = "#003642";
export const QUIZ_BACKGROUND_LIGHT_BASE = "#F3F6F7";

// The colour of the text that stands on a band, and of its tonal shapes.
export const QUIZ_BACKGROUND_TEXT_COLORS: Record<QuizBackgroundMode, string> = {
  dark: "#FFFFFF",
  light: "#004554",
};

// The dark base is tinted by the quiz's first colour (the owner's decision of
// 2026-12-05): this share at most, lowered in steps until white text keeps
// the minimum contrast on it.
export const QUIZ_BACKGROUND_TINT_SHARE = 0.28;
export const QUIZ_BACKGROUND_TINT_STEP = 0.04;

// The text keeps WCAG AA on the base and on every shape; shapes are checked
// against a reserve above it.
export const QUIZ_BACKGROUND_MIN_TEXT_CONTRAST = 4.5;
export const QUIZ_BACKGROUND_TEXT_CONTRAST_RESERVE = 4.7;

// How far a shape may stand out from the base, as a luminance ratio: in the
// text zone and elsewhere.
export const QUIZ_BACKGROUND_LIMITS: Record<
  QuizBackgroundMode,
  { zone: number; far: number }
> = {
  dark: { zone: 1.12, far: 1.6 },
  light: { zone: 1.05, far: 1.12 },
};

// Every strength is scaled by this first, so the whole picture stays tonal.
export const QUIZ_BACKGROUND_GAIN = 0.6;
// Near the text the share of a colour is also capped outright: a colour as
// bright as the base but saturated passes the luminance rule and still
// competes with the text.
export const QUIZ_BACKGROUND_NEAR_SHARE = 0.14;
// The limit eases from the text zone outwards over this many units.
export const QUIZ_BACKGROUND_FADE_UNITS = 7;
// A tonal shape takes this part of its strength, and never more than the cap.
export const QUIZ_BACKGROUND_TONE_FACTOR = 0.35;
export const QUIZ_BACKGROUND_TONE_CAP = 0.16;
// The strengths of the faint tonal shapes.
export const QUIZ_BACKGROUND_QUIET_STRENGTH = 0.2;
export const QUIZ_BACKGROUND_MUTED_STRENGTH = 0.32;
// At most this many colours of the palette in one picture.
export const QUIZ_BACKGROUND_ACCENT_COUNT = 3;
// The unit: this share of the shorter side, or of the longer side when that
// is more, so shapes stay big on a phone and on a wide desktop.
export const QUIZ_BACKGROUND_UNIT_SHORT_SHARE = 0.11;
export const QUIZ_BACKGROUND_UNIT_LONG_SHARE = 0.03;
// The margin around the text of a band that counts as the text zone.
export const QUIZ_BACKGROUND_SAFE_MARGIN = 16;
// The frame drawn before the band is measured (and in the prerender).
export const QUIZ_BACKGROUND_DEFAULT_FRAME = { width: 1440, height: 400 };
// A drawn picture is kept while the band shows at least this share of its
// height, so a band whose content changes its height shows more or less of
// the same picture instead of a new one (#859).
export const QUIZ_BACKGROUND_MIN_SHOWN_SHARE = 0.75;
// A band that outgrows its picture at the same width gets a picture this much
// taller than itself, so that the next change of its content fits too.
export const QUIZ_BACKGROUND_HEIGHT_HEADROOM = 1.2;
// A new picture is drawn only once the band has kept one size this long, so
// a resize or a height transition draws once at its end, not on every frame.
export const QUIZ_BACKGROUND_REDRAW_DELAY_MS = 200;
// A picture shorter than its place - a band that is still growing - runs out
// into the base over at most this height.
export const QUIZ_BACKGROUND_SOFT_EDGE_PX = 96;
// The marker of the tonal slot of the palette.
export const QUIZ_BACKGROUND_TONE = "tone";
