import { Trans } from "@lingui/react/macro";
import { useRef } from "react";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { getQuizzesWithSpecialTag } from "@/utils/quiz-catalogue/getQuizzesWithSpecialTag";
import { sortQuizzes } from "@/utils/quiz-catalogue/sortQuizzes";
import { useQuizCatalogue } from "@/utils/quiz-list/useQuizCatalogue";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { SIMILAR_QUIZ_COUNT } from "./QuizSimilarQuizzes.constants";
import type { QuizSimilarQuizzesProps } from "./QuizSimilarQuizzes.types";
import { getSimilarQuizzes } from "./utils/getSimilarQuizzes";

// Other quizzes, so a person who decides not to take this one stays on the
// site: the quiz cards of the lists, three columns on desktop, two on a
// tablet, one on a phone. A card opens the landing page of its quiz. The
// section stands on a light band when the one before it is white, on white
// otherwise, with grey shapes in place of the cards while the quizzes are
// read; with no quiz to offer there is no section.
export const QuizSimilarQuizzes = ({
  slug,
  isOnLightBand,
  colors,
}: QuizSimilarQuizzesProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const catalogue = useQuizCatalogue();
  const isLoading = catalogue.status === "loading";
  const quizzes = getSimilarQuizzes(
    sortQuizzes(
      getQuizzesWithSpecialTag(catalogue.quizzes, "listing"),
      "popular",
    ),
    slug,
  );

  if (quizzes.length === 0 && !isLoading) return null;

  return (
    <section
      aria-busy={isLoading}
      className={`relative w-full overflow-hidden py-16 md:py-28 ${isOnLightBand ? "" : "bg-white"}`}
    >
      {isOnLightBand && (
        <QuizBackground
          slug={slug}
          colors={colors}
          mode="light"
          textRef={headingRef}
        />
      )}
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-10`}
      >
        <h2
          ref={headingRef}
          className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
        >
          <Trans>Podobne quizy</Trans>
        </h2>
        {isLoading ? (
          <QuizGridSkeleton count={SIMILAR_QUIZ_COUNT} phoneLayout="tile" />
        ) : (
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {quizzes.map((quiz) => (
              <li key={quiz.slug} className="min-w-0">
                <QuizCard quiz={quiz} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
