import { type MetaArgs, useParams } from "react-router";

import { EditorDraftPage } from "@/components/editor/EditorDraftPage/EditorDraftPage";
import { Error404 } from "@/components/shared/Error404/Error404";
import { EDITOR_DRAFT_HEAD } from "@/constants/page-heads";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// A draft lives in one browser and its address is nobody's business: the
// editor is never to be indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: EDITOR_DRAFT_HEAD, noIndex: true }, matches);

// A draft in the editor: /editor/:draftId. Only in a build with the editor
// (VITE_EDITOR=true); otherwise the address is one the app does not have.
// The store is the app's one draft store, shared with the other editor
// pages.
//
// On a computer the editor is one centred card, never wider than the 1200 px
// of the design; on a phone it fills the width.
export default function EditorDraftRoute() {
  const { draftId = "" } = useParams();
  const { store } = getDraftStore();

  if (!isEditorEnabled()) return <Error404 />;

  return (
    <div className="mx-auto box-content max-w-300 md:px-4 md:pt-8 md:pb-16">
      <EditorDraftPage draftId={draftId} store={store} />
    </div>
  );
}
