import { getSurvey } from "@/services/api/client/getSurvey";
import { getQuizResultCount } from "@/services/owner-quizzes/client/getQuizResultCount";
import type { QuizDraftStore } from "@/types/draft-store";
import type { MyQuiz, MyQuizPreview } from "@/types/my-quizzes";
import { SurveyLoadStatus } from "@/types/survey";

import { toPreviewFromDraft } from "./toPreviewFromDraft";
import { toPreviewFromSurvey } from "./toPreviewFromSurvey";

export interface MyQuizPreviewSources {
  store: Pick<QuizDraftStore, "load">;
  language: string;
  readSurvey?: typeof getSurvey;
  readResultCount?: typeof getQuizResultCount;
}

// What a card of the author's list draws for one quiz: a draft of this
// browser is read from the store, a quiz of the account from the API, with
// its result count when it is approved (both requests at once). Nothing when
// the quiz cannot be read - the card then keeps the plain dark picture.
// Never rejects.
export const loadMyQuizPreview = async (
  quiz: MyQuiz,
  {
    store,
    language,
    readSurvey = getSurvey,
    readResultCount = getQuizResultCount,
  }: MyQuizPreviewSources,
): Promise<MyQuizPreview | undefined> => {
  if (quiz.source === "device") {
    const loaded = await store.load(quiz.id).catch(() => undefined);

    return loaded?.ok ? toPreviewFromDraft(loaded.draft) : undefined;
  }

  const isApproved = quiz.status === "published" || quiz.status === "unlisted";
  const [survey, resultCount] = await Promise.all([
    readSurvey(quiz.id, language),
    isApproved ? readResultCount(quiz.id) : undefined,
  ]);

  if (survey.status !== SurveyLoadStatus.Ready) return undefined;

  return { ...toPreviewFromSurvey(survey.survey), resultCount };
};
