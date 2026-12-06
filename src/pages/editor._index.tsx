import type { MetaArgs } from "react-router";

import { MyQuizzesPage } from "@/components/editor/MyQuizzesPage/MyQuizzesPage";
import { Error404 } from "@/components/shared/Error404/Error404";
import { MY_QUIZZES_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// The author's own list is nobody else's business: never indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: MY_QUIZZES_HEAD, path: PATHS.editor, noIndex: true },
    matches,
  );

// "Moje quizy" at /editor: the drafts of this browser and, signed in, the
// quizzes of the account. Only in a build with the editor (VITE_EDITOR=true);
// otherwise the address is one the app does not have. The store is the
// app's one draft store, shared with the other editor pages.
export default function EditorIndexRoute() {
  const { store } = getDraftStore();

  if (!isEditorEnabled()) return <Error404 />;

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-6 pb-16 md:pt-8 md:pb-24">
      <MyQuizzesPage store={store} />
    </div>
  );
}
