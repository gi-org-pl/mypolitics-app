import type { HomeEditorStage } from "@/types/home-editor-example";

// The story: the group stands together, everybody gets the orientation their
// answers point to, walks to their place in the result, and the report is
// there. It takes a little over three seconds.
export const STORY_STEPS = 4;
export const STORY_STEP_MS = 1100;

// The side of the square the people are placed in, on a phone and from the
// tablet up. The names of the axes stand beside the map of the compass and
// under it, so there the square is smaller by their 44 px.
export const STAGE_SIDE_CLASS_NAMES: Record<HomeEditorStage["kind"], string> = {
  compass: "[--stage:calc(100cqw-2.75rem)] md:[--stage:16.25rem]",
  characters: "[--stage:100cqw] md:[--stage:19rem]",
  ranking: "[--stage:100cqw] md:[--stage:19rem]",
  axis: "[--stage:100cqw] md:[--stage:19rem]",
};
