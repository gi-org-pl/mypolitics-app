import { use } from "react";
import { UNSAFE_ViewTransitionContext } from "react-router";

import type { PageTransitionPaths } from "@/types/page-transition";

// The addresses between which a view gives way to another right now, from
// the moment React Router asks for the transition until it has ended; nothing
// the rest of the time. It reads the router's own record of the transition:
// `useViewTransitionState` reads the same record, but only under the router
// of the app (it fails under the memory router of a test or a story) and for
// one address at a time.
export const usePageTransitionPaths = (): PageTransitionPaths | undefined => {
  const transition = use(UNSAFE_ViewTransitionContext);

  return transition.isTransitioning
    ? {
        current: transition.currentLocation.pathname,
        next: transition.nextLocation.pathname,
      }
    : undefined;
};
