// Where the start of a quiz's landing page leads: the questionnaire of a
// migrated quiz in this app, or the quiz in the legacy app. A quiz read from
// the API says its project, which the app cannot tell from the slug.
export type QuizStart =
  | { type: "survey"; slug: string; projectId?: string }
  | { type: "legacy"; url: string };
