import { TINT_CLASS_NAME } from "@/constants/motion";

// The grey track with the segments side by side, 2 px apart and 2 px in from
// its edge. Athena's radio group lays its items out on a grid; here they
// share the track's width.
export const SEGMENTED_TRACK_CLASS_NAME =
  "flex w-full gap-0.5 rounded-full bg-gi-ash p-0.5";

// One segment, 36 px tall. The radio inside it is hidden, so the segment
// shows the keyboard focus for it. Its fill moves when it is chosen or left.
// It is a group, so what a label puts in it (a tooltip) can follow its hover
// and its keyboard focus.
export const SEGMENT_CLASS_NAME = `group relative flex h-9 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-full px-2 text-base leading-5 font-bold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary ${TINT_CLASS_NAME}`;

export const CHOSEN_SEGMENT_CLASS_NAME = "bg-gi-primary text-white";

export const OTHER_SEGMENT_CLASS_NAME = "text-gi-primary hover:bg-white";

// A choice that cannot be changed now: faded, and the segments do not react.
export const DISABLED_TRACK_CLASS_NAME =
  "opacity-50 [&>label]:cursor-not-allowed [&>label:hover]:bg-transparent";
