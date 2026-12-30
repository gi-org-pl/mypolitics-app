// Where the start of a quiz's landing page leads: its questionnaire.
export interface QuizStart {
  slug: string; // the address of the questionnaire (`PATHS.survey`)
  projectId?: string; // whose stored progress makes the start say to continue
}
