import { useSyncExternalStore } from "react";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";

import { isMotionPaused } from "./isMotionPaused";
import { motionPauseListeners } from "./motionPauseListeners";

const subscribe = (onChange: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key === MOTION_PAUSE_STORAGE_KEY) onChange();
  };

  motionPauseListeners.add(onChange);
  window.addEventListener("storage", onStorage);

  return () => {
    motionPauseListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
};

// Whether the visitor stopped what moves by itself with the stop-motion
// button, kept up to date in every tab. The prerender does not know, and nothing
// moves there anyway, so the answer there is no.
export const useIsMotionPaused = (): boolean =>
  useSyncExternalStore(subscribe, isMotionPaused, () => false);
