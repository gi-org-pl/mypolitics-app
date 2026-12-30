import { useLingui } from "@lingui/react/macro";

import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QuizListing } from "@/components/shared/QuizListing/QuizListing";
import { QUIZ_LIST_HEADING_CLASS_NAME } from "@/constants/quiz-list";
import { QUIZ_PLACEHOLDER_COUNTS } from "@/constants/quiz-placeholders";
import { useQuizListing } from "@/utils/quiz-list/useQuizListing";

import type { QuizListProps } from "./QuizList.types";
import { QuizListEmpty } from "./QuizListEmpty/QuizListEmpty";

// The list of all quizzes (/quizzes): the listing shared with the home page
// with every quiz that matches. The page's heading is the only one above the
// cards, so theirs are of level 2. A catalogue with no quiz at all has one
// card in place of everything under the heading.
export const QuizList = ({ quizzes, status, onRetry }: QuizListProps) => {
  const { t } = useLingui();
  const listing = useQuizListing(quizzes);
  const heading = <h1 className={QUIZ_LIST_HEADING_CLASS_NAME}>{t`Quizy`}</h1>;

  if (status === "ready" && quizzes.length === 0) {
    return (
      <div className="flex w-full flex-col gap-6 md:gap-8">
        {heading}
        <QuizListEmpty />
      </div>
    );
  }

  return (
    <QuizListing
      heading={heading}
      status={status}
      listing={listing}
      onRetry={onRetry}
      skeleton={<QuizGridSkeleton count={QUIZ_PLACEHOLDER_COUNTS.list} />}
    >
      <QuizGrid quizzes={listing.matching} headingLevel={2} />
    </QuizListing>
  );
};
