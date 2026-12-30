import { Plural, useLingui } from "@lingui/react/macro";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizEmptyState } from "@/components/shared/QuizEmptyState/QuizEmptyState";
import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QuizListPlaceholder } from "@/components/shared/QuizListPlaceholder/QuizListPlaceholder";
import { QuizToolbar } from "@/components/shared/QuizToolbar/QuizToolbar";
import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";
import { QUIZ_PLACEHOLDER_COUNTS } from "@/constants/quiz-placeholders";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { useQuizCountMessage } from "@/utils/quiz-list/useQuizCountMessage";

import type { QuizListProps } from "./QuizList.types";
import { QuizListActiveFilters } from "./QuizListActiveFilters/QuizListActiveFilters";
import { QuizListEmpty } from "./QuizListEmpty/QuizListEmpty";
import { useQuizList } from "./utils/useQuizList";

// The list of all quizzes (/quizzes): "Wszystkie quizy" and how many there
// are with the button that stops the cards' movement, what the page puts
// before the list (the quiz finder), the toolbar shared with the home page,
// the chosen options as chips, then every quiz that matches as the panel of
// the chosen tab - or the empty state when nothing does, or the skeletons
// of the cards while the quizzes are read. How many quizzes match is
// announced as it changes. The page's heading is the only one above the
// cards, so theirs are of level 2. A catalogue with no quiz at all has one
// card in place of everything under the heading.
export const QuizList = ({
  quizzes,
  status,
  onRetry,
  intro,
}: QuizListProps) => {
  const { t } = useLingui();
  const list = useQuizList(quizzes);
  const countMessage = useQuizCountMessage(status, list.shown.length);
  const panel = getTabPanelIdentity(list.filters.category);
  const heading = (
    <h1 className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[44px] md:leading-13">
      {t`Wszystkie quizy`}
    </h1>
  );

  if (status === "ready" && quizzes.length === 0) {
    return (
      <div className="flex w-full flex-col gap-6 md:gap-8">
        {heading}
        <QuizListEmpty />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-8 md:gap-12">
      <header className="flex min-w-0 flex-col gap-1.5">
        {heading}
        <div className="flex min-h-9 items-center justify-between gap-3">
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6">
            {status === "loading" && (
              <SkeletonShape
                tone="light"
                className="h-[0.7em] w-20 rounded-full"
              />
            )}
            {status === "ready" && (
              <Plural
                value={quizzes.length}
                one="# quiz"
                few="# quizy"
                many="# quizów"
                other="# quizu"
              />
            )}
          </p>
          <MotionPauseButton />
        </div>
      </header>
      {intro}
      <QuizToolbar
        filters={list.filters}
        counts={list.counts}
        resultCount={list.shown.length}
        onChange={list.changeFilters}
      />
      <div className="flex w-full flex-col gap-4">
        <p role="status" className="sr-only">
          {countMessage}
        </p>
        <QuizListActiveFilters
          filters={list.filters}
          count={list.shown.length}
          onChange={list.changeFilters}
          onClear={list.clearOptions}
        />
        <div
          ref={list.panelRef}
          role="tabpanel"
          id={panel.id}
          aria-labelledby={panel.labelledBy}
          tabIndex={-1}
          className="outline-none"
        >
          <QuizListPlaceholder
            status={status}
            onRetry={onRetry}
            skeleton={<QuizGridSkeleton count={QUIZ_PLACEHOLDER_COUNTS.list} />}
          >
            {list.shown.length > 0 ? (
              <QuizGrid quizzes={list.shown} headingLevel={2} />
            ) : (
              <QuizEmptyState
                query={list.filters.query}
                onClear={list.clearFilters}
              />
            )}
          </QuizListPlaceholder>
        </div>
      </div>
    </div>
  );
};
