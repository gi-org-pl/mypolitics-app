import { z } from "zod";

import { AVATAR_STRING_MAX_LENGTH } from "@/constants/avatar/avatarRegistry";

// The upload bundle of a quiz: every body the API takes to create the quiz,
// in its order - the project (`POST /v1/project`), the survey
// (`POST /v1/survey`), its axes (`POST /v1/survey/{id}/axis`, one each) and
// its result sections (`POST /v1/survey/{id}/result-sections`, one each).
// The mocks of whole quizzes are kept as bundles, so that a quiz can later be
// sent to the API as it is; the mock serves what the API would send back.
//
// The schemas hold what the API checks on create: no field it does not take,
// a text in at least one of its languages and never empty, a UUID v4 for
// every identifier the bundle sets, a positive weight for an answer, and
// references inside the quiz only. The survey and the project get their
// identifiers from the API, so the bundle has none for them; the survey's
// project is set when it is sent.

const API_LANGUAGES = ["pl", "en", "ru", "ua"] as const;

const idSchema = z
  .string()
  .regex(/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/);

const textSchema = z.string().refine((text) => text.trim() !== "");

const languageSchema = z.enum(API_LANGUAGES);

// A text in each language it is written in, Polish first.
export const bundleTextSchema = z
  .partialRecord(languageSchema, textSchema)
  .refine((text) => Object.keys(text).length > 0);

export const bundleProjectSchema = z.strictObject({
  name: bundleTextSchema,
  defaultLanguage: languageSchema,
  supportedLanguages: z.array(languageSchema).min(1),
});

export const bundleOrientationSchema = z.strictObject({
  id: idSchema,
  type: z.enum([
    "IDEOLOGY",
    "PARTY",
    "IDENTITY",
    "COMPASS",
    "PERSON",
    "VALUE",
    "STYLE",
    "PLACE",
    "OTHER",
  ]),
  generalName: bundleTextSchema,
  description: bundleTextSchema,
  color: textSchema,
  logoUrl: z.string().nullable(),
  // The avatar string (`src/constants/avatar/avatarRegistry.ts`), drawn over
  // the image; only an orientation that has one carries it.
  avatar: z.string().min(1).max(AVATAR_STRING_MAX_LENGTH).optional(),
  explanation: bundleTextSchema.nullable(),
  longDescription: bundleTextSchema.optional(),
  slogan: bundleTextSchema.optional(),
  website: z.url({ protocol: /^https$/ }).optional(),
  isHidden: z.boolean().optional(),
  isOfficial: z.boolean().optional(),
  linkedOrientations: z.array(idSchema),
});

export const bundleCategorySchema = z.strictObject({
  id: idSchema,
  name: bundleTextSchema,
  weight: z.number(),
  isHidden: z.boolean().optional(),
});

// The API gives an answer its identifier.
export const bundleAnswerSchema = z.strictObject({
  text: bundleTextSchema,
  type: z
    .enum([
      "STRONGLY_AGREE",
      "AGREE",
      "DISAGREE",
      "STRONGLY_DISAGREE",
      "CUSTOM",
    ])
    .optional(),
  weight: z.number().positive(),
  orientationIds: z.array(idSchema),
});

export const bundleQuestionSchema = z.strictObject({
  id: idSchema,
  categoryId: idSchema.nullable(),
  text: bundleTextSchema,
  explanation: bundleTextSchema.nullable(),
  answerType: z.enum(["AGREE_OR_DISAGREE", "ONE_OF_MANY"]),
  possibleAnswers: z.array(bundleAnswerSchema).min(1),
});

export const bundleSurveySchema = z
  .strictObject({
    title: bundleTextSchema,
    description: bundleTextSchema,
    type: z.enum(["OFFICIAL", "COMMUNITY"]),
    isPublic: z.boolean(),
    logoUrl: z.string().nullable(),
    imageUrl: z.string().nullable(),
    averageFinishTime: z.number().int().nonnegative(),
    categories: z.array(bundleCategorySchema),
    orientations: z.array(bundleOrientationSchema),
    questions: z.array(bundleQuestionSchema),
    supportedLanguages: z.array(languageSchema).min(1),
    defaultLanguage: languageSchema,
  })
  // The API refuses a survey with one category, and a question that points
  // at a category or an orientation the survey does not have.
  .refine(({ categories }) => categories.length !== 1, {
    message: "The API refuses a survey with one category",
  })
  .refine(({ categories, orientations, questions }) => {
    const categoryIds = new Set(categories.map(({ id }) => id));
    const orientationIds = new Set(orientations.map(({ id }) => id));

    return questions.every(
      ({ categoryId, possibleAnswers }) =>
        (categoryId === null || categoryIds.has(categoryId)) &&
        possibleAnswers.every((answer) =>
          answer.orientationIds.every((id) => orientationIds.has(id)),
        ),
    );
  }, "A question points at a category or an orientation the survey does not have");

// The API takes an axis's own identifier (gi-org-pl/mypolitics-survey-producer-api#488),
// so the result sections can point at it. Its name is a text in each
// language, or, as the bundles of the old site's quizzes hold it, one text of
// the default language.
export const bundleAxisSchema = z.strictObject({
  id: idSchema,
  name: z.union([textSchema, bundleTextSchema]),
  description: textSchema,
  type: z.enum(["axis", "compass_x_axis", "compass_y_axis"]),
  categoryId: idSchema.optional(),
  isMain: z.boolean().optional(),
  positiveOrientations: z.array(idSchema).min(1),
  negativeOrientations: z.array(idSchema).min(1),
});

// The API gives a section its identifier, and checks its keys and values by
// its type (the app's own lists are checked against those rules in
// `src/constants/result-modules.test.ts`).
export const bundleResultSectionSchema = z.strictObject({
  type: z.string().min(1),
  position: z.number().int().nonnegative(),
  column: z.string().min(1).optional(),
  orientationIds: z.array(idSchema).optional(),
  axisIds: z.array(idSchema).optional(),
  config: z
    .array(
      z.strictObject({
        key: z.string().min(1),
        value: z.union([textSchema, z.number()]),
      }),
    )
    .optional(),
  copies: z
    .array(z.strictObject({ key: z.string().min(1), value: bundleTextSchema }))
    .optional(),
});

// The axes and the sections point only at orientations and axes of the quiz.
export const quizBundleSchema = z
  .strictObject({
    project: bundleProjectSchema,
    survey: bundleSurveySchema,
    axes: z.array(bundleAxisSchema),
    resultSections: z.array(bundleResultSectionSchema),
    // The quiz's tags, as the API stores them (`PUT /v1/survey/{id}/tags`,
    // sent after the survey is created): its topics, then its special and
    // funding tags.
    tags: z.array(z.string()),
  })
  .refine(({ survey, axes, resultSections }) => {
    const orientationIds = new Set(survey.orientations.map(({ id }) => id));
    const axisIds = new Set(axes.map(({ id }) => id));

    return (
      axes.every((axis) =>
        [...axis.positiveOrientations, ...axis.negativeOrientations].every(
          (id) => orientationIds.has(id),
        ),
      ) &&
      resultSections.every(
        (section) =>
          (section.orientationIds ?? []).every((id) =>
            orientationIds.has(id),
          ) && (section.axisIds ?? []).every((id) => axisIds.has(id)),
      )
    );
  }, "An axis or a section points at an orientation or an axis the quiz does not have");

export type BundleText = z.infer<typeof bundleTextSchema>;
export type BundleProject = z.infer<typeof bundleProjectSchema>;
export type BundleOrientation = z.infer<typeof bundleOrientationSchema>;
export type BundleCategory = z.infer<typeof bundleCategorySchema>;
export type BundleAnswer = z.infer<typeof bundleAnswerSchema>;
export type BundleQuestion = z.infer<typeof bundleQuestionSchema>;
export type BundleSurvey = z.infer<typeof bundleSurveySchema>;
export type BundleAxis = z.infer<typeof bundleAxisSchema>;
export type BundleResultSection = z.infer<typeof bundleResultSectionSchema>;
export type QuizBundle = z.infer<typeof quizBundleSchema>;
