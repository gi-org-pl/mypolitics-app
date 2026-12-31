import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { QuizCardSkeleton } from "@/components/shared/QuizCardSkeleton/QuizCardSkeleton";
import { QuizListLoadError } from "@/components/shared/QuizListLoadError/QuizListLoadError";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { getFirstParagraph } from "@/utils/text/getFirstParagraph";

import type { EduSurveyParticipationProps } from "./EduSurveyParticipation.types";

// How to take part in the survey, on white: the heading and the text on the
// left, and beside them from the laptop up (under them before) the featured
// card of the survey's quiz, or its place while the quiz is read. The card
// shows the first paragraph of the quiz's description: the others are about
// the survey, as the page is. Nothing when the lists do not have the quiz.
export const EduSurveyParticipation = ({
  quiz,
  status,
  onRetry,
}: EduSurveyParticipationProps) => {
  const { i18n } = useLingui();
  const headingId = useId();
  const isLoading = status === "loading";

  if (status === "ready" && !quiz) return null;

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isLoading}
      className="w-full bg-white py-12 md:py-16"
    >
      <div
        className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-12`}
      >
        <div className="flex flex-col gap-3 text-gi-primary">
          <h2
            id={headingId}
            className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold md:text-[40px] md:leading-12"
          >
            <Trans>Weź udział</Trans>
          </h2>
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
            <Trans>
              Nie pytamy o sympatie partyjne ani o to, na kogo głosujesz. Każde
              pytanie możesz pominąć.
            </Trans>
          </p>
          <p className="text-base leading-5.5 text-gi-dark-gray md:text-lg md:leading-6.5">
            <Trans>
              Krótszą wersję badania zobaczysz też po innych quizach myPolitics.
            </Trans>
          </p>
        </div>
        {status === "failed" ? (
          <QuizListLoadError onRetry={onRetry} />
        ) : (
          <SkeletonSwap
            isLoading={isLoading}
            skeleton={
              <div aria-hidden="true">
                <QuizCardSkeleton layout="featured" index={0} />
              </div>
            }
          >
            {quiz && (
              <QuizCard
                quiz={{
                  ...quiz,
                  description:
                    quiz.description &&
                    getFirstParagraph(readQuizText(quiz.description, i18n)),
                }}
                layout="featured"
                headingLevel={3}
              />
            )}
          </SkeletonSwap>
        )}
      </div>
    </section>
  );
};
