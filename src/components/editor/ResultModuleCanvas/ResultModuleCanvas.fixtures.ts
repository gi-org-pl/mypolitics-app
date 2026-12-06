import type { QuizDraftIssue } from "@/types/quiz-draft";
import type { Survey } from "@/types/survey";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz.fixtures";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

// The sample quiz of the editor, with one module of every type.
export const CANVAS_SURVEY: Survey = toAppSurvey(createReadySampleQuiz(), "pl");

// The same quiz with its axis set pointing at nothing, and the issue
// "Do uzupełnienia" has for it.
const draft = createReadySampleQuiz();
const multiAxis = draft.resultModules.find(({ type }) => type === "multi_axis");

if (multiAxis) multiAxis.axisIds = [];

export const CANVAS_SURVEY_MISSING_AXES: Survey = toAppSurvey(draft, "pl");
export const CANVAS_ISSUES_MISSING_AXES: QuizDraftIssue[] = validateQuizDraft(
  draft,
).filter(({ tab }) => tab === "results");

// Only the header.
export const CANVAS_SURVEY_HEADER_ONLY: Survey = {
  ...CANVAS_SURVEY,
  resultModules: CANVAS_SURVEY.resultModules.filter(
    ({ type }) => type === "header",
  ),
};
