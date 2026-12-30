import { useLingui } from "@lingui/react/macro";
import { type MetaArgs, useOutletContext, useParams } from "react-router";

import { AdminLoadError } from "@/components/admin/AdminLoadError/AdminLoadError";
import { AdminQuizMissing } from "@/components/admin/AdminQuizMissing/AdminQuizMissing";
import { EditorDraftSkeleton } from "@/components/editor/EditorDraftSkeleton/EditorDraftSkeleton";
import { EditorViewer } from "@/components/editor/EditorViewer/EditorViewer";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { canManageAccounts } from "@/utils/admin/access/canManageAccounts";
import { useQuizContent } from "@/utils/admin/quizzes/quiz-content/useQuizContent";
import { useOpenInEditor } from "@/utils/admin/quizzes/useOpenInEditor";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

export const meta = ({ matches, params }: MetaArgs) =>
  getPageMeta(
    {
      head: ADMIN_HEAD,
      path: PATHS.adminQuizEditor(params.surveyId ?? ""),
      noIndex: true,
    },
    matches,
  );

// How a quiz of the panel is built, at /admin/quizzes/:surveyId/editor: the
// quiz someone sent, in the editor's view and read-only, for every moderator.
// In a build with the editor an admin can go on to edit it, which opens it
// as a draft in this browser.
export default function AdminQuizEditorRoute() {
  const { surveyId = "" } = useParams();

  return <QuizViewerPage key={surveyId} surveyId={surveyId} />;
}

// Mounted per quiz, so that an opening that fails stays with its quiz.
function QuizViewerPage({ surveyId }: { surveyId: string }) {
  const { t } = useLingui();
  const account = useOutletContext<AdminOutletContext | undefined>()?.account;
  const { content, retry } = useQuizContent(surveyId);
  const editor = useOpenInEditor(surveyId);

  switch (content.kind) {
    case "loading":
      return <EditorDraftSkeleton />;
    case "not-found":
      return (
        <div className="px-4 pt-4 md:p-0">
          <AdminQuizMissing />
        </div>
      );
    case "failed":
      return (
        <div className="px-4 pt-4 md:p-0">
          <AdminLoadError onRetry={retry} />
        </div>
      );
    default:
      return (
        <EditorViewer
          draft={content.draft}
          backLink={{ to: PATHS.adminQuiz(surveyId), label: t`Moderacja` }}
          onEdit={
            canManageAccounts(account) && isEditorEnabled()
              ? () => void editor.open()
              : undefined
          }
          isOpening={editor.isOpening}
          isOpenFailed={editor.isFailed}
        />
      );
  }
}
