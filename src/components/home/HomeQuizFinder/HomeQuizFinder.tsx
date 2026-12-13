import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { QUIZ_FINDER_QUESTIONS } from "@/constants/quiz-finder";

import { FINDER_BACKGROUND, FOLD_MS } from "./HomeQuizFinder.constants";
import type { HomeQuizFinderProps } from "./HomeQuizFinder.types";
import { HomeQuizFinderResults } from "./HomeQuizFinderResults/HomeQuizFinderResults";
import { HomeQuizFinderStep } from "./HomeQuizFinderStep/HomeQuizFinderStep";
import { HomeQuizFinderSummary } from "./HomeQuizFinderSummary/HomeQuizFinderSummary";
import { useQuizFinder } from "./utils/useQuizFinder";

// The quiz finder of the home page: a few questions asked one at a time as
// a quiz asks them, on the myPolitics pattern, whose answers pick the
// quizzes of the catalogue that fit. Once every question is answered the answers fold into
// a row of pills, which open their question again, and the quizzes found
// follow as the cards of the quiz lists, the best fit first. How many were
// found is announced.
export const HomeQuizFinder = ({
  catalogue,
  questions: asked = QUIZ_FINDER_QUESTIONS,
}: HomeQuizFinderProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const promptRef = useRef<HTMLDivElement>(null);
  const finder = useQuizFinder(catalogue, asked);

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {t`Znajdź quiz dla siebie`}
      </h2>
      <div className="relative isolate w-full overflow-hidden rounded-4xl">
        <QuizBackground
          slug={FINDER_BACKGROUND.slug}
          colors={FINDER_BACKGROUND.colors}
          mode="light"
          textRef={promptRef}
        />
        <div className="relative p-4 md:p-10">
          <AnimatedHeight durationMs={FOLD_MS}>
            {finder.question ? (
              <HomeQuizFinderStep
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
            ) : (
              <HomeQuizFinderSummary
                questions={finder.questions}
                answers={finder.answers}
                onEdit={finder.edit}
                onRestart={finder.restart}
              />
            )}
          </AnimatedHeight>
        </div>
      </div>
      {finder.found && (
        <HomeQuizFinderResults
          quizzes={finder.found}
          isFocusedOnMount={finder.hasActed}
        />
      )}
      <p role="status" className="sr-only">
        {finder.found &&
          t({
            message: plural(finder.found.length, {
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
