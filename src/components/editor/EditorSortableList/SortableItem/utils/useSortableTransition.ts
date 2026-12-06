import { useEffect, useState } from "react";

import { prefersReducedMotion } from "@/utils/motion/prefersReducedMotion";

import { SORTABLE_TRANSITION } from "../SortableItem.constants";

// The slide of a sortable item, or none under reduced motion. The preference
// is read once, in the browser after the first render: the server has no
// window to ask, and until the answer the item does not slide.
export const useSortableTransition = () => {
  const [isStill, setIsStill] = useState(true);

  useEffect(() => {
    setIsStill(prefersReducedMotion());
  }, []);

  return isStill ? null : SORTABLE_TRANSITION;
};
