import { useMemo } from "react";

import type { AnswerPicker, FillScope } from "@/types/debug";
import type { Survey, SurveyAnswerEntry } from "@/types/survey";
import { fillSessionAnswers } from "@/utils/survey/debug/fillSessionAnswers";
import { setSessionEntries } from "@/utils/survey/debug/setSessionEntries";
import { bindSessionAction } from "@/utils/survey/session/bindSessionAction";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";

interface SurveyDebugActions {
  fill: (pick: AnswerPicker, scope: FillScope, count?: number) => void;
  load: (entries: readonly SurveyAnswerEntry[]) => void;
}

// The panel's own actions on the session of the quiz, bound to the same store
// the questionnaire reads, so that the questionnaire follows them at once.
export const useSurveyDebugActions = (survey: Survey): SurveyDebugActions =>
  useMemo(() => {
    const store = getSurveySessionStore(survey);

    return {
      fill: bindSessionAction(store, survey, fillSessionAnswers),
      load: bindSessionAction(store, survey, setSessionEntries),
    };
  }, [survey]);
