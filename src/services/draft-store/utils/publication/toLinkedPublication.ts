import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import type { QuizDraft } from "@/types/quiz-draft";
import type { PublicationLink } from "@/types/survey-publish";

const toSameIds = (items: readonly { id: string }[]): Record<string, string> =>
  Object.fromEntries(items.map(({ id }) => [id, id]));

// The link of a draft read from a survey of the account that its owner can
// still edit (a new version of a published quiz): the survey is the draft's
// copy, its parts keep the API's ids (the import keeps them), and what the
// API holds is what the draft would send now - so the next send changes
// only what the author changed, in that survey. It is written with the
// fields every API version takes; the first send adds what the API in use
// takes beyond them. Nothing for a draft the API could not hold (a language
// it does not have).
export const toLinkedPublication = (
  draft: QuizDraft,
  surveyId: string,
): PublicationLink | undefined => {
  const built = toSurveyPayload(draft, NO_SURVEY_API_FEATURES);

  if (!built.ok) return undefined;

  return {
    draftId: draft.id,
    surveyId,
    status: "draft",
    isPublic: false,
    sent: built.payload,
    ids: toSameIds([...draft.categories, ...draft.orientations, ...draft.axes]),
    questionIds: toSameIds(draft.questions),
    sectionIds: toSameIds(draft.resultModules),
    orphanedSurveyIds: [],
  };
};
