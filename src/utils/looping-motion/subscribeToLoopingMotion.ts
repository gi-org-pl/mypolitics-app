import { loopingMotionStore } from "./loopingMotionStore";

// Calls back when a place that moves by itself comes to the page or leaves
// it. Returns the way to stop listening.
export const subscribeToLoopingMotion = (
  onChange: () => void,
): (() => void) => {
  loopingMotionStore.listeners.add(onChange);

  return () => {
    loopingMotionStore.listeners.delete(onChange);
  };
};
