import { useIsMotionReduced } from "@/utils/motion/useIsMotionReduced";

import { SORTABLE_TRANSITION } from "../SortableItem.constants";

// The slide of a sortable item, or none under reduced motion.
export const useSortableTransition = () =>
  useIsMotionReduced() ? null : SORTABLE_TRANSITION;
