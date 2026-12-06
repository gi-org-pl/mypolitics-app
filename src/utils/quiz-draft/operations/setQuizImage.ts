import type { QuizDraft, QuizDraftAsset } from "@/types/quiz-draft";

import { removeQuizImage } from "./removeQuizImage";
import { setConfigValue } from "./setConfigValue";

// Makes a stored image the quiz's banner or logo (`image.banner`,
// `image.logo`): the asset joins the draft's assets and the key points at
// it. The image it replaces leaves the draft with its asset.
export const setQuizImage = (
  draft: QuizDraft,
  key: string,
  asset: QuizDraftAsset,
): QuizDraft => {
  const cleared = removeQuizImage(draft, key);

  return setConfigValue(
    {
      ...cleared,
      assets: [...cleared.assets.filter(({ id }) => id !== asset.id), asset],
    },
    { entity: "quiz" },
    key,
    asset.id,
  );
};
