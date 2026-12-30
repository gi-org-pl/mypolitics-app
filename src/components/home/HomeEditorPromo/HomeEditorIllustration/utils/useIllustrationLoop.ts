import { useIsInView } from "@/utils/dom/useIsInView";
import { useIsPageVisible } from "@/utils/dom/useIsPageVisible";
import { useLoopingMotion } from "@/utils/looping-motion/useLoopingMotion";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import { STILL_FRAME } from "../HomeEditorIllustration.constants";
import type { EditorLoopFrame } from "../HomeEditorIllustration.types";
import { getLoopLook } from "./getLoopLook";
import { useEditorLoop } from "./useEditorLoop";

// The frame the illustration shows and how it is drawn. A frame it is handed
// stands still. Otherwise the loop plays while the illustration is on screen
// and its tab is shown, and stops where it is when that is no longer so. Under
// reduced motion - also when it comes while the loop plays - it shows the
// result of the drag.
export const useIllustrationLoop = (fixedFrame?: EditorLoopFrame) => {
  const [ref, isInView] = useIsInView<HTMLDivElement>();
  const isPageVisible = useIsPageVisible();
  const isStill = useIsMotionReduced();
  const isLooping = fixedFrame === undefined;
  const loopFrame = useEditorLoop(
    isLooping && !isStill && isInView && isPageVisible,
  );
  const frame = fixedFrame ?? (isStill ? STILL_FRAME : loopFrame);

  useLoopingMotion(isLooping);

  return { ref, frame, look: getLoopLook(frame) };
};
