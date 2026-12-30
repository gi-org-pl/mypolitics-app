import {
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useState,
} from "react";

import { readUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/readUnsavedEdit";
import { restoreUnsavedEdit } from "@/services/draft-store/utils/unsaved-edit/restoreUnsavedEdit";
import type { DraftLoadResult, QuizDraftStore } from "@/types/draft-store";
import type { DraftLoadState } from "@/types/editor";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";

// The stored draft, with the edit that was not saved when the page was last
// left, or the account's version of it when another device changed it and
// this browser has no changes of its own.
const readDraft = async (
  store: QuizDraftStore,
  draftId: string,
  accountId: string | undefined,
): Promise<DraftLoadResult> => {
  const loaded = await restoreUnsavedEdit(
    store,
    draftId,
    await store.load(draftId),
    accountId,
  );

  if (!loaded.ok || !store.pullFromAccount) return loaded;

  const pulled = await store.pullFromAccount(draftId).catch(() => undefined);

  return pulled ? { ok: true, draft: pulled } : loaded;
};

// Reads one draft from the store for the editor's page. A draft id that
// changes starts a new read; the answer of an earlier one is dropped. With an
// edit left unsaved, the read waits until it is known who is signed in: the
// edit of one account is not taken over in the session of another.
export const useDraftLoad = (
  store: QuizDraftStore,
  draftId: string,
): DraftLoadState => {
  const [state, setState] = useState<DraftLoadState & { id?: string }>({
    status: "loading",
  });

  const session = useContext(AuthSessionContext)?.session;
  const hasUnsavedEdit = useMemo(
    () => readUnsavedEdit(draftId) !== undefined,
    [draftId],
  );
  const isWaiting = hasUnsavedEdit && session?.status === "unknown";
  const read = useEffectEvent(() =>
    readDraft(
      store,
      draftId,
      session?.status === "signed-in" ? session.account.id : undefined,
    ),
  );

  useEffect(() => {
    if (isWaiting) return undefined;

    let isCurrent = true;

    read().then(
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
  }, [store, draftId, isWaiting]);

  return state.id === draftId ? state : { status: "loading" };
};
