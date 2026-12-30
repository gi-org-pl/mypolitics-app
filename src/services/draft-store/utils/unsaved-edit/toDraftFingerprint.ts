import type { QuizDraft } from "@/types/quiz-draft";
import { toStableJson } from "@/utils/object/toStableJson";
import { getFnv1aHash } from "@/utils/text/getFnv1aHash";

// What an author can change in a draft, as a short text that changes whenever
// it does. The revision and the status are the store's.
export const toDraftFingerprint = (draft: QuizDraft): string => {
  const text = toStableJson({
    ...draft,
    revision: undefined,
    status: undefined,
  });

  return `${getFnv1aHash(text).toString(36)}-${text.length.toString(36)}`;
};
