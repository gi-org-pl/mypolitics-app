import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";

// Opens a story as for a person who has stopped or resumed the movement with
// the stop-motion button. Returns the way to forget that choice, for the
// stories that come after it.
export const chooseMotion = (isPaused: boolean) => {
  setMotionPaused(isPaused);

  return () => window.localStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
};
