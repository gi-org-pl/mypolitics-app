import type { EditorDraftProviderProps } from "./EditorDraftProvider.types";
import { EditorDraftState } from "./EditorDraftState/EditorDraftState";

// Holds the draft being edited for the whole editor; useEditorDraft reads it.
// Given another draft, it starts over with that one: the state of the first
// draft ends with it, after its waiting edit is saved, so nothing of one
// draft is ever saved under the other's id.
export const EditorDraftProvider = (props: EditorDraftProviderProps) => (
  <EditorDraftState key={props.draft.id} {...props} />
);
