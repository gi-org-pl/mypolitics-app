import { copyDraftAssets } from "@/services/draft-store/utils/copyDraftAssets";
import { createDraftWithAssets } from "@/services/draft-store/utils/createDraftWithAssets";
import { importDraftFile } from "@/services/draft-store/utils/importDraftFile";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";
import { copyDraftParts } from "@/utils/quiz-draft/copyDraftParts";
import { createBlankDraft } from "@/utils/quiz-draft/createBlankDraft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";

import type { StartCopyChoice } from "../EditorStart.types";

export type StartDraftInput =
  | { mode: "blank"; title: string }
  | { mode: "copy"; title: string; source: QuizDraft; choice: StartCopyChoice }
  | { mode: "file"; text: string; fileName?: string };

// Stores the new draft the start page describes and answers its id: an
// empty quiz with its title, the chosen parts of another quiz with their own
// copies of its images, or a draft file.
export const createStartDraft = async (
  input: StartDraftInput,
  store: Pick<
    QuizDraftStore,
    "create" | "save" | "load" | "remove" | "putAsset" | "getAsset"
  >,
  createId: () => string = createDraftId,
): Promise<{ ok: true; id: string } | { ok: false }> => {
  if (input.mode === "file") {
    const imported = await importDraftFile(
      input.text,
      store,
      { fileName: input.fileName },
      createId,
    );

    return imported.ok ? { ok: true, id: imported.draft.id } : { ok: false };
  }

  const id = createId();
  const created = await createDraftWithAssets(store, id, async () =>
    input.mode === "blank"
      ? createBlankDraft(id, input.title)
      : copyDraftAssets(
          copyDraftParts(input.source, {
            id,
            title: input.title,
            parts: input.choice.parts,
            questionIds: input.choice.questionIds,
          }),
          store,
        ),
  );

  return created.ok ? { ok: true, id } : { ok: false };
};
