import { z } from "zod";

import { ownedQuizStatusSchema } from "@/services/owner-quizzes/schemas/ownedQuiz";

// A survey of the account as `GET /v1/survey/{id}` answers it, as far as the
// editor checks it: its review status, and every other field kept as it
// came, for the fingerprint of its content (`toCopyFingerprint`).
export const surveyCopySchema = z
  .object({ status: ownedQuizStatusSchema })
  .catchall(z.unknown());

// The answers of the same survey, in the order the API returns them.
export const surveyCopyAnswersSchema = z.object({
  questions: z.array(
    z.object({
      id: z.string(),
      possibleAnswers: z.array(
        z.object({ text: z.string().trim(), type: z.string().nullish() }),
      ),
    }),
  ),
});
