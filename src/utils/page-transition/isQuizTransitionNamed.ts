import { matchPath } from "react-router";

import { QUIZ_LANDING_ROUTE_PATTERN } from "@/constants/page-transition";
import { PATHS } from "@/constants/paths";
import type { PageTransitionPaths } from "@/types/page-transition";

// Where the picture of a quiz stands: on a card of a list, or as the band of
// the quiz's own landing page.
export type QuizTransitionPlace = "card" | "landing";

const isSamePath = (path: string, other: string) =>
  path.toLowerCase() === other.toLowerCase();

// Whether the picture of a quiz takes part in the transition between `paths`,
// growing from its card into the band of its landing page or back:
// - the band, whenever its landing page is one of the two views;
// - a card, when it leads to the view coming, or to the view leaving for a
//   view that is not a landing page (back to a list). A card of a landing
//   page that is left for another one stays out: the band leaving goes with
//   the page, and only the card of the quiz coming grows.
export const isQuizTransitionNamed = (
  slug: string,
  place: QuizTransitionPlace,
  paths: PageTransitionPaths,
): boolean => {
  const landing = PATHS.quiz(slug);

  if (isSamePath(paths.next, landing)) return true;
  if (!isSamePath(paths.current, landing)) return false;

  return (
    place === "landing" ||
    matchPath(QUIZ_LANDING_ROUTE_PATTERN, paths.next) === null
  );
};
