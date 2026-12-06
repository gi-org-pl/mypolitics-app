import { LOCAL_ASSET_PREFIX } from "@/constants/draft-store";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

import { remapAssets } from "./remapAssets";

// The draft with its own copy of every image it took from another draft:
// each local image is read and stored again under the new draft, with a new
// id, so no image is shared and deleting either draft leaves the other's.
// An image the store no longer has is dropped with its setting.
export const copyDraftAssets = async (
  draft: QuizDraft,
  store: Pick<QuizDraftStore, "getAsset" | "putAsset">,
): Promise<QuizDraft> => {
  const assets = new Map<string, { id: string; uri: string }>();

  for (const { id, uri } of draft.assets) {
    if (!uri.startsWith(LOCAL_ASSET_PREFIX)) continue;

    const file = await store.getAsset(uri.slice(LOCAL_ASSET_PREFIX.length));

    if (file) assets.set(id, await store.putAsset(draft.id, file));
  }

  return remapAssets(draft, assets);
};
