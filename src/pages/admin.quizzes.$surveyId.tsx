import { useLingui } from "@lingui/react/macro";
import { type MetaArgs, useOutletContext, useParams } from "react-router";

import { AdminOwnerDialog } from "@/components/admin/AdminOwnerDialog/AdminOwnerDialog";
import { AdminQuizMoveDialog } from "@/components/admin/AdminQuizMoveDialog/AdminQuizMoveDialog";
import { AdminQuizReview } from "@/components/admin/AdminQuizReview/AdminQuizReview";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { canManageAccounts } from "@/utils/admin/access/canManageAccounts";
import { toAdminRefusal } from "@/utils/admin/access/toAdminRefusal";
import { useAdminRefusal } from "@/utils/admin/access/useAdminRefusal";
import { useAdminQuiz } from "@/utils/admin/quizzes/useAdminQuiz";
import { useAdminQuizActions } from "@/utils/admin/quizzes/useAdminQuizActions";
import { useAdminQuizTags } from "@/utils/admin/quizzes/useAdminQuizTags";
import { getPageMeta } from "@/utils/document/getPageMeta";

export const meta = ({ matches, params }: MetaArgs) =>
  getPageMeta(
    {
      head: ADMIN_HEAD,
      path: PATHS.adminQuiz(params.surveyId ?? ""),
      noIndex: true,
    },
    matches,
  );

// The review of one quiz at /admin/quizzes/:surveyId: the quiz in the
// language of the page, its moves and their dialogs, its tags, and
// assigning its author for an admin. A move done changes the status in place; one refused
// because the quiz changed meanwhile reads the quiz again. A reading or a
// save of the tags the API refuses (the session ended, the role was taken
// away) goes to the guard of the panel.
export default function AdminQuizRoute() {
  const { surveyId = "" } = useParams();
  const { i18n } = useLingui();
  const canAssignOwner = canManageAccounts(
    useOutletContext<AdminOutletContext | undefined>()?.account,
  );
  const quiz = useAdminQuiz(surveyId, i18n.locale);
  const actions = useAdminQuizActions({
    surveyId,
    onChanged: quiz.applyChange,
    onConflict: quiz.reload,
  });
  const tags = useAdminQuizTags(
    surveyId,
    quiz.state.kind === "ready" ? quiz.state.tags : undefined,
  );
  const { dialog } = actions;

  useAdminRefusal(
    quiz.state.kind === "failed" ? quiz.state.refusal : undefined,
  );
  useAdminRefusal(tags.failure && toAdminRefusal(tags.failure.kind));

  return (
    <>
      <AdminQuizReview
        state={quiz.state}
        notice={actions.notice}
        canAssignOwner={canAssignOwner}
        tags={tags.tags}
        tagsFailure={tags.failure}
        onRetry={quiz.reload}
        onOpen={actions.open}
        onToggleTag={tags.toggle}
      />
      {dialog && dialog !== "owner" && (
        <AdminQuizMoveDialog
          key={dialog}
          move={dialog}
          isSending={actions.isSending}
          failure={actions.failure}
          onConfirm={(reason) => actions.move(dialog, reason)}
          onCancel={actions.close}
        />
      )}
      {dialog === "owner" && canAssignOwner && (
        <AdminOwnerDialog
          isSending={actions.isSending}
          failure={actions.failure}
          onConfirm={actions.assignOwner}
          onCancel={actions.close}
        />
      )}
    </>
  );
}
