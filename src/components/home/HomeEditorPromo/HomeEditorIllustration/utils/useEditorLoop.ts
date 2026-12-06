import { useEffect, useState } from "react";

import { EDITOR_LOOP_STEPS } from "../HomeEditorIllustration.constants";
import type { EditorLoopFrame } from "../HomeEditorIllustration.types";

// The frame of the loop, moving on to the next step when the step's time is
// up and from the last one to the first. While it does not play it stays on
// the step it is at, and goes on from there when it plays again.
export const useEditorLoop = (isPlaying: boolean): EditorLoopFrame => {
  const [index, setIndex] = useState(0);
  const step = EDITOR_LOOP_STEPS[index] ?? EDITOR_LOOP_STEPS[0];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(
      () => setIndex((current) => (current + 1) % EDITOR_LOOP_STEPS.length),
      step.durationMs,
    );

    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  return step.frame;
};
