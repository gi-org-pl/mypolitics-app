import { z } from "zod";

// The answer of PUT /v1/survey/:id/slugs: the quiz and its slugs as the API
// keeps them (trimmed, lower-case, in the order sent). Without a list of
// slugs the answer says nothing of them, and the slugs sent stand.
export const surveySlugsSchema = z.object({
  surveyId: z.string().optional(),
  slugs: z.array(z.string()).optional(),
});

// The refusal of PUT /v1/survey/:id/slugs that names slugs: those another
// quiz has (409) or those reserved (422), in `context.slugs`. A refusal that
// names none, or names them in a shape the app cannot read, names none.
export const surveySlugsRefusalSchema = z.object({
  context: z
    .object({ slugs: z.array(z.string()).catch([]) })
    .nullish()
    .catch(undefined),
});
