import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { removeQuizImage } from "@/utils/quiz-draft/operations/removeQuizImage";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";

import { useAssetPreview } from "./useAssetPreview";

// One image of the quiz (`image.banner`, `image.logo`): what it shows now,
// choosing a file - which the store keeps first, then the draft points at -
// and removing it. A file the store refuses (a full browser) leaves the
// image as it was.
export const useQuizImage = (key: string) => {
  const { draft, apply, store } = useEditorDraft();
  const assetId = draft.config.find((pair) => pair.key === key)?.value;
  const asset = draft.assets.find(({ id }) => id === assetId);

  return {
    previewUrl: useAssetPreview(store, asset),
    choose: (file: File, size: { width: number; height: number }) => {
      store
        .putAsset(draft.id, file)
        .then(({ id, uri }) =>
          apply((each) =>
            setQuizImage(each, key, {
              id,
              uri,
              mime: file.type,
              width: size.width,
              height: size.height,
            }),
          ),
        )
        .catch(() => undefined);
    },
    remove: () => apply((each) => removeQuizImage(each, key)),
  };
};
