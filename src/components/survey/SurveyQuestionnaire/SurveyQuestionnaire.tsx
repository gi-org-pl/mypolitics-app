import { SurveyLoadStatus } from "@/types/survey";

import type { SurveyQuestionnaireProps } from "./SurveyQuestionnaire.types";
import { SurveyQuestionnaireLoadError } from "./SurveyQuestionnaireLoadError/SurveyQuestionnaireLoadError";
import { SurveyQuestionnaireLoading } from "./SurveyQuestionnaireLoading/SurveyQuestionnaireLoading";
import { SurveyQuestionnaireSession } from "./SurveyQuestionnaireSession/SurveyQuestionnaireSession";

// The questionnaire screen: one ash card at every width, with the quiz on its
// way, the quiz that could not be read, or the session of the quiz in it.
// Another quiz is another session: nothing of the screen is carried over.
//
// The padding of the card is the design's 24 px from the width it is drawn
// at, and gives way to the content on a narrower card: it follows the width
// of the card itself, whatever the page around it does.
//
// The sides of the card cut off what moves across them - the bubble of a
// question on its way in or out. Nothing is cut off at the top or the bottom.
export const SurveyQuestionnaire = ({
  load,
  onRetry,
  onFinish,
  onResultOpen,
  onNewerVersionOpen,
}: SurveyQuestionnaireProps) => (
  <div className="@container w-full">
    <div className="w-full overflow-x-clip rounded-4xl bg-gi-ash p-3 @xs:p-4 @sm:p-6">
      {load.status === SurveyLoadStatus.Loading && (
        <SurveyQuestionnaireLoading />
      )}
      {load.status === SurveyLoadStatus.Failed && (
        <SurveyQuestionnaireLoadError onRetry={onRetry} />
      )}
      {load.status === SurveyLoadStatus.Ready && (
        <SurveyQuestionnaireSession
          key={load.survey.id}
          survey={load.survey}
          onFinish={onFinish}
          onResultOpen={onResultOpen}
          onNewerVersionOpen={onNewerVersionOpen}
        />
      )}
    </div>
  </div>
);
