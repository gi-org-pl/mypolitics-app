import { canHaveCheckpoints } from "@/utils/checkpoint/engine/canHaveCheckpoints";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";

import { INFO_PHASES } from "./SurveyInfo.constants";
import type { SurveyInfoProps } from "./SurveyInfo.types";
import { SurveyOptions } from "./SurveyOptions/SurveyOptions";
import { SurveySavedNote } from "./SurveySavedNote/SurveySavedNote";
import { SurveyShortcutNote } from "./SurveyShortcutNote/SurveyShortcutNote";
import { useSavedNotice } from "./utils/useSavedNotice";
import { useSavedStatus } from "./utils/useSavedStatus";

// The quiet line under the card of the questionnaire, while questions are
// asked: whether the answers are saved, the key that shows the shortcuts, and
// the options of the quiz: the checkpoints where the quiz is long enough for
// one, and answering by swiping where the quiz and the device have it.
//
// The line is as high as two lines of text from the start, so a longer text
// of the save moves nothing.
export const SurveyInfo = ({ survey }: SurveyInfoProps) => {
  const { session, turnCheckpointsOn, turnCheckpointsOff } =
    useSurveySession(survey);
  const status = useSavedStatus(survey, session);
  const notice = useSavedNotice(status, session.entries.length);
  const hasCheckpoints = canHaveCheckpoints(survey);
  const canSwipe = useCanSwipe(survey);
  const hasOptions = hasCheckpoints || canSwipe;

  if (!INFO_PHASES.includes(session.phase)) return null;

  return (
    <div
      className={`flex min-h-11 w-full items-center gap-2 pl-4 text-sm leading-5 text-gi-dark-gray md:pl-6 ${
        hasOptions ? "md:pr-2" : "pr-4 md:pr-6"
      }`}
    >
      <SurveySavedNote status={status} {...notice} />
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <SurveyShortcutNote />
        {hasOptions && (
          <SurveyOptions
            hasCheckpoints={hasCheckpoints}
            canSwipe={canSwipe}
            areCheckpointsOn={!session.areCheckpointsOff}
            onCheckpointsChange={(areOn) =>
              areOn ? turnCheckpointsOn() : turnCheckpointsOff()
            }
          />
        )}
      </div>
    </div>
  );
};
