import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";

import { createDraftWithAssets } from "./createDraftWithAssets";
import { remapAssets } from "./remapAssets";
import { toFittingCopyTitle } from "./toFittingCopyTitle";

const LOCAL_PREFIX = "local:";

export interface DraftDuplicateOptions {
  toCopyTitle: (title: string) => string; // the title in the default language, marked as a copy
  createId?: () => string;
  now?: () => Date;
}

// A stored draft copied into a new draft of the same store: a new id, the
// title marked as a copy, a draft again (also of a quiz that waits for
// review) and its own copy of every local image, so deleting one of the two
// never takes the other's pictures. The new draft, or nothing when the
// source cannot be read or the store refuses the copy.
export const duplicateDraft = async (
  store: Pick<
    QuizDraftStore,
    "load" | "create" | "remove" | "getAsset" | "putAsset"
  >,
  draftId: string,
  {
    toCopyTitle,
    createId = createDraftId,
    now = () => new Date(),
  }: DraftDuplicateOptions,
): Promise<QuizDraft | undefined> => {
  const loaded = await store.load(draftId);

  if (!loaded.ok) return undefined;

  const source = loaded.draft;
  const id = createId();
  const created = await createDraftWithAssets(store, id, async () => {
    const assets = new Map<string, { id: string; uri: string }>();

    for (const asset of source.assets) {
      if (!asset.uri.startsWith(LOCAL_PREFIX)) continue;

      const file = await store.getAsset(asset.uri.slice(LOCAL_PREFIX.length));

      if (file) assets.set(asset.id, await store.putAsset(id, file));
    }

    const lang = source.languages.default;
    const title = readCopy(source.copies, "title", lang, lang)?.trim();
    const { review: _review, ...rest } = remapAssets(source, assets);
    const copy: QuizDraft = {
      ...rest,
      id,
      revision: 0,
      status: "draft",
      source: { kind: "copy", ref: source.id, importedAt: now().toISOString() },
    };

    return title
      ? setCopyValue(
          copy,
          { entity: "quiz" },
          "title",
          lang,
          toFittingCopyTitle(title, toCopyTitle),
        )
      : copy;
  });

  return created.ok ? created.draft : undefined;
};
