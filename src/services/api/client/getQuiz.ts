import type { ApiRequestOptions } from "@/types/api";
import type { SurveyLoadResult } from "@/types/survey";
import { toPublishedQuizLoad } from "@/utils/survey/toPublishedQuizLoad";

import { getSurvey } from "./getSurvey";

// The quiz at an address of the app: the one the API finds by it, as a slug
// or an identifier, when it is published (`toPublishedQuizLoad`).
export const getQuiz = async (
  address: string,
  language: string,
  options?: ApiRequestOptions,
): Promise<SurveyLoadResult> =>
  toPublishedQuizLoad(await getSurvey(address, language, options));
