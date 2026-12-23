import { z } from "zod";

import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

import { packedTextSchema } from "./packedText";

const id = z.string().min(1);
const reference = z.string().optional().catch(undefined);
const text = trimmedTextSchema.optional().catch(undefined);
const mark = z.boolean().optional().catch(undefined);
const number = z.number().optional().catch(undefined);
const list = z.array(z.unknown()).optional().catch(undefined);

export const questionAnswerTypeResponseSchema = z.enum([
  "AGREE_OR_DISAGREE",
  "ONE_OF_MANY",
]);

const packedCategoryNameResponseSchema = z.object({
  name: text,
  isHidden: mark,
});

const packedAxisNameResponseSchema = z.object({
  name: text,
  category: text,
  isMain: mark,
});

export const possibleAnswerTypeResponseSchema = z.enum([
  "STRONGLY_AGREE",
  "AGREE",
  "DISAGREE",
  "STRONGLY_DISAGREE",
  "CUSTOM",
]);

// A quiz published before packs the hidden mark of a category, and the
// category and lead mark of an axis, into the name as JSON; the fields of
// their own come first.
export const categoryResponseSchema = z.object({
  id,
  name: packedTextSchema(packedCategoryNameResponseSchema),
  weight: number,
  isHidden: mark,
});

export const axisResponseSchema = z.object({
  id,
  name: packedTextSchema(packedAxisNameResponseSchema),
  type: text,
  description: packedTextSchema(z.object({})), // an empty object is no description
  positiveOrientations: list,
  negativeOrientations: list,
  categoryId: reference,
  isMain: mark,
});

export const possibleAnswerResponseSchema = z.object({
  id,
  text: trimmedTextSchema,
  type: possibleAnswerTypeResponseSchema.optional().catch(undefined),
  weight: number,
  orientationIds: list,
});

// A question that can be asked: one whose status is anything but LIVE or
// absent does not pass, and neither does one without a statement.
export const questionResponseSchema = z.object({
  id,
  categoryId: reference,
  text: trimmedTextSchema,
  explanation: text,
  answerType: questionAnswerTypeResponseSchema.optional().catch(undefined),
  status: z.literal("LIVE").nullish(),
  possibleAnswers: list,
});

// An author of a survey: one with no name is left out.
export const authorResponseSchema = z.object({
  id,
  name: trimmedTextSchema,
  imageUrl: text,
  description: text,
});

// The lists are left as sent: each is read item by item, so that one bad item
// never costs the quiz its others.
export const surveyResponseSchema = z.object({
  slugs: list,
  status: text,
  createdAt: text,
  title: text,
  description: text,
  logoUrl: text,
  imageUrl: text,
  type: text,
  averageFinishTime: z.number().min(0).optional().catch(undefined),
  algorithm: text,
  projectId: text,
  defaultLanguage: text,
  supportedLanguages: list,
  orientations: z.unknown().optional(),
  categories: list,
  axis: list,
  questions: z.array(z.unknown()),
  authors: list,
  tags: list,
});

export type CategoryResponse = z.infer<typeof categoryResponseSchema>;
export type AxisResponse = z.infer<typeof axisResponseSchema>;
export type QuestionResponse = z.infer<typeof questionResponseSchema>;
export type QuestionAnswerTypeResponse = z.infer<
  typeof questionAnswerTypeResponseSchema
>;
export type PossibleAnswerTypeResponse = z.infer<
  typeof possibleAnswerTypeResponseSchema
>;
