import { type MetaArgs, useNavigate } from "react-router";

import { EditorStart } from "@/components/editor/EditorStart/EditorStart";
import { Error404 } from "@/components/shared/Error404/Error404";
import { EDITOR_NEW_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// Nothing of the editor is to be indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: EDITOR_NEW_HEAD, path: PATHS.editorNew, noIndex: true },
    matches,
  );

// A new quiz: /editor/new. Only in a build with the editor (VITE_EDITOR=
// true). The new draft goes to the app's one draft store and opens on
// Podstawy; the start page is left out of the history, so "back" from the
// draft leads where the author came from.
export default function EditorNewRoute() {
  const navigate = useNavigate();
  const { store } = getDraftStore();

  if (!isEditorEnabled()) return <Error404 />;

  return (
    <div className="mx-auto box-content max-w-300 md:px-4 md:pt-8 md:pb-16">
      <EditorStart
        store={store}
        onCreated={(draftId) =>
          navigate(PATHS.editorDraft(draftId), { replace: true })
        }
      />
    </div>
  );
}
