import { useLingui } from "@lingui/react/macro";

import { getArchetypeOrientations } from "@/components/quiz/QuizLearnSection/utils/getArchetypeOrientations";
import { SurveyDemographics } from "@/components/survey/SurveyDemographics/SurveyDemographics";
import { SurveyPhaseActions } from "@/components/survey/SurveyPhaseActions/SurveyPhaseActions";
import type { SurveyPhaseContentProps } from "@/types/survey";
import { areDemographicsRequired } from "@/utils/survey/demographics/areDemographicsRequired";
import { toResultDemographics } from "@/utils/survey/demographics/toResultDemographics";
import { useDemographicsOptions } from "@/utils/survey/demographics/useDemographicsOptions";

// The fourth phase: the four fields. The see-results button takes all four -
// by the very rule the session leaves the phase by - and the skip button is
// there unless the survey of a study needs them.
export const SurveyQuestionnaireDemographics = ({
  survey,
  session: { session, setDemographics, leaveDemographics },
}: SurveyPhaseContentProps) => {
  const { t } = useLingui();
  const options = useDemographicsOptions();
  const isRequired = areDemographicsRequired(session);
  const isComplete = toResultDemographics(session.demographics) !== undefined;

  return (
    <>
      <SurveyDemographics
        options={options}
        values={session.demographics}
        onChange={setDemographics}
        hasIdentityCard={getArchetypeOrientations(survey).some(
          ({ type }) => type === "identity",
        )}
      />
      <SurveyPhaseActions
        primaryLabel={t`Zobacz wyniki`}
        isPrimaryDisabled={!isComplete}
        primaryDisabledReason={
          isRequired
            ? t`Wybierz wszystkie cztery pola`
            : t`Wybierz wszystkie cztery pola albo pomiń`
        }
        onPrimary={() => leaveDemographics(true)}
        onSkip={isRequired ? undefined : () => leaveDemographics(false)}
      />
    </>
  );
};
