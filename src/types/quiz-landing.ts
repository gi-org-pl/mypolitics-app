// Where the start of a quiz's landing page leads: the questionnaire of a
// migrated quiz in this app, or the quiz in the legacy app.
export type QuizStart =
  | { type: "survey"; slug: string }
  | { type: "legacy"; url: string };
