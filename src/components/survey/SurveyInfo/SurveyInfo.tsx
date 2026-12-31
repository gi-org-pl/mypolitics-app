import { INFO_PHASES } from "@/constants/survey";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";

import type { SurveyInfoProps } from "./SurveyInfo.types";
import { SurveySavedNote } from "./SurveySavedNote/SurveySavedNote";
import { SurveyShortcutNote } from "./SurveyShortcutNote/SurveyShortcutNote";
import { useIsProgressSaved } from "./utils/useIsProgressSaved";

// The quiet line under the card of the questionnaire, while questions are
// asked: that the answers are saved, unless the browser does not keep them,
// and the key that shows the shortcuts. Two notes stand at its two ends; a
// single one stands in the middle. The shortcut note is not there without a
// keyboard, and below the medium breakpoint, which is why a second element
// in the line decides only from that breakpoint up.
//
// The line has a height of its own, so a note that goes moves nothing.
export const SurveyInfo = ({ survey }: SurveyInfoProps) => {
  const { session } = useSurveySession(survey);
  const isSaved = useIsProgressSaved(survey, session);

  if (!INFO_PHASES.includes(session.phase)) return null;

  return (
    <div className="flex min-h-11 w-full items-center justify-center gap-2 px-4 text-sm leading-5 text-gi-dark-gray md:has-[>:nth-child(2)]:justify-between md:px-6">
      {isSaved && <SurveySavedNote />}
      <SurveyShortcutNote />
    </div>
  );
};
