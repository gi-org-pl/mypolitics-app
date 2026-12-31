import type { SurveyPhaseContentProps } from "@/types/survey";

import { SurveyQuestionnaireProbeLoading } from "../SurveyQuestionnaireProbeLoading/SurveyQuestionnaireProbeLoading";
import { SurveyQuestionnaireQuestions } from "../SurveyQuestionnaireQuestions/SurveyQuestionnaireQuestions";

// The survey of a study, taken inside the quiz: the very questions phase of
// every quiz, over the session of the survey. After the last question the quiz
// goes on.
export const SurveyQuestionnaireProbe = ({
  probe,
  session: { leaveProbe },
  ...props
}: SurveyPhaseContentProps) =>
  probe ? (
    <SurveyQuestionnaireQuestions
      {...props}
      survey={probe.survey}
      session={probe.session}
      onQuestionsDone={leaveProbe}
    />
  ) : (
    <SurveyQuestionnaireProbeLoading />
  );
