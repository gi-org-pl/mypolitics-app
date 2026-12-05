import { useLeaveGuard } from "@/utils/dom/useLeaveGuard";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import type { EditorDraftProviderProps } from "./EditorDraftProvider.types";
import { useDraftAutosave } from "./utils/useDraftAutosave";

// Holds the draft being edited for the whole editor; useEditorDraft reads it.
export const EditorDraftProvider = ({
  store,
  draft,
  autosaveDelayMs,
  children,
}: EditorDraftProviderProps) => {
  const value = useDraftAutosave(store, draft, autosaveDelayMs);

  useLeaveGuard(value.status !== "saved");

  return <EditorDraftContext value={value}>{children}</EditorDraftContext>;
};
