import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import { motionPauseStore } from "./motionPauseStore";

// What the person chose with the stop-motion button, on this visit or an
// earlier one: true - nothing moves, false - everything moves. Nothing while
// they have not chosen.
export const readMotionPaused = (): boolean | undefined => {
  const stored = getSafeLocalStorage()?.getItem(MOTION_PAUSE_STORAGE_KEY);

  if (stored === "true") return true;
  if (stored === "false") return false;

  return motionPauseStore.unsaved;
};
