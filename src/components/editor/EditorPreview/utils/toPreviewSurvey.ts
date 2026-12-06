import type { QuizDraft } from "@/types/quiz-draft";
import type { Survey } from "@/types/survey";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";

// The draft as the quiz "Wypróbuj" runs: the app's quiz in the default
// language, without the questions that have no text in it - a draft with
// items left to do opens anyway, and a question with nothing to read is
// skipped.
export const toPreviewSurvey = (draft: QuizDraft): Survey => {
  const survey = toAppSurvey(draft, draft.languages.default);

  return {
    ...survey,
    questions: survey.questions.filter(({ text }) => text.trim() !== ""),
  };
};
