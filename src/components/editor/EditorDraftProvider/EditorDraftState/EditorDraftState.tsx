import { useCallback, useMemo } from "react";

import { useLeaveGuard } from "@/utils/dom/useLeaveGuard";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import { useContentReplacement } from "@/utils/editor/useContentReplacement";

import type { EditorDraftProviderProps } from "../EditorDraftProvider.types";
import { useDraftAutosave } from "../utils/useDraftAutosave";

// The state of one draft: the draft in memory, its saving, the content a file
// replaced and the guard on leaving the page while an edit is not saved. A
// draft read again from outside is no longer the one that was replaced.
export const EditorDraftState = ({
  store,
  draft,
  autosaveDelayMs,
  children,
}: EditorDraftProviderProps) => {
  const saved = useDraftAutosave(store, draft, autosaveDelayMs);
  const { reload: readAgain } = saved;
  const { replacement, replaceContent, swapContent, forgetReplacement } =
    useContentReplacement(saved);

  const reload = useCallback(async () => {
    const isRead = await readAgain();

    if (isRead) forgetReplacement();

    return isRead;
  }, [forgetReplacement, readAgain]);
  const value = useMemo(
    () => ({ ...saved, reload, replacement, replaceContent, swapContent }),
    [saved, reload, replacement, replaceContent, swapContent],
  );

  useLeaveGuard(value.status !== "saved");

  return <EditorDraftContext value={value}>{children}</EditorDraftContext>;
};
