import { type SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

// Whether a quiz is available in the app. Decided by the owner on 2026-12-05
// (quiz landing epic #454): a quiz is migrated when its identifier works - its
// data is read - and it has result modules, from the API or from the app's own
// list. A quiz that is not found is not migrated either. While the quiz is
// loading, or its reading failed, nothing can be told yet: undefined.
export const isQuizMigrated = (load: SurveyLoadState): boolean | undefined => {
  switch (load.status) {
    case SurveyLoadStatus.Ready:
      return load.survey.resultModules.length > 0;
    case SurveyLoadStatus.NotFound:
      return false;
    default:
      return undefined;
  }
};
