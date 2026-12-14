import { useEffect, useState } from "react";

import type { DraftLoadResult, QuizDraftStore } from "@/types/draft-store";
import type { DraftLoadState } from "@/types/editor";

// The stored draft, or the account's version of it when another device
// changed it and this browser has no changes of its own.
const readDraft = async (
  store: QuizDraftStore,
  draftId: string,
): Promise<DraftLoadResult> => {
  const loaded = await store.load(draftId);

  if (!loaded.ok || !store.pullFromAccount) return loaded;

  const pulled = await store.pullFromAccount(draftId).catch(() => undefined);

  return pulled ? { ok: true, draft: pulled } : loaded;
};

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

    readDraft(store, draftId).then(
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
