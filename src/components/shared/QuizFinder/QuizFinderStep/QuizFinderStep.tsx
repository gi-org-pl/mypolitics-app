import { useLingui } from "@lingui/react";

import { QuizFinderAnswers } from "./QuizFinderAnswers/QuizFinderAnswers";
import { QuizFinderPrompt } from "./QuizFinderPrompt/QuizFinderPrompt";
import type { QuizFinderStepProps } from "./QuizFinderStep.types";

// One question of the finder as a quiz asks a question: the question beside
// its answers from the laptop up, over them below. The pictures of the
// answers that ask something of a quiz illustrate the question.
// It grows in from a little smaller, as the result of an answer did.
export const QuizFinderStep = ({
  promptRef,
  question,
  index,
  count,
  chosenId,
  isFocusedOnMount,
  onAnswer,
  onBack,
}: QuizFinderStepProps) => {
  const { i18n } = useLingui();
  const text = i18n._(question.text);

  return (
    <div className="grid w-full grid-cols-1 gap-4 motion-safe:transition-[opacity,scale] motion-safe:duration-250 motion-safe:ease-in-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0 lg:grid-cols-[minmax(0,26.25rem)_minmax(0,1fr)] lg:items-center lg:gap-x-25">
      <QuizFinderPrompt
        ref={promptRef}
        position={index + 1}
        count={count}
        text={text}
        icons={question.answers
          .filter(({ criterion }) => criterion !== undefined)
          .map(({ icon }) => icon)}
        onBack={onBack}
      />
      <QuizFinderAnswers
        label={text}
        answers={question.answers}
        chosenId={chosenId}
        isFocusedOnMount={isFocusedOnMount}
        onAnswer={onAnswer}
      />
    </div>
  );
};
