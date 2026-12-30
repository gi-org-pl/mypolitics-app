import type { DraftFile, DraftFileResult } from "@/types/draft-file";
import { dataUriToBlob } from "@/utils/file/dataUriToBlob";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";

const parse = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

// Reads and checks a draft file - from a file or pasted text - without
// storing anything: the document, migrated to this app's version, and the
// images embedded in it, by their ids in the document.
export const readDraftFile = (text: string): DraftFileResult => {
  const input = parse(text);

  if (input === undefined) {
    return { ok: false, error: "not-json" };
  }

  const read = migrateQuizDraft(input);

  if (!read.ok) {
    return read.version === undefined
      ? { ok: false, error: read.error }
      : { ok: false, error: read.error, version: read.version };
  }

  const embedded = (input as DraftFile).embeddedAssets ?? {};
  const images = new Map<string, Blob>();

  for (const [assetId, uri] of Object.entries(embedded)) {
    const image = typeof uri === "string" ? dataUriToBlob(uri) : undefined;

    if (image) images.set(assetId, image);
  }

  return { ok: true, draft: read.draft, images };
};
