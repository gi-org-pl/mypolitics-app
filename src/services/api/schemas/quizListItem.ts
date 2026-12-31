import { z } from "zod";

import { QUIZ_SCORE_MAX_RATING } from "@/constants/quiz-score";
import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

const text = trimmedTextSchema.optional().catch(undefined);
const count = z.number().int().min(0).optional().catch(undefined);
const list = z.array(z.unknown()).optional().catch(undefined);

// A quiz as the list of quizzes sends it (`GET /v1/survey`). The list leaves
// out the time the quiz takes, the day it was made and the type and the
// colour of its orientations, which only the quiz itself has
// (`GET /v1/survey/{id}`, under the same names): `createdAt` tells the two
// apart, null in the quiz itself when the day is not known. The API does not
// count the completion rate and the average rating of the project yet; both
// are read as soon as it does.
export const quizListItemSchema = z.object({
  id: trimmedTextSchema,
  title: trimmedTextSchema,
  description: text,
  questionCount: count,
  tags: list,
  slugs: list,
  project: z
    .object({
      id: trimmedTextSchema,
      totalSolvedSurveys: count,
      completionRate: z.number().min(0).max(1).optional().catch(undefined),
      averageRating: z
        .number()
        .min(0)
        .max(QUIZ_SCORE_MAX_RATING)
        .optional()
        .catch(undefined),
    })
    .optional()
    .catch(undefined),
  orientations: list,
  logoUrl: text,
  resultKinds: z
    .array(z.enum(["identity", "ideology", "party", "candidate"]))
    .optional()
    .catch(undefined),
  averageFinishTime: z.number().min(0).optional().catch(undefined),
  createdAt: z.string().nullable().optional().catch(undefined),
});

// What a quiz itself adds to its item of the list.
export const quizListDetailsSchema = quizListItemSchema.pick({
  orientations: true,
  logoUrl: true,
  resultKinds: true,
  averageFinishTime: true,
  createdAt: true,
});

export type QuizListItem = z.infer<typeof quizListItemSchema>;
export type QuizListDetails = z.infer<typeof quizListDetailsSchema>;
