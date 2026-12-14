import type { AxiosInstance } from "axios";

import {
  PUBLICATION_STATUSES_BY_API_STATUS,
  SURVEY_WRITE_ENDPOINTS,
} from "@/constants/draft-store";
import { surveyCopySchema } from "@/services/draft-store/schemas/surveyCopy";
import type { CopyState } from "@/types/survey-publish";

import { toCopyFingerprint } from "./toCopyFingerprint";

// What the account holds of a copy now: the survey and its result sections,
// read in the survey's default language, as the fingerprint of their
// content, and the survey's review status. Rejects when either cannot be
// read.
export const readCopyState = async (
  http: AxiosInstance,
  surveyId: string,
): Promise<CopyState> => {
  const [survey, sections] = await Promise.all([
    http.get<unknown>(SURVEY_WRITE_ENDPOINTS.survey(surveyId)),
    http.get<unknown>(SURVEY_WRITE_ENDPOINTS.sections(surveyId)),
  ]);
  const copy = surveyCopySchema.parse(survey.data);

  return {
    status: PUBLICATION_STATUSES_BY_API_STATUS[copy.status],
    fingerprint: toCopyFingerprint(copy, sections.data),
  };
};
