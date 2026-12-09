import { Trans, useLingui } from "@lingui/react/macro";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";

import { EduDevicePreview } from "../EduDevicePreview/EduDevicePreview";
import { EduQuizScreensResult } from "./EduQuizScreensResult/EduQuizScreensResult";

// Two screens of an educational quiz as a student sees them, made of the
// app's own components: a question with its explanation and the four
// answers, and the axes of the result. The question is a working draft of
// the history quiz's authors.
export const EduQuizScreens = () => {
  const { t } = useLingui();

  return (
    <div className="flex w-full flex-wrap justify-center gap-6">
      <EduDevicePreview label={<Trans>Pytanie z wyjaśnieniem tematu</Trans>}>
        <SurveyQuestion
          question={t`Wojna secesyjna wybuchła głównie ze sporu o to, czy niewolnictwo jest moralnie dopuszczalne.`}
          explanation={t`Kwestie moralne i ideowe były ważne, ale wiele wskazuje na to, że duże znaczenie miały też spory gospodarcze i ustrojowe między Północą a Południem.`}
        />
        <div className="flex flex-col gap-2">
          <SurveyAnswer
            type="strongly-agree"
            title={t`Zdecydowanie się zgadzam`}
          />
          <SurveyAnswer type="agree" title={t`Zgadzam się`} />
          <SurveyAnswer type="disagree" title={t`Nie zgadzam się`} />
          <SurveyAnswer
            type="strongly-disagree"
            title={t`Zdecydowanie się nie zgadzam`}
          />
        </div>
      </EduDevicePreview>
      <EduDevicePreview label={<Trans>Wynik na osiach quizu</Trans>}>
        <EduQuizScreensResult />
      </EduDevicePreview>
    </div>
  );
};
