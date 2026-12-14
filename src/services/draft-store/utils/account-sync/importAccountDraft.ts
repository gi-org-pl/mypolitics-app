import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import type { QuizDraftStore } from "@/types/draft-store";
import type { MyQuiz } from "@/types/my-quizzes";

import { getSurveyDraft } from "./getSurveyDraft";

// A draft of the account - one its owner can still change, a draft or one
// sent back - as this browser's draft of that very survey: read from the
// API, also when it is incomplete, and linked to it (`createLinked`), so
// the account keeps getting its changes and nothing is copied. A survey
// sent back keeps the reviewer's note. The draft this browser has of it
// already opens as it is. Nothing when it cannot be read or linked.
export const importAccountDraft = async (
  quiz: Pick<MyQuiz, "id" | "reviewNote">,
  store: Pick<QuizDraftStore, "load" | "createLinked">,
  read: typeof getSurveyDraft = getSurveyDraft,
): Promise<string | undefined> => {
  const existing = await store.load(quiz.id).catch(() => undefined);

  if (existing?.ok) return existing.draft.id;
  if (!store.createLinked) return undefined;

  const copy = await readSurveyFromApi(quiz.id, read);

  if (!copy.ok) return undefined;

  const draft = quiz.reviewNote
    ? { ...copy.draft, review: { note: quiz.reviewNote } }
    : copy.draft;
  const created = await store.createLinked(draft, quiz.id);

  return created.ok ? draft.id : undefined;
};
