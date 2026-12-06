import type { MetaArgs } from "react-router";

import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { HomeFeatured } from "@/components/home/HomeFeatured/HomeFeatured";
import { HomeFirstQuestion } from "@/components/home/HomeFirstQuestion/HomeFirstQuestion";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { HomePress } from "@/components/home/HomePress/HomePress";
import { HomeQuizzes } from "@/components/home/HomeQuizzes/HomeQuizzes";
import { PartnersList } from "@/components/home/PartnersList/PartnersList";
import {
  HOME_FEATURED_QUIZ_SLUG,
  HOME_FIRST_QUESTION,
  HOME_HIGHLIGHTED_QUIZ_SLUGS,
  HOME_PARTNER_SECTIONS,
  HOME_PRESS,
} from "@/constants/home";
import { HOME_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { useRequireAuth } from "@/utils/auth/useRequireAuth";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { doNothing } from "@/utils/function/doNothing";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { splitFeaturedQuiz } from "@/utils/quiz-catalogue/splitFeaturedQuiz";
import { splitHighlightedQuizzes } from "@/utils/quiz-catalogue/splitHighlightedQuizzes";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebSiteJsonLd } from "@/utils/structured-data/toWebSiteJsonLd";

// Its own title, which names the site, a description and the canonical
// address of the home page, and the structured data of the organisation and
// of the site.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    {
      head: HOME_HEAD,
      path: PATHS.home,
      isTitleStandalone: true,
      structuredData: [toOrganizationJsonLd(), toWebSiteJsonLd()],
    },
    matches,
  );

// The identity quiz is the hero and two more are featured under it; the list
// holds the other quizzes of the catalogue, the most popular first, so that
// each quiz is on the page once.
const { featured, others: notInHero } = splitFeaturedQuiz(
  sortQuizzes(QUIZ_CATALOGUE, "popular"),
  HOME_FEATURED_QUIZ_SLUG,
);
const { highlighted, others } = splitHighlightedQuizzes(
  notInHero,
  HOME_HIGHLIGHTED_QUIZ_SLUGS,
);

// The spacing around and between the sections belongs to the page: the shell
// adds none. Every quiz card is a link to the address of its quiz, which
// opens inside the app without a full page load.
// Creating a quiz needs an account, so it asks for one first; behind it there
// is nothing yet - the editor starts there once it exists. Under the list
// the hero's quiz asks its first question.
export default function HomePage() {
  const requireAuth = useRequireAuth();

  return (
    <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-8 md:gap-8 md:pt-8 md:pb-24">
      {featured && <HomeHero quiz={featured} />}

      <HomeFeatured quizzes={highlighted} />

      <HomeQuizzes
        quizzes={others}
        catalogue={QUIZ_CATALOGUE}
        onCreate={() => requireAuth("create-quiz", doNothing)}
      />

      {featured && (
        <HomeFirstQuestion quiz={featured} question={HOME_FIRST_QUESTION} />
      )}

      <HomePress entries={HOME_PRESS} />

      <PartnersList sections={HOME_PARTNER_SECTIONS} />

      <HomeContact />
    </div>
  );
}
