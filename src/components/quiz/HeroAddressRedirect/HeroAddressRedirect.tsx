import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

import { PATHS } from "@/constants/paths";
import { decodeComparisonLink } from "@/utils/comparison/link/decodeComparisonLink";
import { useHeroQuizSlug } from "@/utils/quiz-list/useHeroQuizSlug";
import { getHeroAddressQuiz } from "@/utils/redirects/getHeroAddressQuiz";

interface HeroAddressRedirectProps {
  toPath: (slug: string) => string;
  fallback: ReactNode; // the page on its way, while the hero is asked for
}

// Sends a visitor from the standing address (`HERO_ADDRESS`) to a page of the
// quiz in the hero of the home page, with the query and the hash of the
// address. It replaces the visit, so going back does not land here again. A
// comparison link leads to the same quiz whatever the hero is, so it does not
// wait for it. With no quiz in the hero the visit ends on the list of quizzes.
export const HeroAddressRedirect = ({
  toPath,
  fallback,
}: HeroAddressRedirectProps) => {
  const { search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const isNeeded = decodeComparisonLink(params) === undefined;
  const hero = useHeroQuizSlug({ isNeeded });

  if (isNeeded && !hero.isRead) return fallback;

  const slug = getHeroAddressQuiz(params, hero.slug);

  if (slug === undefined) return <Navigate to={PATHS.quizzes} replace />;

  return <Navigate to={{ pathname: toPath(slug), search, hash }} replace />;
};
