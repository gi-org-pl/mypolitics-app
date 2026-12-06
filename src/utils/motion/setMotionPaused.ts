import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import { motionPauseListeners } from "./motionPauseListeners";

// Stops or resumes everything that moves by itself, on every page, and
// remembers it. Without a storage it holds until the page is left.
export const setMotionPaused = (isPaused: boolean): void => {
  const storage = getSafeLocalStorage();

  if (isPaused) storage?.setItem(MOTION_PAUSE_STORAGE_KEY, "true");
  else storage?.removeItem(MOTION_PAUSE_STORAGE_KEY);

  for (const listener of motionPauseListeners) listener();
};
