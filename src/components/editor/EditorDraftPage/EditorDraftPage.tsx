import { EditorDraftMissing } from "@/components/editor/EditorDraftMissing/EditorDraftMissing";
import { EditorDraftProvider } from "@/components/editor/EditorDraftProvider/EditorDraftProvider";
import { EditorDraftSkeleton } from "@/components/editor/EditorDraftSkeleton/EditorDraftSkeleton";
import { EditorShell } from "@/components/editor/EditorShell/EditorShell";
import { useDraftLoad } from "@/utils/editor/useDraftLoad";
import { EDITOR_TAB_PANELS } from "./EditorDraftPage.constants";
import type { EditorDraftPageProps } from "./EditorDraftPage.types";

// A draft in the editor, at /editor/{draftId}: the shell's skeleton while the
// store reads it, the shell with the draft once it is read, and a message
// with the way to the author's quizzes when there is no such draft or it
// cannot be read.
export const EditorDraftPage = ({ draftId, store }: EditorDraftPageProps) => {
  const load = useDraftLoad(store, draftId);

  if (load.status === "loading") return <EditorDraftSkeleton />;
  if (load.status !== "ready")
    return <EditorDraftMissing reason={load.status} />;

  return (
    <EditorDraftProvider key={load.draft.id} store={store} draft={load.draft}>
      <EditorShell panels={EDITOR_TAB_PANELS} />
    </EditorDraftProvider>
  );
};
