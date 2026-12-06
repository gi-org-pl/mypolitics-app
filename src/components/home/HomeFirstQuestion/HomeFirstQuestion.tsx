import { useLingui } from "@lingui/react/macro";
import { lazy, Suspense, useId, useRef, useState } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";

import { FOLD_MS } from "./HomeFirstQuestion.constants";
import type { HomeFirstQuestionProps } from "./HomeFirstQuestion.types";
import { HomeFirstQuestionAnswers } from "./HomeFirstQuestionAnswers/HomeFirstQuestionAnswers";
import { HomeFirstQuestionPrompt } from "./HomeFirstQuestionPrompt/HomeFirstQuestionPrompt";
import { HomeFirstQuestionResult } from "./HomeFirstQuestionResult/HomeFirstQuestionResult";
import { loadHomeFirstQuestionMap } from "./utils/loadHomeFirstQuestionMap";
import { useMapPreload } from "./utils/useMapPreload";

// The map of the result is a chunk of its own, downloaded once the section is
// on screen: the question and its answers draw without it.
const HomeFirstQuestionMap = lazy(loadHomeFirstQuestionMap);

// The first question of a quiz, asked on the home page on the quiz's own
// light pattern. An answer folds the answers away and grows
// a small result in their place - the map of views with the person's dot,
// what is left of the quiz and the way on to its second question, with the
// answer saved. The map is decoration a person can do without: when its chunk
// cannot be downloaded the result goes on without it.
export const HomeFirstQuestion = ({
  quiz,
  question,
}: HomeFirstQuestionProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const promptRef = useRef<HTMLDivElement>(null);
  const sectionRef = useMapPreload<HTMLElement>();
  const [answerId, setAnswerId] = useState<string>();
  const text = i18n._(question.text);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 md:gap-6"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[40px] md:leading-12"
      >
        {t`Zacznij quiz tutaj`}
      </h2>
      <div className="relative isolate w-full overflow-hidden rounded-4xl">
        <QuizBackground
          slug={quiz.slug}
          colors={quiz.colors}
          mode="light"
          textRef={promptRef}
        />
        <div className="relative grid grid-cols-1 gap-4 p-4 md:p-10 lg:grid-cols-[minmax(0,26.25rem)_minmax(0,1fr)] lg:items-center lg:gap-x-25">
          <HomeFirstQuestionPrompt
            ref={promptRef}
            quizName={i18n._(quiz.name)}
            questionCount={quiz.questionCount}
            text={text}
          />
          <AnimatedHeight durationMs={FOLD_MS}>
            {answerId === undefined ? (
              <HomeFirstQuestionAnswers
                label={text}
                answers={question.answers}
                onAnswer={setAnswerId}
              />
            ) : (
              <HomeFirstQuestionResult
                slug={quiz.slug}
                answerId={answerId}
                questionsLeft={quiz.questionCount - 1}
                map={
                  <ErrorBoundary>
                    <Suspense fallback={null}>
                      <HomeFirstQuestionMap />
                    </Suspense>
                  </ErrorBoundary>
                }
              />
            )}
          </AnimatedHeight>
        </div>
      </div>
      <p role="status" className="sr-only">
        {answerId !== undefined && t`Zapisaliśmy odpowiedź - kontynuuj quiz`}
      </p>
    </section>
  );
};
