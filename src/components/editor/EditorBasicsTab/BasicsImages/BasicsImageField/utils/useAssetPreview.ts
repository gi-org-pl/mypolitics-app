import { useEffect, useState } from "react";

import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraftAsset } from "@/types/quiz-draft";

const REMOTE_PREFIX = "https://";

// The address an image of the draft is shown from: its own address when it
// is on the web, or one made for the copy the store keeps in this browser,
// let go when the image changes or the field goes away.
export const useAssetPreview = (
  store: QuizDraftStore,
  asset: QuizDraftAsset | undefined,
): string | undefined => {
  const [stored, setStored] = useState<{ id: string; url: string }>();
  const isRemote = asset?.uri.startsWith(REMOTE_PREFIX) ?? false;
  const id = asset?.id;

  useEffect(() => {
    if (!id || isRemote) return;

    let url: string | undefined;
    let isCurrent = true;

    void store.getAsset(id).then((blob) => {
      if (!blob || !isCurrent) return;
      url = URL.createObjectURL(blob);
      setStored({ id, url });
    });

    return () => {
      isCurrent = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [store, id, isRemote]);

  if (!asset) return undefined;
  if (isRemote) return asset.uri;

  return stored?.id === asset.id ? stored.url : undefined;
};
