import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";
import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";

import { FINDER_BACKGROUND, FOLD_MS } from "./QuizFinder.constants";
import type { QuizFinderProps } from "./QuizFinder.types";
import { QuizFinderResults } from "./QuizFinderResults/QuizFinderResults";
import { QuizFinderSkeleton } from "./QuizFinderSkeleton/QuizFinderSkeleton";
import { QuizFinderStep } from "./QuizFinderStep/QuizFinderStep";
import { QuizFinderSummary } from "./QuizFinderSummary/QuizFinderSummary";
import { useQuizFinder } from "./utils/useQuizFinder";

// The quiz finder of the home page and of /quizzes: a few questions asked
// one at a time as a quiz asks them, on the myPolitics pattern, whose answers
// pick the quizzes of the catalogue that fit. Once every question is
// answered the answers fold into a row of pills, which open their question
// again, and the quizzes found follow as the cards of the quiz lists, the
// best fit first. The questions and the quizzes found share one outlined
// surface, the finder's own, so its list is not taken for a page's list of
// all quizzes. How many were found is announced. While the quizzes are read
// the surface holds the place of the first question; with no quiz to choose
// from there is no finder.
export const QuizFinder = ({
  catalogue,
  questions: asked = QUIZ_FINDER_QUESTIONS,
  isLoading = false,
}: QuizFinderProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const promptRef = useRef<HTMLDivElement>(null);
  const finder = useQuizFinder(catalogue, asked);
  const found = isLoading ? undefined : finder.found;

  if (catalogue.length === 0 && !isLoading) return null;

  return (
    <section
      aria-labelledby={headingId}
      aria-busy={isLoading}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {t`Znajdź quiz dla siebie`}
      </h2>
      <div
        data-testid="quiz-finder-surface"
        className="flex w-full flex-col rounded-4xl border border-gi-primary/12 p-2 md:p-3"
      >
        <div className="relative isolate w-full overflow-hidden rounded-3xl">
          <QuizBackground
            slug={FINDER_BACKGROUND.slug}
            colors={FINDER_BACKGROUND.colors}
            mode="light"
            textRef={promptRef}
          />
          <div className="relative p-4 md:p-10">
            <AnimatedHeight durationMs={FOLD_MS}>
              <SkeletonSwap
                isLoading={isLoading}
                skeleton={<QuizFinderSkeleton />}
              >
                {finder.question && (
                  <QuizFinderStep
                    key={finder.question.id}
                    promptRef={promptRef}
                    question={finder.question}
                    index={finder.index}
                    count={finder.questions.length}
                    chosenId={finder.answers[finder.index]}
                    isFocusedOnMount={finder.hasActed}
                    onAnswer={finder.answer}
                    onBack={finder.back}
                  />
                )}
                {!finder.question && (
                  <QuizFinderSummary
                    questions={finder.questions}
                    answers={finder.answers}
                    onEdit={finder.edit}
                    onRestart={finder.restart}
                  />
                )}
              </SkeletonSwap>
            </AnimatedHeight>
          </div>
        </div>
        {found && (
          <QuizFinderResults
            quizzes={found}
            isFocusedOnMount={finder.hasActed}
          />
        )}
      </div>
      <p role="status" className="sr-only">
        {found &&
          t({
            message: plural(found.length, {
              one: "Pasuje # quiz",
              few: "Pasują # quizy",
              many: "Pasuje # quizów",
              other: "Pasuje # quizu",
            }),
          })}
      </p>
    </section>
  );
};
