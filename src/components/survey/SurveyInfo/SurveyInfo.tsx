import { canHaveCheckpoints } from "@/utils/checkpoint/engine/canHaveCheckpoints";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { useCanSwipe } from "@/utils/survey/swipe/useCanSwipe";

import { INFO_PHASES } from "./SurveyInfo.constants";
import type { SurveyInfoProps } from "./SurveyInfo.types";
import { SurveyOptions } from "./SurveyOptions/SurveyOptions";
import { SurveySavedNote } from "./SurveySavedNote/SurveySavedNote";
import { SurveyShortcutNote } from "./SurveyShortcutNote/SurveyShortcutNote";
import { useHadRememberedDemographics } from "./utils/useHadRememberedDemographics";
import { useIsProgressSaved } from "./utils/useIsProgressSaved";

// The quiet line under the card of the questionnaire, while questions are
// asked: that the answers are saved, unless the browser does not keep them,
// the key that shows the shortcuts, and the options of the quiz: its
// checkpoints, unless it is too short to have one, answering by swiping where
// the quiz and the device have it, and the demographics once the browser
// remembers them. A quiz with none of these has no options.
//
// The line has a height of its own, so a note that goes moves nothing.
export const SurveyInfo = ({ survey }: SurveyInfoProps) => {
  const { session, turnCheckpointsOn, turnCheckpointsOff } =
    useSurveySession(survey);
  const isSaved = useIsProgressSaved(survey, session);
  const hasCheckpoints = canHaveCheckpoints(survey);
  const canSwipe = useCanSwipe(survey);
  const hasDemographics = useHadRememberedDemographics();
  const hasOptions = hasCheckpoints || canSwipe || hasDemographics;

  if (!INFO_PHASES.includes(session.phase)) return null;

  return (
    <div
      className={`flex min-h-11 w-full items-center gap-2 pl-4 text-sm leading-5 text-gi-dark-gray md:pl-6 ${
        hasOptions ? "md:pr-2" : "pr-4 md:pr-6"
      }`}
    >
      {isSaved && <SurveySavedNote />}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <SurveyShortcutNote />
        {hasOptions && (
          <SurveyOptions
            hasCheckpoints={hasCheckpoints}
            canSwipe={canSwipe}
            hasDemographics={hasDemographics}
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
