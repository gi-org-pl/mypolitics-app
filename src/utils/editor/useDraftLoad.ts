import { useEffect, useState } from "react";

import type { QuizDraftStore } from "@/types/draft-store";
import type { DraftLoadState } from "@/types/editor";

// Reads one draft from the store for the editor's page. A draft id that
// changes starts a new read; the answer of an earlier one is dropped.
export const useDraftLoad = (
  store: QuizDraftStore,
  draftId: string,
): DraftLoadState => {
  const [state, setState] = useState<DraftLoadState & { id?: string }>({
    status: "loading",
  });

  useEffect(() => {
    let isCurrent = true;

    store.load(draftId).then(
      (result) => {
        if (!isCurrent) return;
        if (result.ok) {
          setState({ status: "ready", draft: result.draft, id: draftId });
        } else {
          setState({
            status: result.error === "not-found" ? "not-found" : "unreadable",
            id: draftId,
          });
        }
      },
      () => {
        if (isCurrent) setState({ status: "unreadable", id: draftId });
      },
    );

    return () => {
      isCurrent = false;
    };
  }, [store, draftId]);

  return state.id === draftId ? state : { status: "loading" };
};
