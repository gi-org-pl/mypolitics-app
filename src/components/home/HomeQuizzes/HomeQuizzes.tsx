import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizEmptyState } from "@/components/shared/QuizEmptyState/QuizEmptyState";
import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QuizListPlaceholder } from "@/components/shared/QuizListPlaceholder/QuizListPlaceholder";
import { QuizToolbar } from "@/components/shared/QuizToolbar/QuizToolbar";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { useQuizCountMessage } from "@/utils/quiz-list/useQuizCountMessage";

import { HOME_GRID_LENGTH } from "./HomeQuizzes.constants";
import type { HomeQuizzesProps } from "./HomeQuizzes.types";
import { HomeQuizzesTile } from "./HomeQuizzesTile/HomeQuizzesTile";
import { HomeQuizzesTileSkeleton } from "./HomeQuizzesTileSkeleton/HomeQuizzesTileSkeleton";
import { useHomeQuizzes } from "./utils/useHomeQuizzes";

// The "Quizy" section of the home page: the heading with the button that
// stops the cards' movement, the toolbar shared with /quizzes, then the grid
// of five quizzes closed by the tile of all quizzes, or the empty state when
// the search and filters leave nothing; the skeletons of the cards while
// the quizzes are read. The list is the panel of the chosen category tab,
// and how many quizzes match is announced as it changes. Creating a quiz has
// a section of its own after this one. With no quiz in the catalogue there is
// no section.
export const HomeQuizzes = ({
  quizzes,
  catalogue,
  status,
  onRetry,
}: HomeQuizzesProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const home = useHomeQuizzes(quizzes, catalogue);
  const countMessage = useQuizCountMessage(status, home.count);
  const panel = getTabPanelIdentity(home.filters.category);

  if (status === "ready" && catalogue.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          {t`Quizy`}
        </h2>
        <MotionPauseButton />
      </div>
      <div className="flex w-full flex-col gap-3 md:gap-4">
        <QuizToolbar
          filters={home.filters}
          counts={home.counts}
          resultCount={home.count}
          onChange={home.changeFilters}
        />
        <p role="status" className="sr-only">
          {countMessage}
        </p>
        <div
          ref={home.panelRef}
          role="tabpanel"
          id={panel.id}
          aria-labelledby={panel.labelledBy}
          tabIndex={-1}
          className="outline-none"
        >
          <QuizListPlaceholder
            status={status}
            onRetry={onRetry}
            skeleton={
              <QuizGridSkeleton count={HOME_GRID_LENGTH}>
                <HomeQuizzesTileSkeleton />
              </QuizGridSkeleton>
            }
          >
            {home.shown.length > 0 ? (
              <QuizGrid quizzes={home.shown}>
                <HomeQuizzesTile
                  href={home.href}
                  count={home.count}
                  quizzes={home.pictures}
                />
              </QuizGrid>
            ) : (
              <QuizEmptyState
                query={home.filters.query}
                onClear={home.clearFilters}
              />
            )}
          </QuizListPlaceholder>
        </div>
      </div>
    </section>
  );
};
