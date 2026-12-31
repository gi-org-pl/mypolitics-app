import { SurveyLoadStatus } from "@/types/survey";

import type { SurveyQuestionnaireProps } from "./SurveyQuestionnaire.types";
import { SurveyQuestionnaireLoadError } from "./SurveyQuestionnaireLoadError/SurveyQuestionnaireLoadError";
import { SurveyQuestionnaireLoading } from "./SurveyQuestionnaireLoading/SurveyQuestionnaireLoading";
import { SurveyQuestionnaireSession } from "./SurveyQuestionnaireSession/SurveyQuestionnaireSession";
import { SurveySwipeGlow } from "./SurveySwipeGlow/SurveySwipeGlow";
import { SurveySwipePicture } from "./SurveySwipePicture/SurveySwipePicture";
import { SurveySwipeSurface } from "./SurveySwipeSurface/SurveySwipeSurface";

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
//
// The card is what moves when an answer is given by swiping, over the colour
// of the side it goes to. Its unseen outline keeps the edge smooth when it
// leans: a browser smooths what is drawn in a layer, not the layer's own edge.
export const SurveyQuestionnaire = ({
  load,
  onRetry,
  onFinish,
  onStart,
  onProgress,
  onAbandon,
  onResultOpen,
  onFundingChange,
  onNewerVersionOpen,
}: SurveyQuestionnaireProps) => (
  <>
    {load.status === SurveyLoadStatus.Ready && <SurveySwipeGlow />}
    <div className="@container relative w-full">
      <div
        data-swipe-card=""
        className="relative w-full overflow-x-clip rounded-4xl bg-gi-ash p-3 outline-2 outline-transparent data-swipe-glass:bg-transparent @xs:p-4 @sm:p-6"
      >
        {load.status === SurveyLoadStatus.Ready && <SurveySwipeSurface />}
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
            onStart={onStart}
            onProgress={onProgress}
            onAbandon={onAbandon}
            onResultOpen={onResultOpen}
            onFundingChange={onFundingChange}
            onNewerVersionOpen={onNewerVersionOpen}
          />
        )}
      </div>
      {load.status === SurveyLoadStatus.Ready && <SurveySwipePicture />}
    </div>
  </>
);
