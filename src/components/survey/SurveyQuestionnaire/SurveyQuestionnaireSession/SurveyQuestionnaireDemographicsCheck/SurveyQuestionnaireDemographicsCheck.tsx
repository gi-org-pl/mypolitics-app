import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";

import { SurveyDemographicsCheck } from "@/components/survey/SurveyDemographicsCheck/SurveyDemographicsCheck";
import { SurveyPhaseActions } from "@/components/survey/SurveyPhaseActions/SurveyPhaseActions";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";
import { useRememberedDemographics } from "@/utils/survey/remembered-demographics/useRememberedDemographics";

// The phase after the survey of a study: whether the remembered demographics
// are still this person's. With none left to show - they were removed in the
// options, or in another tab - the form opens instead.
export const SurveyQuestionnaireDemographicsCheck = ({
  session: { answerDemographicsCheck },
}: SurveyPhaseContentProps) => {
  const { t } = useLingui();
  const options = useDemographicsOptions();
  const remembered = useRememberedDemographics();

  useEffect(() => {
    if (!remembered) answerDemographicsCheck(false);
  }, [remembered, answerDemographicsCheck]);

  return (
    remembered && (
      <>
        <SurveyDemographicsCheck options={options} values={remembered} />
        <SurveyPhaseActions
          primaryLabel={t`Tak, to moje dane`}
          onPrimary={() => answerDemographicsCheck(true)}
          skipLabel={t`Nie, podam nowe`}
          onSkip={() => answerDemographicsCheck(false)}
        />
      </>
    )
  );
};
