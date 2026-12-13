import { i18n } from "@lingui/core";
import type { MetaArgs } from "react-router";

import { QuizList } from "@/components/quiz/QuizList/QuizList";
import { QuizFinder } from "@/components/shared/QuizFinder/QuizFinder";
import { SITE_NAME } from "@/constants/document";
import { QUIZ_LIST_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { toBreadcrumbJsonLd } from "@/utils/structured-data/toBreadcrumbJsonLd";
import { toItemListJsonLd } from "@/utils/structured-data/toItemListJsonLd";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";

// Its own title and description, the canonical address without the
// filters, and the structured data of the page, of the trail from home and
// of the quizzes it lists, in the order a person first sees them.
export const meta = ({ matches }: MetaArgs) => {
  const name = i18n._(QUIZ_LIST_HEAD.title);
  const description = i18n._(QUIZ_LIST_HEAD.description);

  return getPageMeta(
    {
      head: QUIZ_LIST_HEAD,
      path: PATHS.quizzes,
      structuredData: [
        toOrganizationJsonLd(),
        toWebPageJsonLd({ name, description, path: PATHS.quizzes }),
        toBreadcrumbJsonLd([
          { name: SITE_NAME, path: PATHS.home },
          { name, path: PATHS.quizzes },
        ]),
        toItemListJsonLd(
          name,
          sortQuizzes(QUIZ_CATALOGUE, "popular").map((quiz) => ({
            name: i18n._(quiz.name),
            path: PATHS.quiz(quiz.slug),
          })),
        ),
      ],
    },
    matches,
  );
};

// Every quiz of the site at /quizzes, which the header's "Quizy" and the
// home page's tile of all quizzes lead to. The search and the filters live
// in the address, so the tile lands on the list it promised. The quiz finder
// comes first, under the heading; its answers are its own and leave the
// filters of the list as they are. The page is prerendered without either.
export default function QuizListPage() {
  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-6 pb-16 md:pt-8 md:pb-24">
      <QuizList
        quizzes={QUIZ_CATALOGUE}
        intro={<QuizFinder catalogue={QUIZ_CATALOGUE} />}
      />
    </div>
  );
}
