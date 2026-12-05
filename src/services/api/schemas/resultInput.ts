import { z } from "zod";

import { resultAnswerResponseSchema } from "./result";

// The body of `POST /v1/result` (`ResultInput`), as far as the result of a
// mock quiz is calculated from it. What it leaves out - the demographics - is
// not read.
export const resultInputSchema = z.object({
  surveyId: z.string().min(1),
  sessionId: z.string().min(1),
  prioritizedCategories: z.array(z.string()),
  answers: z.array(resultAnswerResponseSchema),
});

export type ResultInputRequest = z.infer<typeof resultInputSchema>;
