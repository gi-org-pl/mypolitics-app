import { i18n } from "@lingui/core";
import { useMemo } from "react";
import type { MetaArgs } from "react-router";

import { QuizList } from "@/components/quiz/QuizList/QuizList";
import { QuizFinder } from "@/components/shared/QuizFinder/QuizFinder";
import { SITE_NAME } from "@/constants/document";
import { QUIZ_LIST_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { quizCatalogueClientLoader } from "@/services/api/quizCatalogueClientLoader";
import { quizCatalogueLoader } from "@/services/api/quizCatalogueLoader";
import type { QuizListPageProps } from "@/types/quiz-catalogue";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";
import { toBreadcrumbJsonLd } from "@/utils/structured-data/toBreadcrumbJsonLd";
import { toItemListJsonLd } from "@/utils/structured-data/toItemListJsonLd";
import { toOrganizationJsonLd } from "@/utils/structured-data/toOrganizationJsonLd";
import { toWebPageJsonLd } from "@/utils/structured-data/toWebPageJsonLd";

// The list is read when the site is built and again in the browser
// (`useQuizCatalogue`), never because the address changed: the search and the
// filters live in it.
export const loader = quizCatalogueLoader;
export const clientLoader = quizCatalogueClientLoader;
export const shouldRevalidate = () => false;

// Its own title and description, the canonical address without the
// filters, and the structured data of the page, of the trail from home and
// of the quizzes it lists, in the order a person first sees them, when the
// page came with them.
export const meta = ({ matches, loaderData }: MetaArgs<typeof loader>) => {
  const listed = sortQuizzes(
    getQuizzesWithSpecialTag(loaderData ?? [], "listing"),
    "popular",
  );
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
        ...(listed.length > 0
          ? [
              toItemListJsonLd(
                name,
                listed.map((quiz) => ({
                  name: readQuizText(quiz.name, i18n),
                  path: PATHS.quiz(quiz.slug),
                })),
              ),
            ]
          : []),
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
export default function QuizListPage({ loaderData }: QuizListPageProps) {
  const { status, quizzes, retry } = useQuizCatalogue(loaderData);
  const listed = useMemo(
    () => getQuizzesWithSpecialTag(quizzes, "listing"),
    [quizzes],
  );

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-6 pb-16 md:pt-8 md:pb-24">
      <QuizList
        quizzes={listed}
        status={status}
        onRetry={retry}
        intro={
          <QuizFinder catalogue={listed} isLoading={status === "loading"} />
        }
      />
    </div>
  );
}
