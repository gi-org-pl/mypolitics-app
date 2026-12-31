import { SurveyProbeOffer } from "@/components/survey/SurveyProbeOffer/SurveyProbeOffer";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { forgetProbeAnswers } from "@/utils/survey/probe-hand-in/forgetProbeAnswers";

import { SurveyQuestionnaireProbeLoading } from "../SurveyQuestionnaireProbeLoading/SurveyQuestionnaireProbeLoading";

// The offer to take the survey of a study, between the last question and the
// demographics. A taker who came back to the offer and now passes keeps no
// answers to the survey.
export const SurveyQuestionnaireProbeOffer = ({
  probe,
  session: { answerProbeOffer },
}: SurveyPhaseContentProps) =>
  probe ? (
    <SurveyProbeOffer
      survey={probe.survey}
      onTake={() => answerProbeOffer(true)}
      onPass={() => {
        forgetProbeAnswers(probe.survey);
        answerProbeOffer(false);
      }}
    />
  ) : (
    <SurveyQuestionnaireProbeLoading />
  );
