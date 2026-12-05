import { useContext } from "react";

import type { EditorDraftValue } from "@/types/editor";

import { EditorDraftContext } from "./editorDraftContext";

// The open draft and the ways to change and save it. Only inside
// EditorDraftProvider, which the editor's pages put around the editor.
export const useEditorDraft = (): EditorDraftValue => {
  const value = useContext(EditorDraftContext);

  if (!value) {
    throw new Error("useEditorDraft is used outside EditorDraftProvider");
  }

  return value;
};
