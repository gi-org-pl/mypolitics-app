import { Trans } from "@lingui/react/macro";

import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";

import type { HomeFirstQuestionPromptProps } from "./HomeFirstQuestionPrompt.types";

// The question as the questionnaire shows it: the quiz's name and the place
// of the question in it over the question's own bubble.
export const HomeFirstQuestionPrompt = ({
  ref,
  quizName,
  questionCount,
  text,
}: HomeFirstQuestionPromptProps) => (
  <div ref={ref} className="flex min-w-0 flex-col gap-3">
    <p className="flex flex-wrap items-baseline gap-x-2 text-gi-primary">
      <span className="font-(family-name:--font-family-poppins) text-base leading-6 font-bold">
        {quizName}
      </span>
      <span className="text-sm leading-5">
        <Trans>pytanie 1 z {questionCount}</Trans>
      </span>
    </p>
    <SurveyQuestion question={text} />
  </div>
);
