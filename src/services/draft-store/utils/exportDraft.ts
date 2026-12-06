import { LOCAL_ASSET_PREFIX } from "@/constants/draft-store";
import type { DraftFile } from "@/types/draft-file";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { readBlobDataUri } from "@/utils/file/readBlobDataUri";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

const FILE_NAME_SAFE = /[^\p{L}\p{N}]+/gu;

// The draft the caller passes - the version in memory, so a recovery export
// after a failed save or a conflict keeps the unsaved edits - as a `.json`
// file with every local image embedded.
export const exportDraft = async (
  draft: QuizDraft,
  store: Pick<QuizDraftStore, "getAsset">,
): Promise<{ fileName: string; content: string }> => {
  const embedded: Record<string, string> = {};

  for (const asset of draft.assets) {
    if (asset.uri.startsWith(LOCAL_ASSET_PREFIX)) {
      const file = await store.getAsset(
        asset.uri.slice(LOCAL_ASSET_PREFIX.length),
      );

      if (file) embedded[asset.id] = await readBlobDataUri(file);
    }
  }

  const lang = draft.languages.default;
  const title = readCopy(draft.copies, "title", lang, lang)?.trim() || "quiz";
  const file: DraftFile =
    Object.keys(embedded).length > 0
      ? { ...draft, embeddedAssets: embedded }
      : draft;

  return {
    fileName: `${title.replace(FILE_NAME_SAFE, "-").replace(/^-|-$/g, "").toLowerCase() || "quiz"}.json`,
    content: JSON.stringify(file, null, 2),
  };
};
