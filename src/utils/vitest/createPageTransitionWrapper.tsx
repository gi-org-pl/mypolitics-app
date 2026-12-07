import type { ReactNode } from "react";
import { type Location, UNSAFE_ViewTransitionContext } from "react-router";

const toLocation = (pathname: string): Location => ({
  pathname,
  search: "",
  hash: "",
  state: null,
  key: pathname,
});

// A wrapper for `render` and `renderHook` under which React Router is in the
// middle of a view transition from `current` to `next`, as it is between the
// capture of the old view and the end of the animation.
export const createPageTransitionWrapper =
  (current: string, next: string) =>
  ({ children }: { children: ReactNode }) => (
    <UNSAFE_ViewTransitionContext.Provider
      value={{
        isTransitioning: true,
        flushSync: false,
        currentLocation: toLocation(current),
        nextLocation: toLocation(next),
      }}
    >
      {children}
    </UNSAFE_ViewTransitionContext.Provider>
  );
