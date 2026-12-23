import { Navigate, useLocation } from "react-router";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { getHeroQuiz } from "@/utils/quiz-catalogue/getHeroQuiz";
import { getHeroAddressQuiz } from "@/utils/redirects/getHeroAddressQuiz";

interface HeroAddressRedirectProps {
  toPath: (slug: string) => string;
}

// Sends a visitor from the standing address (`HERO_ADDRESS`) to a page of the
// quiz in the hero of the home page, with the query and the hash of the
// address. It replaces the visit, so going back does not land here again.
export const HeroAddressRedirect = ({ toPath }: HeroAddressRedirectProps) => {
  const { search, hash } = useLocation();
  const slug = getHeroAddressQuiz(
    new URLSearchParams(search),
    getHeroQuiz(QUIZ_CATALOGUE)?.slug,
  );

  return <Navigate to={{ pathname: toPath(slug), search, hash }} replace />;
};
