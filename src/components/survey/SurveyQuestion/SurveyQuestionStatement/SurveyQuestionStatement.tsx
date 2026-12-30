import { useLingui } from "@lingui/react";

import { SURVEY_STATEMENT_CLASS_NAME } from "@/constants/survey-question";
import { withKeys } from "@/utils/array/withKeys";

import { EMPHASISED_PHRASES } from "./SurveyQuestionStatement.constants";
import type { SurveyQuestionStatementProps } from "./SurveyQuestionStatement.types";
import { splitByPhrases } from "./utils/splitByPhrases";

export const SurveyQuestionStatement = ({
  statement,
}: SurveyQuestionStatementProps) => {
  const { i18n } = useLingui();
  const parts = splitByPhrases(
    statement,
    EMPHASISED_PHRASES.map((phrase) => i18n._(phrase)),
  );

  return (
    <p
      className={`${SURVEY_STATEMENT_CLASS_NAME} text-left font-bold wrap-break-word text-white`}
    >
      {withKeys(parts, (part) => part.text).map(({ item, key }) => (
        <span
          key={key}
          className={
            item.isMatched
              ? "font-black underline decoration-2 underline-offset-2"
              : undefined
          }
        >
          {item.text}
        </span>
      ))}
    </p>
  );
};
