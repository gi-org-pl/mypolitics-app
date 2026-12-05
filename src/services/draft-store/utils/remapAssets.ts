import type { QuizDraft } from "@/types/quiz-draft";

// The draft with its local assets given new ids and addresses (old id -> new
// asset), and every `image.*` setting that named an old id renamed. An asset
// at an https address is kept as it is. A local asset with no new one - its
// image was not in the file - is dropped, and so is every setting naming it.
export const remapAssets = (
  draft: QuizDraft,
  assets: ReadonlyMap<string, { id: string; uri: string }>,
): QuizDraft => {
  const isKept = (uri: string) => uri.startsWith("https://");
  const ids = new Map(
    draft.assets.map(({ id, uri }) => [
      id,
      isKept(uri) ? id : assets.get(id)?.id,
    ]),
  );

  return {
    ...draft,
    assets: draft.assets.flatMap((asset) => {
      const next = assets.get(asset.id);

      if (isKept(asset.uri)) return [asset];

      return next ? [{ ...asset, id: next.id, uri: next.uri }] : [];
    }),
    config: draft.config.flatMap((pair) => {
      if (
        !pair.key.startsWith("image.") ||
        typeof pair.value !== "string" ||
        !ids.has(pair.value)
      ) {
        return [pair];
      }

      const next = ids.get(pair.value);

      return next ? [{ ...pair, value: next }] : [];
    }),
  };
};
