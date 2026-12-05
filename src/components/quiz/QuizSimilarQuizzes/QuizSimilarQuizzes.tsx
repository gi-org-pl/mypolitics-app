import { Trans } from "@lingui/react/macro";
import { useRef } from "react";
import { useNavigate } from "react-router";

import { HomeQuizCard } from "@/components/home/HomeQuizCard/HomeQuizCard";
import { PATHS } from "@/constants/paths";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { hasQuizLanding } from "@/utils/survey/hasQuizLanding";

import { QuizBackground } from "../QuizBackground/QuizBackground";
import { SIMILAR_QUIZ_CANDIDATES } from "./QuizSimilarQuizzes.constants";
import type { QuizSimilarQuizzesProps } from "./QuizSimilarQuizzes.types";
import { getSimilarQuizzes } from "./utils/getSimilarQuizzes";

// Other quizzes, so a person who decides not to take this one stays on the
// site: the home page's cards as they are, three columns on desktop, two on a
// tablet, one on a phone. A card opens the landing page of its quiz. The
// section stands on a light band when the one before it is white, on white
// otherwise; with no quiz to offer there is no section.
export const QuizSimilarQuizzes = ({
  slug,
  isOnLightBand,
  colors,
}: QuizSimilarQuizzesProps) => {
  const navigate = useNavigate();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const quizzes = getSimilarQuizzes(
    SIMILAR_QUIZ_CANDIDATES,
    slug,
    hasQuizLanding,
  );

  if (quizzes.length === 0) return null;

  return (
    <section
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
        <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {quizzes.map((quiz) => (
            <li key={quiz.id} className="min-w-0">
              <HomeQuizCard
                quiz={quiz}
                onStart={() => navigate(PATHS.quiz(quiz.id))}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
