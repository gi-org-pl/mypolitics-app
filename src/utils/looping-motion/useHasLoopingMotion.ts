import { useSyncExternalStore } from "react";

import { loopingMotionStore } from "./loopingMotionStore";
import { subscribeToLoopingMotion } from "./subscribeToLoopingMotion";

// Whether something on the page moves by itself in a loop, or would if the
// movement were not stopped (`useLoopingMotion`). Nothing does in the
// prerender.
export const useHasLoopingMotion = (): boolean =>
  useSyncExternalStore(
    subscribeToLoopingMotion,
    () => loopingMotionStore.count > 0,
    () => false,
  );
