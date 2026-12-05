import { type SurveyLoadState, SurveyLoadStatus } from "@/types/survey";

// Whether a quiz is available in this app (#454, the owner's rule): its data
// was read and it has result modules, from the API or from the app's own
// list. A quiz that is still loading is not decided yet; the caller keeps its
// loading state until the load ends.
export const isQuizMigrated = (load: SurveyLoadState): boolean =>
  load.status === SurveyLoadStatus.Ready &&
  load.survey.resultModules.length > 0;
