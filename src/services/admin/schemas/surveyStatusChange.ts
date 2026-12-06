import { z } from "zod";

// The answer of PUT /v1/survey/:id/status: the status the quiz is in now and
// the note the author sees (null when there is none).
export const surveyStatusChangeSchema = z
  .object({
    status: z.enum(["DRAFT", "IN_REVIEW", "APPROVED"]),
    reviewNote: z.string().nullish(),
  })
  .transform(({ status, reviewNote }) => ({
    status,
    reviewNote: reviewNote?.trim() || undefined,
  }));
