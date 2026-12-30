import type { ReadDraftFile } from "@/types/draft-file";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

import { remapAssets } from "./remapAssets";

// Puts the images of a read draft file in the store, owned by the draft of
// the given id, and answers the file's document naming them by the ids they
// got there.
export const storeFileImages = async (
  { draft, images }: ReadDraftFile,
  store: Pick<QuizDraftStore, "putAsset">,
  draftId: string,
): Promise<QuizDraft> => {
  const assets = new Map<string, { id: string; uri: string }>();

  for (const [assetId, image] of images) {
    assets.set(assetId, await store.putAsset(draftId, image));
  }

  return remapAssets(draft, assets);
};
