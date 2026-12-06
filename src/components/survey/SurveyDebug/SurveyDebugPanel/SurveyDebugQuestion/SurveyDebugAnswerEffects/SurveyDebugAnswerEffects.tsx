import { useLingui } from "@lingui/react/macro";

import { SurveyDebugAnswerEffect } from "./SurveyDebugAnswerEffect/SurveyDebugAnswerEffect";
import type { SurveyDebugAnswerEffectsProps } from "./SurveyDebugAnswerEffects.types";

// Every possible answer of a question, each with what it does.
export const SurveyDebugAnswerEffects = ({
  effects,
}: SurveyDebugAnswerEffectsProps) => {
  const { t } = useLingui();

  return (
    <ul
      aria-label={t`Odpowiedzi i ich efekty`}
      className="flex flex-col gap-1.5"
    >
      {effects.map((effect) => (
        <SurveyDebugAnswerEffect key={effect.answer.id} effect={effect} />
      ))}
    </ul>
  );
};
