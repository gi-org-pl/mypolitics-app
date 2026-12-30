import { z } from "zod";

import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

const text = trimmedTextSchema.optional().catch(undefined);
const count = z.number().int().min(0).optional().catch(undefined);
const list = z.array(z.unknown()).optional().catch(undefined);

// A quiz as the list of quizzes sends it (`GET /v1/survey`). The list leaves
// out the time the quiz takes, the day it was made and the type and the
// colour of its orientations, which only the quiz itself has
// (`GET /v1/survey/{id}`, under the same names): `createdAt` tells the two
// apart, null in the quiz itself when the day is not known.
export const quizListItemSchema = z.object({
  id: trimmedTextSchema,
  title: trimmedTextSchema,
  description: text,
  questionCount: count,
  tags: list,
  slugs: list,
  project: z
    .object({ id: trimmedTextSchema, totalSolvedSurveys: count })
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
