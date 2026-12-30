import { useSyncExternalStore } from "react";

import { isMotionReduced } from "./isMotionReduced";
import { subscribeToMotion } from "./subscribeToMotion";

// `isMotionReduced` kept up to date, for a component that draws itself
// differently when nothing may move. In the prerender nothing moves, so the
// answer there is yes.
export const useIsMotionReduced = (): boolean =>
  useSyncExternalStore(subscribeToMotion, isMotionReduced, () => true);
