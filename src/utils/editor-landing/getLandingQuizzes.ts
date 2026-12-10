import type { LandingQuizSpec } from "@/types/editor-landing";
import type { QuizCardEntry } from "@/types/quiz-catalogue";
import type { QuizDraft } from "@/types/quiz-draft";
import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";

import { toLandingCard } from "./toLandingCard";
import { toLandingDraft, withLandingAvatars } from "./toLandingDraft";

export interface LandingQuiz {
  spec: LandingQuizSpec;
  reply: QuizDraft; // what the editor makes of the assistant's reply
  draft: QuizDraft; // the same once its author has picked the avatars
  survey: Survey;
  card: QuizCardEntry;
}

export interface LandingQuizzes {
  quizzes: LandingQuiz[];
  lead: LandingQuiz; // the first: the results and the steps show it
  examples: QuizExample[]; // the lead quiz's example results
}

// The example quizzes of a landing page as the editor would hold them, as
// the app plays them and as their cards draw them, with the example results
// of the first one - computed the way a quiz's landing page computes its own.
export const getLandingQuizzes = (
  specs: readonly LandingQuizSpec[],
): LandingQuizzes => {
  const quizzes = specs.map((spec, index) => {
    const reply = toLandingDraft(spec, index);
    const draft = withLandingAvatars(reply, spec);
    const survey = toAppSurvey(draft, "pl");

    return { spec, reply, draft, survey, card: toLandingCard(spec, survey) };
  });
  const [lead] = quizzes;

  return {
    quizzes,
    lead,
    examples: getQuizExamples(lead.survey, lead.spec.slug),
  };
};
