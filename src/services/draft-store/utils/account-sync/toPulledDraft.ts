import type { QuizDraft } from "@/types/quiz-draft";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";

// The quiz's images that a creator's copy never takes to the account: they
// stay in the browser that has them.
const DEVICE_IMAGE_KEYS = ["image.logo", "image.banner"] as const;

const readImage = (draft: QuizDraft, key: string) => {
  const assetId = readConfig("quiz", draft.config, key);

  return draft.assets.find(({ id }) => id === assetId);
};

// The draft stored here, with the content of the account's copy read back:
// the draft keeps its id, its revision, where it came from and the note of
// its review, and a logo or a banner the copy has none of.
export const toPulledDraft = (
  stored: QuizDraft,
  read: QuizDraft,
): QuizDraft => {
  const { source: _source, review: _review, ...content } = read;

  return DEVICE_IMAGE_KEYS.reduce(
    (draft, key) => {
      const image = readImage(stored, key);

      return image && !readImage(read, key)
        ? setQuizImage(draft, key, image)
        : draft;
    },
    {
      ...content,
      id: stored.id,
      revision: stored.revision,
      status: stored.status,
      ...(stored.source && { source: stored.source }),
      ...(stored.review && { review: stored.review }),
    },
  );
};
