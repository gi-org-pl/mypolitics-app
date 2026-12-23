import type { MetaArgs } from "react-router";

import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { HomeEditorPromo } from "@/components/home/HomeEditorPromo/HomeEditorPromo";
import { HomeFeatured } from "@/components/home/HomeFeatured/HomeFeatured";
import { HomeHero } from "@/components/home/HomeHero/HomeHero";
import { HomePress } from "@/components/home/HomePress/HomePress";
import { HomeQuizzes } from "@/components/home/HomeQuizzes/HomeQuizzes";
import { PartnersList } from "@/components/home/PartnersList/PartnersList";
import { QuizClosingBand } from "@/components/quiz/QuizClosingBand/QuizClosingBand";
import { QuizFinder } from "@/components/shared/QuizFinder/QuizFinder";
import {
  HOME_CLOSING_SLUG,
  HOME_HERO_COLORS,
  HOME_PARTNER_SECTIONS,
  HOME_PRESS,
} from "@/constants/home";
import { HOME_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { getHeroQuiz } from "@/utils/quiz-catalogue/getHeroQuiz";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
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

// The quiz tagged hero is the hero and the quizzes tagged featured are under
// it, in the order of the catalogue; the list holds the other quizzes of the
// catalogue, the most popular first, so that each quiz is on the page once.
const { featured, others: notInHero } = splitFeaturedQuiz(
  sortQuizzes(QUIZ_CATALOGUE, "popular"),
  getHeroQuiz(QUIZ_CATALOGUE)?.slug,
);
const { highlighted, others } = splitHighlightedQuizzes(
  notInHero,
  getQuizzesWithSpecialTag(QUIZ_CATALOGUE, "featured"),
);

// The spacing around and between the sections belongs to the page: the shell
// adds none. Every quiz card is a link to the address of its quiz, which
// opens inside the app without a full page load.
// The quiz finder comes before the list of quizzes: it is the shorter way to
// a quiz (the owner's decision, #920). Creating a quiz has a section of its
// own after the list, which leads to the editor's landing page.
// The closing band is as wide as the window and touches the footer, as on the
// page of a quiz.
export default function HomePage() {
  return (
    <>
      <div className="mx-auto box-content flex max-w-300 flex-col gap-4 px-4 pt-4 pb-12 md:gap-8 md:pt-8 md:pb-24">
        {featured && <HomeHero quiz={featured} />}

        <HomeFeatured quizzes={highlighted} />

        <QuizFinder catalogue={QUIZ_CATALOGUE} />

        <HomeQuizzes quizzes={others} catalogue={QUIZ_CATALOGUE} />

        <HomeEditorPromo to={PATHS.editorLanding} />

        <HomePress entries={HOME_PRESS} />

        <PartnersList sections={HOME_PARTNER_SECTIONS} />

        <HomeContact />
      </div>

      <QuizClosingBand slug={HOME_CLOSING_SLUG} colors={HOME_HERO_COLORS} />
    </>
  );
}
