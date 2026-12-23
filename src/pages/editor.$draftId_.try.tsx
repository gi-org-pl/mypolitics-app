import { type MetaArgs, useParams } from "react-router";

import { EditorDraftMissing } from "@/components/editor/EditorDraftMissing/EditorDraftMissing";
import { EditorDraftSkeleton } from "@/components/editor/EditorDraftSkeleton/EditorDraftSkeleton";
import { EditorPreview } from "@/components/editor/EditorPreview/EditorPreview";
import { Error404 } from "@/components/shared/Error404/Error404";
import { EDITOR_TRY_HEAD } from "@/constants/page-heads";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";
import { useDraftLoad } from "@/utils/editor/useDraftLoad";
import { useEditorTab } from "@/utils/editor/useEditorTab";

// A draft is nobody's business: "Wypróbuj" is never to be indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: EDITOR_TRY_HEAD, noIndex: true }, matches);

// "Wypróbuj" of a draft: /editor/:draftId/try, beside the editor rather than
// inside it (the trailing `_` of the file name). Only in a build with the
// editor (VITE_EDITOR=true); otherwise the address is one the app does not
// have. The draft is read from the app's one draft store; `?tab=` is the tab
// it was opened from, where "Wróć do edycji" goes back to.
//
// On a computer the page is one centred card, never wider than the 1200 px
// of the design; on a phone it fills the width.
export default function EditorTryRoute() {
  const { draftId = "" } = useParams();
  const { store } = getDraftStore();
  const load = useDraftLoad(store, draftId);
  const [tab] = useEditorTab();

  if (!isEditorEnabled()) return <Error404 />;

  return (
    <div className="mx-auto box-content max-w-300 md:px-4 md:pt-8 md:pb-16">
      {load.status === "loading" && <EditorDraftSkeleton />}
      {load.status === "ready" && (
        <EditorPreview draft={load.draft} tab={tab} />
      )}
      {load.status !== "loading" && load.status !== "ready" && (
        <EditorDraftMissing reason={load.status} />
      )}
    </div>
  );
}
