import { useEffect, useState } from "react";

import { useAutoStep } from "@/utils/motion/useAutoStep";
import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import { STORY_STEP_MS, STORY_STEPS } from "../ExampleStory.constants";

// The step the story is at. It moves on while it is playing and stops where
// it is while it is not. Where nothing may move - the system setting, the
// stop-motion button - the whole story is there at once, and stays so when
// movement is allowed again. `onEnd` is called when its last step shows.
export const useExampleStep = (isPlaying: boolean, onEnd: () => void) => {
  const isStill = useIsMotionReduced();
  const [isTold, setIsTold] = useState(isStill);
  const playedStep = useAutoStep(STORY_STEPS, STORY_STEP_MS, !isPlaying);
  const step = isTold ? STORY_STEPS - 1 : playedStep;
  const isEnded = step === STORY_STEPS - 1;

  if (isStill && !isTold) setIsTold(true);

  useEffect(() => {
    if (isEnded) onEnd();
  }, [isEnded, onEnd]);

  return step;
};
