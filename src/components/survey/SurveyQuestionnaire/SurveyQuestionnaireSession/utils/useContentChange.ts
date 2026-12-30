import { useState } from "react";

import type { SurveySession } from "@/types/survey";

import type {
  ChangeDirection,
  ContentChange,
} from "../SurveyQuestionnaireSession.types";
import { getChangeDirection } from "./getChangeDirection";
import { getContentKey } from "./getContentKey";

interface ShownContent {
  session: SurveySession;
  probeSession?: SurveySession;
  direction?: ChangeDirection;
}

// The content on screen and the way it arrived. The direction is worked out
// once, in the render that shows the new content, against the session whose
// content was on screen before. Between two questions of the survey of a study,
// it is that survey's session that moved.
export const useContentChange = (
  session: SurveySession,
  probeSession?: SurveySession,
): ContentChange => {
  const [shown, setShown] = useState<ShownContent>({ session, probeSession });
  const contentKey = getContentKey(session, probeSession);

  if (getContentKey(shown.session, shown.probeSession) === contentKey) {
    return { contentKey, direction: shown.direction };
  }

  const direction =
    probeSession && shown.probeSession
      ? getChangeDirection(shown.probeSession, probeSession)
      : getChangeDirection(shown.session, session);

  setShown({ session, probeSession, direction });

  return { contentKey, direction };
};
