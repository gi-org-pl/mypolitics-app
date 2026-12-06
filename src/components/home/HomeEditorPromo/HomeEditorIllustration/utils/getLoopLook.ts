import type {
  EditorLoopFrame,
  EditorLoopLook,
} from "../HomeEditorIllustration.types";

// How the illustration is drawn in a frame of its loop.
export const getLoopLook = (frame: EditorLoopFrame): EditorLoopLook => ({
  isLifted: frame === "lift" || frame === "over",
  isTravelled: frame === "over",
  isDropTarget: frame === "over",
  isPlaced: frame === "dropped",
});
