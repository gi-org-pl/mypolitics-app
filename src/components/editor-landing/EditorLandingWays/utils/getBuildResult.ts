import type { QuizDraft } from "@/types/quiz-draft";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { getExampleResult } from "@/utils/quiz-example/getExampleResult";
import { resolveResult } from "@/utils/result-modules/resolveResult";

// The result of someone who agrees with every question of the draft, by the
// app's own arithmetic: it answers to each change of the matching.
export const getBuildResult = (draft: QuizDraft) => {
  const survey = toAppSurvey(draft, draft.languages.default);

  return resolveResult(
    survey,
    getExampleResult(
      survey,
      survey.questions.map(({ id, possibleAnswers }) => ({
        questionId: id,
        answerId: possibleAnswers[0].id,
      })),
    ),
  );
};
