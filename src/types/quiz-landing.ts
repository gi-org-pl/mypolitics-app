// Where the start of a quiz's landing page leads: its questionnaire. A quiz
// read from the API says its project, which the app cannot tell from the slug.
export interface QuizStart {
  slug: string; // the address of the questionnaire (`PATHS.survey`)
  projectId?: string;
}
