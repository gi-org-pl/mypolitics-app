import { z } from "zod";

import { SURVEY_REVIEW_STATUSES } from "@/constants/admin";

// The answer of PUT /v1/survey/:id/status: the status the quiz is in now and
// the reason the author sees (null when there is none).
export const surveyStatusChangeSchema = z
  .object({
    status: z.enum(SURVEY_REVIEW_STATUSES),
    reviewNote: z.string().nullish(),
  })
  .transform(({ status, reviewNote }) => ({
    status,
    reviewNote: reviewNote?.trim() || undefined,
  }));
