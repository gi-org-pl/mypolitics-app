import { useLingui } from "@lingui/react";

import { HomeQuizFinderAnswers } from "./HomeQuizFinderAnswers/HomeQuizFinderAnswers";
import { HomeQuizFinderPrompt } from "./HomeQuizFinderPrompt/HomeQuizFinderPrompt";
import type { HomeQuizFinderStepProps } from "./HomeQuizFinderStep.types";

// One question of the finder as the home page asked the first question of a
// quiz: the question beside its answers from the laptop up, over them below.
// It grows in from a little smaller, as the result of an answer did.
export const HomeQuizFinderStep = ({
  promptRef,
  question,
  index,
  count,
  chosenId,
  isFocusedOnMount,
  onAnswer,
  onBack,
}: HomeQuizFinderStepProps) => {
  const { i18n } = useLingui();
  const text = i18n._(question.text);

  return (
    <div className="grid w-full grid-cols-1 gap-4 motion-safe:transition-[opacity,scale] motion-safe:duration-250 motion-safe:ease-in-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0 lg:grid-cols-[minmax(0,26.25rem)_minmax(0,1fr)] lg:items-center lg:gap-x-25">
      <HomeQuizFinderPrompt
        ref={promptRef}
        position={index + 1}
        count={count}
        text={text}
        onBack={onBack}
      />
      <HomeQuizFinderAnswers
        label={text}
        answers={question.answers}
        chosenId={chosenId}
        isFocusedOnMount={isFocusedOnMount}
        onAnswer={onAnswer}
      />
    </div>
  );
};
