import type {
  DraftFile,
  DraftImportOptions,
  DraftImportResult,
} from "@/types/draft-file";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { dataUriToBlob } from "@/utils/file/dataUriToBlob";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";

import { createDraftWithAssets } from "./createDraftWithAssets";
import { remapAssets } from "./remapAssets";

const parse = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

// Reads a draft file - from a file or pasted text - and stores it: as a new
// draft with a new id, or, with `replace`, over the draft it names, keeping
// that id, its status and continuing its revision; the draft returned is the
// one stored. The document is migrated and checked first; its images get new
// ids, owned by the stored draft only, and the review of the quiz the file was
// saved from is left out. The draft names the file as its source, unless it was
// read from a quiz of the API: it keeps that quiz, so it can still be published
// as its new version.
export const importDraftFile = async (
  text: string,
  store: Pick<
    QuizDraftStore,
    "create" | "save" | "load" | "remove" | "putAsset"
  >,
  options: DraftImportOptions = {},
  createId: () => string = createDraftId,
): Promise<DraftImportResult> => {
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

  const { replace, fileName = "", now = () => new Date() } = options;
  const id = replace?.id ?? createId();
  const embedded = (input as DraftFile).embeddedAssets ?? {};
  const files = new Map<string, Blob>();

  for (const [assetId, uri] of Object.entries(embedded)) {
    const file = typeof uri === "string" ? dataUriToBlob(uri) : undefined;

    if (file) files.set(assetId, file);
  }

  const build = async (): Promise<QuizDraft> => {
    const assets = new Map<string, { id: string; uri: string }>();

    for (const [assetId, file] of files) {
      assets.set(assetId, await store.putAsset(id, file));
    }

    const { review: _review, ...rest } = remapAssets(read.draft, assets);

    return {
      ...rest,
      id,
      status: "draft",
      source:
        read.draft.source?.kind === "api"
          ? read.draft.source
          : {
              kind: "file",
              ref: fileName,
              importedAt: now().toISOString(),
            },
    };
  };

  if (replace) {
    const draft = await build();
    const saved = await store.save(draft, replace.expectedRevision);

    if (!saved.ok) {
      return { ok: false, error: saved.error };
    }

    // The store keeps the replaced draft's status: what comes back is the
    // draft as it is stored, not as it was sent.
    const stored = await store.load(id);

    return stored.ok
      ? { ok: true, draft: stored.draft }
      : { ok: true, draft: { ...draft, revision: saved.revision } };
  }

  return createDraftWithAssets(store, id, async () => ({
    ...(await build()),
    revision: 0,
  }));
};
