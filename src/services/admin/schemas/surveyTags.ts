import { z } from "zod";

// The answer of PUT /v1/survey/:id/tags: the quiz and its tags as the API
// keeps them (trimmed, lower-case). Without a list of tags the answer says
// nothing of them, and the tags sent stand.
export const surveyTagsSchema = z.object({
  surveyId: z.string().optional(),
  tags: z.array(z.string()).optional(),
});
