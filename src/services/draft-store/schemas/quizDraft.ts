import { z } from "zod";

import {
  QUIZ_DRAFT_ASSET_SOURCES,
  QUIZ_DRAFT_SCHEMA_VERSION,
  QUIZ_DRAFT_SOURCES,
  QUIZ_DRAFT_STATUSES,
} from "@/constants/quiz-draft";

// The quiz draft: the one document the editor, the draft store, files and the
// importer read and write. A field exists only where something generic depends
// on it - identity, order, kind and relations. Everything else is a key in
// `config` ({ key, value }) or `copies` ({ key, lang, value }), checked by the
// key tables in `@/constants/quiz-draft`, never here. This schema checks the
// shape; `readQuizDraft` checks what holds between the parts.

const ID_PATTERN = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/;
const NOT_BLANK_PATTERN = /\S/;

const id = z.string().regex(ID_PATTERN);
const key = z.string().regex(NOT_BLANK_PATTERN);
const language = z.string().min(2);
const position = z.number().int().nonnegative();
const ids = z.array(id);

export const configPairSchema = z.object({
  key,
  value: z.union([z.string(), z.number(), z.boolean()]),
});

export const copySchema = z.object({
  key,
  lang: language,
  value: z.string(),
});

const keyed = {
  config: z.array(configPairSchema),
  copies: z.array(copySchema),
};

export const orientationDraftSchema = z.object({
  id,
  kind: key,
  position,
  linkedOrientationIds: ids,
  ...keyed,
});

export const categoryDraftSchema = z.object({ id, position, ...keyed });

export const answerEffectSchema = z.object({
  orientationId: id,
  weight: z.number(),
});

export const answerDraftSchema = z.object({
  id,
  position,
  effects: z.array(answerEffectSchema),
  ...keyed,
});

export const questionDraftSchema = z.object({
  id,
  kind: key,
  position,
  categoryId: id.nullable(),
  answers: z.array(answerDraftSchema),
  ...keyed,
});

export const axisDraftSchema = z.object({
  id,
  kind: key,
  position,
  categoryId: id.nullable(),
  sides: z.object({ start: ids, end: ids }),
  ...keyed,
});

// The result module record of the results configuration, as the app already
// keeps it: one list of values, where a text holds every language.
export const resultModuleDraftSchema = z.object({
  id,
  type: key,
  position,
  column: z.enum(["start", "end"]),
  orientationIds: ids,
  axisIds: ids,
  values: z.array(
    z.object({
      key,
      value: z.union([
        z.string(),
        z.number(),
        z.record(z.string(), z.string()),
      ]),
    }),
  ),
});

export const assetSchema = z.object({
  id,
  mime: z.string().regex(NOT_BLANK_PATTERN),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  uri: z
    .string()
    .refine((uri) =>
      QUIZ_DRAFT_ASSET_SOURCES.some((prefix) => uri.startsWith(prefix)),
    ),
});

export const quizDraftSchema = z
  .object({
    schemaVersion: z.literal(QUIZ_DRAFT_SCHEMA_VERSION),
    id,
    revision: z.number().int().nonnegative(),
    status: z.enum(QUIZ_DRAFT_STATUSES),
    review: z
      .object({
        note: z.string().optional(),
        submittedAt: z.string().optional(),
      })
      .optional(),
    source: z
      .object({
        kind: z.enum(QUIZ_DRAFT_SOURCES),
        ref: z.string(),
        importedAt: z.string(),
      })
      .optional(),
    languages: z.object({
      default: language,
      supported: z.array(language).min(1),
    }),
    ...keyed,
    assets: z.array(assetSchema),
    orientations: z.array(orientationDraftSchema),
    categories: z.array(categoryDraftSchema),
    questions: z.array(questionDraftSchema),
    axes: z.array(axisDraftSchema),
    resultModules: z.array(resultModuleDraftSchema),
  })
  .refine(({ languages }) => languages.supported.includes(languages.default), {
    message: "The default language must be one of the supported languages",
    path: ["languages", "default"],
  });
