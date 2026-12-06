import { useIsInView } from "@/utils/dom/useIsInView";
import { useIsPageVisible } from "@/utils/dom/useIsPageVisible";
import { useIsMotionPaused } from "@/utils/motion/useIsMotionPaused";
import { usePrefersReducedMotion } from "@/utils/motion/usePrefersReducedMotion";

import { STILL_FRAME } from "../HomeEditorIllustration.constants";
import type { EditorLoopFrame } from "../HomeEditorIllustration.types";
import { getLoopLook } from "./getLoopLook";
import { useEditorLoop } from "./useEditorLoop";

// The frame the illustration shows and how it is drawn. A frame it is handed
// stands still. Otherwise the loop plays while the illustration is on screen,
// its tab is shown and the visitor has not stopped the movement with the
// stop-motion button, and stops where it is when any of that is no longer so;
// under reduced motion it shows the result of the drag and never moves.
export const useIllustrationLoop = (fixedFrame?: EditorLoopFrame) => {
  const [ref, isInView] = useIsInView<HTMLDivElement>();
  const isPageVisible = useIsPageVisible();
  const isMotionPaused = useIsMotionPaused();
  const isStill = usePrefersReducedMotion();
  const loopFrame = useEditorLoop(
    fixedFrame === undefined &&
      !isStill &&
      !isMotionPaused &&
      isInView &&
      isPageVisible,
  );
  const frame = fixedFrame ?? (isStill ? STILL_FRAME : loopFrame);

  return { ref, frame, look: getLoopLook(frame) };
};
