import { Trans, useLingui } from "@lingui/react/macro";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";

import { EduDevicePreview } from "../../EduDevicePreview/EduDevicePreview";
import { EDU_SURVEY_SAMPLE_ANSWERS } from "../EduSurveyParticipation.constants";

// A phone with one working question of the survey's questionnaire and its
// four answers, made of the app's own question and answers.
export const EduSurveyParticipationPhone = () => {
  const { t, i18n } = useLingui();

  return (
    <EduDevicePreview label={<Trans>Robocze pytanie z projektu badania</Trans>}>
      <SurveyQuestion
        question={t`Gdy Twoja gmina planuje zmianę rozkładu autobusów, jak prawdopodobne jest, że mieszkańcy mogą zgłosić swoje uwagi?`}
      />
      <div className="flex flex-col gap-2">
        {EDU_SURVEY_SAMPLE_ANSWERS.map((answer) => (
          <SurveyAnswer key={answer.id} type="custom" title={i18n._(answer)} />
        ))}
      </div>
    </EduDevicePreview>
  );
};
