import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { getAnswerEffects } from "@/utils/survey/debug/getAnswerEffects";
import { getCurrentQuestion } from "@/utils/survey/questions/getCurrentQuestion";

import { SurveyDebugAnswerEffects } from "./SurveyDebugAnswerEffects/SurveyDebugAnswerEffects";
import type { SurveyDebugQuestionProps } from "./SurveyDebugQuestion.types";

// The open question as data: its number, its identifier and its category's,
// and what each of its answers does. With every question done there is none.
export const SurveyDebugQuestion = ({
  survey,
  session,
}: SurveyDebugQuestionProps) => {
  const headingId = useId();
  const question = getCurrentQuestion(survey, session);
  const number = session.entries.length + 1;
  const all = survey.questions.length;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Bieżące pytanie</Trans>
      </h3>
      {question ? (
        <>
          <p className="wrap-break-word">
            <Trans>
              Pytanie {number} z {all}: <code>{question.id}</code>
            </Trans>
          </p>
          {question.categoryId !== undefined && (
            <p className="wrap-break-word">
              <Trans>
                Kategoria: <code>{question.categoryId}</code>
              </Trans>
            </p>
          )}
          <SurveyDebugAnswerEffects
            effects={getAnswerEffects(survey, question)}
          />
        </>
      ) : (
        <p>
          <Trans>Wszystkie pytania są za Tobą.</Trans>
        </p>
      )}
    </section>
  );
};
