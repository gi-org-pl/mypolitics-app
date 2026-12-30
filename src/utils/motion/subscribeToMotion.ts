import {
  MOTION_PAUSE_STORAGE_KEY,
  REDUCED_MOTION_QUERY,
} from "@/constants/motion";

import { motionPauseStore } from "./motionPauseStore";

// Calls back whenever the answer of `isMotionReduced` may have changed: the
// stop-motion button was pressed here or in another tab, or the setting of
// the browser changed. Returns the way to stop listening.
export const subscribeToMotion = (onChange: () => void): (() => void) => {
  const preference = window.matchMedia?.(REDUCED_MOTION_QUERY);
  // A storage that is cleared reports no key.
  const onStorage = ({ key }: StorageEvent) => {
    if (key === MOTION_PAUSE_STORAGE_KEY || key === null) onChange();
  };

  motionPauseStore.listeners.add(onChange);
  window.addEventListener("storage", onStorage);
  preference?.addEventListener("change", onChange);

  return () => {
    motionPauseStore.listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
    preference?.removeEventListener("change", onChange);
  };
};
