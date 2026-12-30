import { useEffect } from "react";

import { loopingMotionStore } from "./loopingMotionStore";

// Says that this place moves by itself in a loop, for as long as it is on the
// page, so the footer offers the stop-motion button (WCAG 2.2.2). It says so
// while the movement is stopped too - the person needs the button to start it
// again. Everything that starts by itself and goes on for more than five
// seconds calls it.
export const useLoopingMotion = (isLooping: boolean): void => {
  useEffect(() => {
    if (!isLooping) return;

    const change = (by: number) => {
      loopingMotionStore.count += by;
      for (const listener of loopingMotionStore.listeners) listener();
    };

    change(1);

    return () => change(-1);
  }, [isLooping]);
};
