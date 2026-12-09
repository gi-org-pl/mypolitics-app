import { matchPath } from "react-router";

import {
  RESULT_ROUTE_PATTERN,
  SURVEY_ROUTE_PATTERN,
} from "@/constants/page-transition";
import type {
  PageTransitionEntry,
  PageTransitionKind,
} from "@/types/page-transition";

// How the view of `to` comes after the view of `from`: back when it stands
// earlier in the history of the tab - the browser's back - revealed when it
// is a result reached from a questionnaire, and forward otherwise, also when
// the history does not say where either of them stands.
export const getPageTransitionKind = (
  from: PageTransitionEntry | undefined,
  to: PageTransitionEntry,
): Exclude<PageTransitionKind, "off"> => {
  if (
    from?.index !== undefined &&
    to.index !== undefined &&
    to.index < from.index
  ) {
    return "back";
  }

  if (
    from !== undefined &&
    matchPath(SURVEY_ROUTE_PATTERN, from.pathname) !== null &&
    matchPath(RESULT_ROUTE_PATTERN, to.pathname) !== null
  ) {
    return "reveal";
  }

  return "forward";
};
