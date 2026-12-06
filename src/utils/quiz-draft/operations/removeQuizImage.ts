import type { QuizDraft } from "@/types/quiz-draft";

import { removeConfigValue } from "./removeConfigValue";

// Takes an image of the quiz away - its banner or logo (`image.banner`,
// `image.logo`) - and drops the asset from the draft when nothing else
// points at it.
export const removeQuizImage = (draft: QuizDraft, key: string): QuizDraft => {
  const assetId = draft.config.find((pair) => pair.key === key)?.value;
  const next = removeConfigValue(draft, { entity: "quiz" }, key);
  const isStillUsed = next.config.some(({ value }) => value === assetId);

  return isStillUsed
    ? next
    : { ...next, assets: next.assets.filter(({ id }) => id !== assetId) };
};
