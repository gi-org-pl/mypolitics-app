import { z } from "zod";

// The review statuses of the API (mypolitics-survey-producer-api #523): the
// author moves a quiz between DRAFT and READY_FOR_REVIEW (and sends it again
// from BACK_FOR_FIXES); a reviewer publishes, sends back, rejects or removes
// it; a published quiz is retired (NEWER_VERSION_PUBLISHED) when its new
// version is published. REJECTED and REMOVED are final.
export const ownedQuizStatusSchema = z.enum([
  "DRAFT",
  "READY_FOR_REVIEW",
  "BACK_FOR_FIXES",
  "PUBLISHED",
  "NEWER_VERSION_PUBLISHED",
  "REJECTED",
  "REMOVED",
]);

// One quiz of `GET /v1/account/me/surveys`, as far as the app reads it. The
// title comes translated into the language asked for (or the quiz's own).
// Its slugs, the main one first, are left out when they are not a list of
// texts; so is the version it was made from when it is not a text.
export const ownedQuizSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  createdAt: z.string(),
  isPublic: z.boolean(),
  status: ownedQuizStatusSchema,
  reviewNote: z.string().nullable(),
  previousVersionId: z.string().min(1).nullish().catch(undefined),
  slugs: z.array(z.string()).optional().catch(undefined),
});

// The answer to a change of status: where the quiz is now, and the note of
// the reviewer when it was sent back, rejected or removed.
export const quizStatusChangeSchema = z.object({
  status: ownedQuizStatusSchema,
  reviewNote: z.string().nullable(),
});

// The refusal of a send for review (422): everything that keeps the quiz
// from review, each as the API's code (`SurveyReviewProblemCode`) and the
// path of the field in the survey, which names list items by their API id
// (`questions.<id>.text.pl`). A code is read as any text, so a code added to
// the API later still reads as a problem.
export const surveyNotReadySchema = z.object({
  context: z.object({
    problems: z.array(z.object({ code: z.string().min(1), path: z.string() })),
  }),
});

// The answer to starting a new version of a published quiz: the new draft
// (only its id is read), or - refused because one is already in progress or
// published - the id of that version.
export const newVersionSchema = z.object({ id: z.string().min(1) });

export const newVersionConflictSchema = z.object({
  context: z.object({ newVersionId: z.string().min(1) }),
});

// The public statistics of a quiz: only the count of all results is read.
export const quizStatsSchema = z.object({
  total: z.number().int().nonnegative(),
});
