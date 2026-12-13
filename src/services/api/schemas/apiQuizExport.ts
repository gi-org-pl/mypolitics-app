import { z } from "zod";

// The export of a quiz the app takes from the API
// (`scripts/quiz-bundles/export-api-quizzes.mjs`): its project, its latest
// survey in each language the project supports and that survey's result
// sections, as the API sends them. Only the fields the bundle is made from
// are checked; the rest is kept in the file as it came.

const textSchema = z.string().nullable();

const exportOrientationSchema = z.object({
  id: z.string(),
  type: z.enum(["IDEOLOGY", "PARTY", "IDENTITY", "COMPASS"]),
  generalName: textSchema,
  description: textSchema,
  color: z.string().nullable(),
  logoUrl: z.string().nullable(),
  avatar: z.string().nullable(),
  explanation: textSchema,
  linkedOrientations: z.array(z.string()),
});

const exportCategorySchema = z.object({
  id: z.string(),
  name: textSchema,
  weight: z.number(),
});

const exportAnswerSchema = z.object({
  id: z.string(),
  text: textSchema,
  weight: z.number(),
  orientationIds: z.array(z.string()),
});

const exportQuestionSchema = z.object({
  id: z.string(),
  categoryId: z.string().nullable(),
  text: textSchema,
  explanation: textSchema,
  answerType: z.enum(["AGREE_OR_DISAGREE", "ONE_OF_MANY"]),
  status: z.string(),
  position: z.number(),
  possibleAnswers: z.array(exportAnswerSchema),
});

const exportAxisSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  type: z.enum(["axis", "compass_x_axis", "compass_y_axis"]),
  position: z.number(),
  positiveOrientations: z.array(z.string()),
  negativeOrientations: z.array(z.string()),
});

const exportSurveySchema = z.object({
  id: z.string(),
  title: textSchema,
  description: textSchema,
  type: z.enum(["OFFICIAL", "COMMUNITY"]),
  status: z.string(),
  isPublic: z.boolean(),
  logoUrl: z.string().nullable(),
  imageUrl: z.string().nullable(),
  averageFinishTime: z.number(),
  projectId: z.string(),
  version: z.string(),
  orientations: z.array(exportOrientationSchema),
  categories: z.array(exportCategorySchema),
  axis: z.array(exportAxisSchema),
  questions: z.array(exportQuestionSchema),
  defaultLanguage: z.string(),
  supportedLanguages: z.array(z.string()),
  tags: z.array(z.string()),
  slugs: z.array(z.string()),
});

export const apiQuizExportSchema = z.object({
  exportedFrom: z.string(),
  exportedOn: z.string(),
  project: z.object({
    id: z.string(),
    name: z.string(),
    type: z.enum(["OFFICIAL", "COMMUNITY"]),
    latestSurveyId: z.string(),
    surveys: z.array(z.object({ id: z.string(), version: z.string() })),
    defaultLanguage: z.string(),
    supportedLanguages: z.array(z.string()).min(1),
  }),
  surveys: z.record(z.string(), exportSurveySchema),
  resultSections: z.record(z.string(), z.array(z.unknown())),
});

export type ApiQuizExport = z.infer<typeof apiQuizExportSchema>;
export type ApiQuizExportSurvey = z.infer<typeof exportSurveySchema>;
