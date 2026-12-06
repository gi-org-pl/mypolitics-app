import { useCallback, useMemo, useState } from "react";

import type { QuizDraft } from "@/types/quiz-draft";
import type { LocalResult, Survey, SurveySessionStore } from "@/types/survey";
import { getLocalResult } from "@/utils/survey/result/getLocalResult";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";

import { toPreviewSurvey } from "./toPreviewSurvey";

interface PreviewRunState {
  key: number; // a new questionnaire for every run
  store: SurveySessionStore;
  result?: LocalResult; // present once the run is finished
}

export interface PreviewRun extends PreviewRunState {
  survey: Survey;
  restart: () => void; // "Od początku": a new run, nothing carried over
  finish: () => void; // the result of the answers given so far
}

// The runs of "Wypróbuj". Each run has a session of its own in memory; it
// finishes when the questionnaire leaves for the result or when the author
// asks for the result early, and the result is calculated then, from what
// the session holds at that moment.
export const usePreviewRun = (draft: QuizDraft): PreviewRun => {
  const survey = useMemo(() => toPreviewSurvey(draft), [draft]);
  const [state, setState] = useState<PreviewRunState>(() => ({
    key: 0,
    store: createLocalSessionStore(survey),
  }));

  const restart = useCallback(() => {
    setState(({ key }) => ({
      key: key + 1,
      store: createLocalSessionStore(survey),
    }));
  }, [survey]);

  const finish = useCallback(() => {
    setState((current) =>
      current.result
        ? current
        : {
            ...current,
            result: getLocalResult(survey, current.store.getState()),
          },
    );
  }, [survey]);

  return { ...state, survey, restart, finish };
};
