import { type RefObject, useEffect } from "react";

import { useInViewOnce } from "@/utils/dom/useInViewOnce";
import { doNothing } from "@/utils/function/doNothing";

import { loadHomeFirstQuestionMap } from "./loadHomeFirstQuestionMap";

// A ref for the section: once half of it has been on screen, the map of the
// result is downloaded, so it is there by the time a person answers. A
// download that fails is left to the lazy component, which tries again.
export const useMapPreload = <
  Element extends HTMLElement,
>(): RefObject<Element | null> => {
  const [ref, isSeen] = useInViewOnce<Element>();

  useEffect(() => {
    if (isSeen) loadHomeFirstQuestionMap().catch(doNothing);
  }, [isSeen]);

  return ref;
};
