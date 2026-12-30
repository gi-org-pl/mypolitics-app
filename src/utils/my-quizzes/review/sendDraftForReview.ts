import type { DraftStoreError, QuizDraftStore } from "@/types/draft-store";
import type {
  MyQuizFailureReason,
  MyQuizTaskOutcome,
} from "@/types/my-quizzes";
import { isReadyToSend } from "@/utils/quiz-draft/validation/isReadyToSend";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

const REASONS: Partial<Record<DraftStoreError, MyQuizFailureReason>> = {
  "signed-out": "signed-out",
  "not-ready": "not-ready",
  "in-use": "in-use",
  "unsupported-language": "unsupported-language",
  "account-conflict": "changed-elsewhere",
};

// Sends a draft of this browser for review as it is stored now. The list may
// show an older state: a draft that waits for review already, sent from
// another tab, counts as sent, and one that lost its readiness is refused
// here, before anything reaches the account.
export const sendDraftForReview = async (
  store: Pick<QuizDraftStore, "load" | "requestReview">,
  draftId: string,
): Promise<MyQuizTaskOutcome> => {
  const loaded = await store.load(draftId).catch(() => undefined);

  if (!loaded?.ok) return false;

  const { draft } = loaded;

  if (draft.status === "in_review") return true;
  if (!isReadyToSend(validateQuizDraft(draft))) return "not-ready";

  const sent = await store
    .requestReview(draftId, draft.revision)
    .catch(() => undefined);

  if (!sent) return false;

  return sent.ok || sent.error === "in-review"
    ? true
    : (REASONS[sent.error] ?? false);
};
