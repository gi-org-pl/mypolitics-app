import { z } from "zod";

// The files a quiz of the old site is mocked from, as the app gets them: the
// export of quiz-conversion-bot and the effects of its questions read from
// the old GraphQL API. Both are checked when a mock quiz is loaded, so a file
// that does not fit fails its quiz and nothing else.

// A Mongo identifier of the old site, or the UUID some of its newer records
// (the axes of a compass) already have.
export const legacyIdSchema = z
  .string()
  .regex(
    /^(?:[\da-f]{24}|[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12})$/i,
  );

// A text in every language of the old site, each null when not written. Only
// Polish is read. A plain text is taken as Polish.
export const legacyTextSchema = z
  .union([z.string(), z.object({ pl: z.string().nullish() })])
  .nullish();

const legacyReferenceSchema = z.object({ id: legacyIdSchema });

// The type of an orientation as the API has it; the old site's quizzes hold
// ideologies, and a type the API does not know is read as one.
export const legacyOrientationTypeSchema = z
  .enum(["IDEOLOGY", "PARTY", "IDENTITY", "COMPASS"])
  .catch("IDEOLOGY");

export const legacyOrientationSchema = z.object({
  id: legacyIdSchema,
  type: legacyOrientationTypeSchema,
  color: z.string().nullish(),
  logoUrl: z.string().nullish(),
  generalName: legacyTextSchema,
  description: legacyTextSchema,
  explanation: legacyTextSchema,
  linkedOrientations: z.array(legacyIdSchema).nullish(),
});

export const legacyTraitSchema = z.object({
  id: legacyIdSchema,
  color: z.string().nullish(),
  logoUrl: z.string().nullish(),
  name: legacyTextSchema,
  description: legacyTextSchema,
});

export const legacyCategorySchema = z.object({
  id: legacyIdSchema,
  name: legacyTextSchema,
  weight: z.number().nullish(),
});

// One orientation on either side: `positiveOrientations` is the pole the old
// site drew on the left.
export const legacyAxisSchema = z.object({
  id: legacyIdSchema,
  name: legacyTextSchema,
  type: z.string().nullish(),
  description: legacyTextSchema,
  positiveOrientations: legacyIdSchema,
  negativeOrientations: legacyIdSchema,
});

// An answer of the author's own: the bot gives it no identifier.
export const legacyCustomAnswerSchema = z.object({
  text: legacyTextSchema,
  weight: z.number().nullish(),
  orientationIds: z.array(legacyIdSchema).nullish(),
});

// `FOR_AND_AGAINST` is the scale only, `CUSTOM_ONLY` the author's answers
// only, `ALL` both.
export const legacyAnswerTypeSchema = z.enum([
  "FOR_AND_AGAINST",
  "CUSTOM_ONLY",
  "ALL",
]);

export const legacyQuestionSchema = z.object({
  id: legacyIdSchema,
  categoryId: z.string().nullish(),
  text: legacyTextSchema,
  explanation: legacyTextSchema,
  answerType: legacyAnswerTypeSchema,
  possibleAnswers: z.array(legacyCustomAnswerSchema).nullish(),
});

// The mock serves Polish only, so a quiz has to be written in it.
export const legacyQuizSchema = z.object({
  id: legacyIdSchema,
  title: legacyTextSchema,
  description: legacyTextSchema,
  createdAt: z.string().nullish(),
  type: z.string().nullish(),
  isPublic: z.boolean().nullish(),
  logoUrl: z.string().nullish(),
  imageUrl: z.string().nullish(),
  averageFinishTime: z.number().nullish(),
  version: z.string().nullish(),
  supportedLanguages: z
    .array(z.string())
    .refine((languages) => languages.includes("POLISH")),
  orientations: z.array(legacyOrientationSchema),
  traits: z.array(legacyTraitSchema).nullish(),
  categories: z.array(legacyCategorySchema).nullish(),
  axes: z.array(legacyAxisSchema).nullish(),
  questions: z.array(legacyQuestionSchema),
});

// The orientations an answer on one side of the scale feeds.
export const legacyEffectSideSchema = z.object({
  ideologies: z.array(legacyReferenceSchema).nullish(),
  parties: z.array(legacyReferenceSchema).nullish(),
});

// The effects of a question: the orientations agreeing and disagreeing feed,
// and those each of the author's own answers feeds, in the order of the
// answers (quiz-conversion-bot exports the answers, not what they feed).
export const legacyQuestionEffectsSchema = z.object({
  id: legacyIdSchema,
  effects: z.object({
    type: z.string().nullish(),
    agree: legacyEffectSideSchema,
    disagree: legacyEffectSideSchema,
    custom: z.array(legacyEffectSideSchema).nullish(),
  }),
});

export const legacyPartySchema = z.object({
  id: legacyIdSchema,
  name: z.string(),
  color: z.string().nullish(),
  logoUrl: z.string().nullish(),
});

export const legacyEffectsSchema = z.object({
  parties: z.array(legacyPartySchema).nullish(),
  questions: z.array(legacyQuestionEffectsSchema),
});

export type LegacyText = z.infer<typeof legacyTextSchema>;
export type LegacyOrientation = z.infer<typeof legacyOrientationSchema>;
export type LegacyTrait = z.infer<typeof legacyTraitSchema>;
export type LegacyCategory = z.infer<typeof legacyCategorySchema>;
export type LegacyAxis = z.infer<typeof legacyAxisSchema>;
export type LegacyCustomAnswer = z.infer<typeof legacyCustomAnswerSchema>;
export type LegacyQuestion = z.infer<typeof legacyQuestionSchema>;
export type LegacyQuiz = z.infer<typeof legacyQuizSchema>;
export type LegacyEffectSide = z.infer<typeof legacyEffectSideSchema>;
export type LegacyQuestionEffects = z.infer<
  typeof legacyQuestionEffectsSchema
>["effects"];
export type LegacyParty = z.infer<typeof legacyPartySchema>;
export type LegacyEffects = z.infer<typeof legacyEffectsSchema>;
