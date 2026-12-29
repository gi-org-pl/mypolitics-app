import {
  type SurveyLoadResult,
  type SurveyLoadState,
  SurveyLoadStatus,
} from "@/types/survey";

const PUBLISHED_STATUS = "PUBLISHED";

// A quiz of the community as its public page may show it: only a published
// one. The API reads a quiz by its identifier in any status, so a draft, a
// quiz in review, a removed one or an older version is not found here. A
// reply without a status (an API from before it sent one) is shown.
export const toPublishedQuizLoad = <Load extends SurveyLoadState>(
  load: Load,
): Load | SurveyLoadResult =>
  load.status === SurveyLoadStatus.Ready &&
  load.survey.status !== undefined &&
  load.survey.status !== PUBLISHED_STATUS
    ? { status: SurveyLoadStatus.NotFound }
    : load;
