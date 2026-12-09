import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

// Whether the visitor stopped the movement with the stop-motion button, read
// from the storage it keeps the choice in. Without a storage nothing was
// stopped.
export const isMotionPaused = (): boolean =>
  getSafeLocalStorage()?.getItem(MOTION_PAUSE_STORAGE_KEY) === "true";
