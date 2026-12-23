import { useLingui } from "@lingui/react/macro";
import { SurveyResultActions } from "@/components/survey/SurveyResultActions/SurveyResultActions";
import { SurveyResultField } from "@/components/survey/SurveyResultField/SurveyResultField";
import { SurveyResultMessage } from "@/components/survey/SurveyResultMessage/SurveyResultMessage";
import { withKeys } from "@/utils/array/withKeys";
import { RESULTS_CALCULATION_MESSAGES } from "./SurveyResultsCalculation.constants";
import type {
  ResultsCalculationMessageState,
  SurveyResultsCalculationProps,
} from "./SurveyResultsCalculation.types";
import { SurveyResultsCalculationLine } from "./SurveyResultsCalculationLine/SurveyResultsCalculationLine";

// The loader card: the field of rings, and under it the two result actions,
// which wait for the result here. During a run the lines stand on the field, stacked
// from the top, the last one current, and the rings move. In every other
// state the rings are still and a message with its one button takes the place
// of the lines: no line is ever on screen next to a message.
//
// It draws what it is told: it holds no timer, makes no request and knows no
// session. The wait is announced once, when it starts. The lines are not: the
// stack is not a live region, because a handful of lines read aloud in ten
// seconds would talk over each other.
export const SurveyResultsCalculation = ({
  state,
  lines,
  onRetry,
  onStartOver,
  onSeeResults,
}: SurveyResultsCalculationProps) => {
  const { i18n, t } = useLingui();
  const message =
    state === "running" ? undefined : RESULTS_CALCULATION_MESSAGES[state];
  const actions: Record<ResultsCalculationMessageState, () => void> = {
    "failed-not-saved": onRetry,
    "quiz-updated": onStartOver,
    "failed-not-ready": onRetry,
    "link-not-sent": onSeeResults,
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-4">
      <p role="status" className="sr-only">
        {message === undefined && t`Liczymy Twoje wyniki`}
      </p>
      <SurveyResultField isMoving={message === undefined}>
        {message === undefined && lines.length > 0 && (
          <ul className="flex w-full flex-col items-center gap-4">
            {withKeys(lines, (line) => line).map(({ item, key }, index) => (
              <SurveyResultsCalculationLine
                key={key}
                text={item}
                isCurrent={index === lines.length - 1}
              />
            ))}
          </ul>
        )}
        {state !== "running" && message !== undefined && (
          <SurveyResultMessage
            key={state}
            text={i18n._(message.text)}
            actionLabel={i18n._(message.actionLabel)}
            onAction={actions[state]}
          />
        )}
      </SurveyResultField>
      <SurveyResultActions />
    </div>
  );
};
