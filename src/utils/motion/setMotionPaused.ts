import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import { motionPauseStore } from "./motionPauseStore";

// Stops or resumes all movement on every page and in every open tab, and
// remembers it. From then on the person's choice counts and the setting of
// their browser does not (`isMotionReduced`). Where the browser does not
// store it, it holds until the page is left.
export const setMotionPaused = (isPaused: boolean): void => {
  const storage = getSafeLocalStorage();
  const choice = String(isPaused);

  storage?.setItem(MOTION_PAUSE_STORAGE_KEY, choice);

  const isSaved = storage?.getItem(MOTION_PAUSE_STORAGE_KEY) === choice;

  motionPauseStore.unsaved = isSaved ? undefined : isPaused;

  for (const listener of motionPauseStore.listeners) listener();
};
