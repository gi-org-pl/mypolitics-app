import { z } from "zod";

const id = z.string().min(1);

// Only what the app reads of a project. `id` and `latestSurveyId` are always
// sent: `id` is what tells a project from any other reply, and
// `latestSurveyId` is null while the project has no survey to take. The
// number of times the project's quizzes were solved is read when it is a
// count, and left out otherwise. So are the published versions of its quiz,
// when they are not as the API types them.
export const projectResponseSchema = z.object({
  id,
  latestSurveyId: id.nullable(),
  totalSolvedSurveys: z.number().int().min(0).optional().catch(undefined),
  surveys: z
    .array(z.object({ id, createdAt: z.string() }))
    .optional()
    .catch(undefined),
});
