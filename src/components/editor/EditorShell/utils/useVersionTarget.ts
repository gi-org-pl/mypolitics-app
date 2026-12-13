import { useEffect, useState } from "react";

import type { QuizDraftStore, VersionTarget } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

// The published quiz the open draft can replace as its new version: asked of
// the store once per draft, while the draft is a draft read from the API,
// and kept with the draft it was read for. Nothing for any other draft, for
// a store that does not talk to the API, or while the answer is on its way.
export const useVersionTarget = (
  store: Pick<QuizDraftStore, "readVersionTarget">,
  draft: Pick<QuizDraft, "id" | "status" | "source">,
): VersionTarget | undefined => {
  const isCandidate = draft.status === "draft" && draft.source?.kind === "api";
  const [read, setRead] = useState<{
    draftId: string;
    target?: VersionTarget;
  }>();

  useEffect(() => {
    if (!isCandidate || !store.readVersionTarget) return;

    let isCurrent = true;

    store.readVersionTarget(draft.id).then(
      (target) => {
        if (isCurrent) setRead({ draftId: draft.id, target });
      },
      () => undefined,
    );

    return () => {
      isCurrent = false;
    };
  }, [isCandidate, store, draft.id]);

  return isCandidate && read?.draftId === draft.id ? read.target : undefined;
};
