import type { MessageDescriptor } from "@lingui/core";

import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";

// What the illustration shows at a moment of its loop:
// - rest: both pills in the pool, both answers empty
// - lift: the first pill is picked up - a trace stays in the pool
// - over: the pill travels to the first answer, which lights up as the place
//   it lands
// - dropped: the first answer holds the pill, back in the pool as well
export type EditorLoopFrame = "rest" | "lift" | "over" | "dropped";

export interface EditorLoopStep {
  frame: EditorLoopFrame;
  durationMs: number;
}

// How the parts of the illustration are drawn in a frame.
export interface EditorLoopLook {
  isLifted: boolean; // the first pill of the pool is a trace, its copy is in the air
  isTravelled: boolean; // the copy in the air has gone to the first answer
  isDropTarget: boolean; // the first answer is lit as the place the pill lands
  isPlaced: boolean; // the first answer holds the pill
}

// Where the pill in the air starts, against the card, and how far it goes to
// reach the first answer.
export interface PillTravel {
  left: number;
  top: number;
  x: number;
  y: number;
}

// An orientation of the illustration, its name still to be translated.
export interface IllustrationOrientation {
  id: string;
  name: MessageDescriptor;
  color: string;
}

// The two orientations of the pool, their names translated.
export interface IllustrationOrientations {
  first: SlotOrientation; // the one that is dragged
  second: SlotOrientation;
}

export interface HomeEditorIllustrationProps {
  frame?: EditorLoopFrame; // given: that frame stands still; absent: the loop plays
}
