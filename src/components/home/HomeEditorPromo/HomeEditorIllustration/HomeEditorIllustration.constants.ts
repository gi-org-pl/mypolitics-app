import { msg } from "@lingui/core/macro";

import { PLACEHOLDER_COLORS } from "@/constants/illustration";

import type {
  EditorLoopFrame,
  EditorLoopStep,
  IllustrationOrientation,
} from "./HomeEditorIllustration.types";

// One run of the loop takes 4.5 s: a rest, the pick-up, the way to the first
// answer while it is lit, the drop and a long look at it, and a short rest
// before it starts again.
export const EDITOR_LOOP_STEPS: readonly EditorLoopStep[] = [
  { frame: "rest", durationMs: 800 },
  { frame: "lift", durationMs: 150 },
  { frame: "over", durationMs: 650 },
  { frame: "dropped", durationMs: 2600 },
  { frame: "rest", durationMs: 300 },
];

// The frame that stands for the whole loop when nothing may move: the result
// of the drag.
export const STILL_FRAME: EditorLoopFrame = "dropped";

// The two orientations of the pool, drawn in colours of the brand.
export const FIRST_ORIENTATION: IllustrationOrientation = {
  id: "cyclist",
  name: msg`Rowerzysta`,
  color: PLACEHOLDER_COLORS.turquoise,
};

export const SECOND_ORIENTATION: IllustrationOrientation = {
  id: "driver",
  name: msg`Kierowca`,
  color: PLACEHOLDER_COLORS.purple,
};

// The two answers of the question the orientations are matched to.
export const FIRST_ANSWER = msg`Zgadzam się`;
export const SECOND_ANSWER = msg`Nie zgadzam się`;

// Where the pill in the air comes to rest over the first answer: a little in
// from its corner, as under a hand that holds it there.
export const DROP_OFFSET = { x: 12, y: 6 };

// The way of the pill in the air: half a second, eased in and out, inside
// the frame in which the answer is lit.
export const TRAVEL_CLASS_NAME =
  "transition-transform duration-500 ease-in-out motion-reduce:transition-none";
