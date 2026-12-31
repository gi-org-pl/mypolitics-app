import type { DraftImportOptions, DraftImportResult } from "@/types/draft-file";
import type { QuizDraftStore } from "@/types/draft-store";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

import { createDraftWithAssets } from "./createDraftWithAssets";
import { readDraftFile } from "./readDraftFile";
import { storeFileImages } from "./storeFileImages";

// Reads a draft file - from a file or pasted text - and stores it as a new
// draft with a new id; the draft returned is the one stored. The document is
// migrated and checked first; its images get new ids, owned by the stored
// draft only, and the review of the quiz the file was saved from is left out.
// The draft names the file as its source, unless it was read from a quiz of
// the API: it keeps that quiz, so it can still be published as its new
// version.
export const importDraftFile = async (
  text: string,
  store: Pick<QuizDraftStore, "create" | "remove" | "putAsset">,
  { fileName = "", now = () => new Date() }: DraftImportOptions = {},
  createId: () => string = createDraftId,
): Promise<DraftImportResult> => {
  const read = readDraftFile(text);

  if (!read.ok) return read;

  const id = createId();

  return createDraftWithAssets(store, id, async () => {
    const { review: _review, ...rest } = await storeFileImages(read, store, id);

    return {
      ...rest,
      id,
      revision: 0,
      status: "draft",
      source:
        read.draft.source?.kind === "api"
          ? read.draft.source
          : { kind: "file", ref: fileName, importedAt: now().toISOString() },
    };
  });
};
