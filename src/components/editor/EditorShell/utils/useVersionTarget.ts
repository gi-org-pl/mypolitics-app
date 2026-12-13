import { useCallback, useEffect, useState } from "react";

import type { QuizDraftStore, VersionTarget } from "@/types/draft-store";
import type { QuizDraft } from "@/types/quiz-draft";

// The published quiz the open draft can replace as its new version: asked of
// the store once per draft, while the draft is a draft read from the API,
// and kept with the draft it was read for; `reload` asks again (after a try
// that changed the quiz, such as its owner). No target for any other draft,
// for a store that does not talk to the API, or before the first answer.
export const useVersionTarget = (
  store: Pick<QuizDraftStore, "readVersionTarget">,
  draft: Pick<QuizDraft, "id" | "status" | "source">,
): { target?: VersionTarget; reload: () => void } => {
  const isCandidate = draft.status === "draft" && draft.source?.kind === "api";
  const [read, setRead] = useState<{
    draftId: string;
    target?: VersionTarget;
  }>();
  const [reads, setReads] = useState(0);
  const reload = useCallback(() => setReads((count) => count + 1), []);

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
    // `reads` asks again on `reload`.
  }, [isCandidate, store, draft.id, reads]);

  return {
    target: isCandidate && read?.draftId === draft.id ? read.target : undefined,
    reload,
  };
};
