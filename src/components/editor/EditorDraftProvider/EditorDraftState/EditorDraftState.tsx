import { useLeaveGuard } from "@/utils/dom/useLeaveGuard";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";

import type { EditorDraftProviderProps } from "../EditorDraftProvider.types";
import { useDraftAutosave } from "../utils/useDraftAutosave";

// The state of one draft: the draft in memory, its saving and the guard on
// leaving the page while an edit is not saved.
export const EditorDraftState = ({
  store,
  draft,
  autosaveDelayMs,
  children,
}: EditorDraftProviderProps) => {
  const value = useDraftAutosave(store, draft, autosaveDelayMs);

  useLeaveGuard(value.status !== "saved");

  return <EditorDraftContext value={value}>{children}</EditorDraftContext>;
};
