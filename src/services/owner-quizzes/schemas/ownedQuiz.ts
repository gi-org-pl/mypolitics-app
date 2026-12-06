import { z } from "zod";

export const ownedQuizStatusSchema = z.enum(["DRAFT", "IN_REVIEW", "APPROVED"]);

// One quiz of `GET /v1/account/me/surveys`, as far as the app reads it. The
// title comes translated into the language asked for (or the quiz's own).
export const ownedQuizSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  createdAt: z.string(),
  isPublic: z.boolean(),
  status: ownedQuizStatusSchema,
  reviewNote: z.string().nullable(),
});

// The answer to a change of status: where the quiz is now, and the note of
// the reviewer when it was returned.
export const quizStatusChangeSchema = z.object({
  status: ownedQuizStatusSchema,
  reviewNote: z.string().nullable(),
});

// The public statistics of a quiz: only the count of all results is read.
export const quizStatsSchema = z.object({
  total: z.number().int().nonnegative(),
});
