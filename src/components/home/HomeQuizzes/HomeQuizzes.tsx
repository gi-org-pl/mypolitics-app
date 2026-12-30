import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QuizListing } from "@/components/shared/QuizListing/QuizListing";
import { QUIZ_LIST_HEADING_CLASS_NAME } from "@/constants/quiz-list";

import { HOME_GRID_LENGTH } from "./HomeQuizzes.constants";
import type { HomeQuizzesProps } from "./HomeQuizzes.types";
import { HomeQuizzesTile } from "./HomeQuizzesTile/HomeQuizzesTile";
import { HomeQuizzesTileSkeleton } from "./HomeQuizzesTileSkeleton/HomeQuizzesTileSkeleton";
import { useHomeQuizzes } from "./utils/useHomeQuizzes";

// The "Quizy" section of the home page: the listing shared with /quizzes
// with a grid of five quizzes closed by the tile of all quizzes, which
// carries the search and the filters there. Creating a quiz has a section of
// its own after this one. With no quiz in the catalogue there is no section.
export const HomeQuizzes = ({
  quizzes,
  catalogue,
  status,
  onRetry,
}: HomeQuizzesProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const { listing, shown, pictures, href } = useHomeQuizzes(quizzes, catalogue);

  if (status === "ready" && catalogue.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="w-full">
      <QuizListing
        heading={
          <h2 id={headingId} className={QUIZ_LIST_HEADING_CLASS_NAME}>
            {t`Quizy`}
          </h2>
        }
        status={status}
        listing={listing}
        onRetry={onRetry}
        skeleton={
          <QuizGridSkeleton count={HOME_GRID_LENGTH}>
            <HomeQuizzesTileSkeleton />
          </QuizGridSkeleton>
        }
      >
        <QuizGrid quizzes={shown}>
          <HomeQuizzesTile
            href={href}
            count={listing.matching.length}
            quizzes={pictures}
          />
        </QuizGrid>
      </QuizListing>
    </section>
  );
};
